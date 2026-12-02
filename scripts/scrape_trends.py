"""
Coletor de tendências para o "Laboratório" do portfólio.

Roda no GitHub Actions (agendado) antes do build e grava public/data/trends.json, que o site lê.
Só usa a biblioteca padrão do Python — nada para instalar.

Fontes: feeds RSS públicos dos principais jornais + RSS de buscas em alta do Google Trends (Brasil).
Cada fonte é independente: se uma falhar, as outras seguem e o erro fica registrado no JSON.
"""

from __future__ import annotations

import json
import re
import sys
import time
import unicodedata
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from email.utils import parsedate_to_datetime
from pathlib import Path

OUTPUT = Path(__file__).resolve().parent.parent / "public" / "data" / "trends.json"
USER_AGENT = "Mozilla/5.0 (compatible; portfolio-trends-bot/1.0; +https://igorrochalord.github.io/portigolio/)"
TIMEOUT = 20
RETRIES = 3

NEWS_FEEDS = [
    ("g1", "https://g1.globo.com/rss/g1/"),
    ("Folha", "https://feeds.folha.uol.com.br/emcimadahora/rss091.xml"),
    ("Estadão", "https://www.estadao.com.br/arc/outboundfeeds/feeds/rss/sections/ultimas/"),
    ("UOL", "https://rss.uol.com.br/feed/noticias.xml"),
    ("CNN Brasil", "https://www.cnnbrasil.com.br/feed/"),
    ("Poder360", "https://www.poder360.com.br/feed/"),
    ("Metrópoles", "https://www.metropoles.com/feed"),
    ("BBC Brasil", "https://feeds.bbci.co.uk/portuguese/rss.xml"),
]
GOOGLE_TRENDS = "https://trends.google.com/trending/rss?geo=BR"
HT = "{https://trends.google.com/trending/rss}"

MAX_PER_SOURCE = 40
TOP_TOPICS = 15

# Palavras comuns que não dizem nada sobre o assunto da notícia.
STOPWORDS = set(
    """
    a o as os um uma uns umas de do da dos das no na nos nas em ao aos à às por pelo pela pelos pelas
    para pra com sem sob sobre entre até após ante contra desde e ou mas nem que se como quando onde
    quem qual quais cujo porque pois já não sim mais menos muito muita muitos muitas pouco tão também
    só ainda depois antes agora hoje ontem amanhã aqui ali lá isso isto esse essa esses essas este esta
    estes estas aquele aquela seu sua seus suas meu minha nosso nossa ele ela eles elas eu você vocês
    nós lhe lhes me te se ser é são foi foram será serão era está estão estava estar ter tem têm tinha
    teve vai vão ir há haver fazer faz fez diz disse dizem afirma afirmou pode podem deve devem
    sobe cai após diz veja saiba entenda vídeo vídeos foto fotos ao-vivo vivo novo nova novos novas
    ano anos dia dias mês meses semana vez vezes caso casos parte primeiro primeira segundo segunda
    três dois duas mil milhões bilhões r$ us$ cerca pelo após durante através todo toda todos todas
    outro outra outros outras mesmo mesma grande maior menor melhor pior brasil brasileiro brasileira
    morre morrem morreu morte homem mulher pessoas pessoa anuncia anunciou revela quer querem ficar fica
    sera podera tera apos milhoes bilhoes estao tambem voce voces nao sao entao entre aos sobre onde
    confira recebe recebem vida ganha perde volta lista mostra chega leva usa tenta
    """.split()
)

STOPWORDS = {"".join(c for c in unicodedata.normalize("NFKD", w) if not unicodedata.combining(c)) for w in STOPWORDS}

WORD_RE = re.compile(r"[0-9A-Za-zÀ-ÿ][0-9A-Za-zÀ-ÿ\-]*")


def fetch(url: str) -> bytes:
    last_err: Exception | None = None
    for attempt in range(RETRIES):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/rss+xml, application/xml, text/xml, */*"})
            with urllib.request.urlopen(req, timeout=TIMEOUT) as res:
                return res.read()
        except Exception as err:  # noqa: BLE001 — qualquer falha de rede vira nova tentativa
            last_err = err
            time.sleep(1.5 * (2**attempt))  # backoff exponencial: 1.5s, 3s, 6s
    raise RuntimeError(f"{type(last_err).__name__}: {last_err}")


def parse_xml(raw: bytes) -> ET.Element:
    try:
        return ET.fromstring(raw)
    except ET.ParseError:
        # Alguns feeds (ex.: UOL) vêm em Latin-1 sem declarar o encoding.
        text = raw.decode("latin-1")
        text = re.sub(r"^<\?xml[^>]*\?>", "", text.lstrip())
        return ET.fromstring(text)


def clean(text: str | None) -> str:
    return re.sub(r"\s+", " ", (text or "")).strip()


def to_iso(date_str: str | None) -> str | None:
    if not date_str:
        return None
    try:
        return parsedate_to_datetime(date_str).astimezone(timezone.utc).isoformat()
    except (TypeError, ValueError):
        return None


def scrape_news(name: str, url: str) -> tuple[dict, list[dict]]:
    started = time.perf_counter()
    try:
        root = parse_xml(fetch(url))
        items = []
        seen = set()
        for item in root.iter("item"):
            title = clean(item.findtext("title"))
            link = clean(item.findtext("link"))
            if not title or title in seen:
                continue
            seen.add(title)
            items.append({"source": name, "title": title, "url": link, "publishedAt": to_iso(item.findtext("pubDate"))})
            if len(items) >= MAX_PER_SOURCE:
                break
        status = {"name": name, "ok": True, "count": len(items)}
    except Exception as err:  # noqa: BLE001
        items, status = [], {"name": name, "ok": False, "count": 0, "error": str(err)[:160]}
    status["ms"] = round((time.perf_counter() - started) * 1000)
    return status, items


def scrape_google_trends() -> tuple[dict, list[dict]]:
    started = time.perf_counter()
    try:
        root = parse_xml(fetch(GOOGLE_TRENDS))
        trends = []
        for item in root.iter("item"):
            news = item.find(f"{HT}news_item")
            trends.append(
                {
                    "term": clean(item.findtext("title")),
                    "traffic": clean(item.findtext(f"{HT}approx_traffic")),
                    "newsTitle": clean(news.findtext(f"{HT}news_item_title")) if news is not None else None,
                    "newsUrl": clean(news.findtext(f"{HT}news_item_url")) if news is not None else None,
                    "newsSource": clean(news.findtext(f"{HT}news_item_source")) if news is not None else None,
                }
            )
        status = {"name": "Google Trends", "ok": True, "count": len(trends)}
    except Exception as err:  # noqa: BLE001
        trends, status = [], {"name": "Google Trends", "ok": False, "count": 0, "error": str(err)[:160]}
    status["ms"] = round((time.perf_counter() - started) * 1000)
    return status, trends


def normalize(word: str) -> str:
    """Minúsculas e sem acento, para 'Câmara' e 'camara' contarem como o mesmo termo."""
    word = unicodedata.normalize("NFKD", word.lower())
    return "".join(c for c in word if not unicodedata.combining(c))


def extract_topics(headlines: list[dict]) -> list[dict]:
    """
    Tópicos em alta = termos (1 ou 2 palavras) que aparecem em manchetes de VÁRIOS jornais.
    Ordena primeiro por quantos veículos citam o termo (assunto do dia, não mania de um só site),
    depois pelo total de manchetes.
    """
    count: Counter[str] = Counter()
    sources: dict[str, set] = defaultdict(set)
    display: dict[str, Counter] = defaultdict(Counter)

    for h in headlines:
        words = [w for w in WORD_RE.findall(h["title"]) if not w.isdigit()]
        keep = [(w, normalize(w)) for w in words]
        terms = set()
        for i, (w, n) in enumerate(keep):
            if len(n) >= 4 and n not in STOPWORDS:
                terms.add((n, w))
            if i + 1 < len(keep):
                w2, n2 = keep[i + 1]
                # "São Paulo", "São João": "são" é stopword sozinho, mas não antes de nome próprio.
                first_ok = n not in STOPWORDS or (n == "sao" and w[0].isupper() and w2[0].isupper())
                if first_ok and n2 not in STOPWORDS and len(n) >= 3 and len(n2) >= 3:
                    terms.add((f"{n} {n2}", f"{w} {w2}"))
        for key, shown in terms:
            count[key] += 1
            sources[key].add(h["source"])
            display[key][shown] += 1

    def relevant(k: str) -> bool:
        return count[k] >= 2 and len(sources[k]) >= 2

    bigrams = [k for k in count if " " in k and relevant(k)]
    # Uma palavra solta é "absorvida" pela dupla que quase sempre a acompanha:
    # "warren" e "buffett" viram só "Warren Buffett".
    absorbed = {u for b in bigrams for u in b.split(" ") if count[b] >= 0.6 * count[u]}

    candidates = [k for k in count if relevant(k) and k not in absorbed]
    candidates.sort(key=lambda k: (len(sources[k]), count[k], " " in k), reverse=True)

    picked: list[str] = []
    used_words: set[str] = set()
    for key in candidates:
        words = set(key.split(" "))
        if words & used_words:  # já representado por outro termo escolhido
            continue
        picked.append(key)
        used_words |= words
        if len(picked) >= TOP_TOPICS:
            break

    picked.sort(key=lambda k: (len(sources[k]), count[k]), reverse=True)
    return [
        {"term": display[k].most_common(1)[0][0], "key": k, "count": count[k], "sources": sorted(sources[k])}
        for k in picked
    ]


def main() -> int:
    started = time.perf_counter()
    with ThreadPoolExecutor(max_workers=len(NEWS_FEEDS) + 1) as pool:
        trends_future = pool.submit(scrape_google_trends)
        news_results = list(pool.map(lambda f: scrape_news(*f), NEWS_FEEDS))
        trends_status, google_trends = trends_future.result()

    statuses = [s for s, _ in news_results] + [trends_status]
    headlines = [h for _, items in news_results for h in items]

    if not headlines and not google_trends:
        print("Nenhuma fonte respondeu — mantendo o arquivo anterior (se existir).", file=sys.stderr)
        for s in statuses:
            print(f"  {s['name']}: {s.get('error')}", file=sys.stderr)
        return 0  # não derruba o deploy do site por causa do laboratório

    data = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "durationMs": round((time.perf_counter() - started) * 1000),
        "sources": statuses,
        "topics": extract_topics(headlines),
        "googleTrends": google_trends[:20],
        "headlines": headlines,
    }
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    ok = sum(s["ok"] for s in statuses)
    print(f"{len(headlines)} manchetes, {len(google_trends)} buscas em alta, {ok}/{len(statuses)} fontes OK em {data['durationMs']} ms")
    for s in statuses:
        print(f"  {'OK ' if s['ok'] else 'ERR'} {s['name']:<14} {s['count']:>3} itens  {s['ms']:>5} ms  {s.get('error', '')}")
    print("Tópicos:", ", ".join(f"{t['term']} ({len(t['sources'])})" for t in data["topics"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
