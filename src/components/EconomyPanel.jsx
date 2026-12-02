import { useEffect, useState } from "react";
import { ResponsiveContainer, AreaChart, Area, YAxis, Tooltip } from "recharts";
import { useContent } from "../content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

// Cotações: AwesomeAPI (pública, libera CORS). Indicadores: API SGS do Banco Central.
const QUOTES_URL = "https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL";
const HISTORY_URL = (pair) => `https://economia.awesomeapi.com.br/json/daily/${pair}/30`;
const BCB_URL = (serie) => `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${serie}/dados/ultimos/1?formato=json`;
const REFRESH_MS = 60_000;

const PAIRS = [
  { key: "USDBRL", pair: "USD-BRL", digits: 4 },
  { key: "EURBRL", pair: "EUR-BRL", digits: 4 },
  { key: "BTCBRL", pair: "BTC-BRL", digits: 0 },
];
// 432 = meta Selic (% a.a.), 4389 = CDI anualizado (% a.a.), 13522 = IPCA acumulado em 12 meses (%).
const INDICATORS = [
  { key: "selic", serie: 432 },
  { key: "cdi", serie: 4389 },
  { key: "ipca", serie: 13522 },
];

const UP = "#7fbf9a";
const DOWN = "#d48f8f";

async function getJson(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

function Sparkline({ data, color, fmt }) {
  if (!data?.length) return <div className="h-12" />;
  return (
    <div className="h-12 -mx-1">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={`spark-${color.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={0.25} />
              <stop offset="100%" stopColor={color} stopOpacity={0} />
            </linearGradient>
          </defs>
          <YAxis hide domain={["dataMin", "dataMax"]} />
          <Tooltip
            contentStyle={{ background: "#1b2027", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, fontSize: 11, color: "#e2e8f0" }}
            formatter={(v) => [fmt(v), ""]}
            labelFormatter={(_, p) => p?.[0]?.payload?.date || ""}
            separator=""
          />
          <Area type="monotone" dataKey="value" stroke={color} strokeWidth={1.5} fill={`url(#spark-${color.slice(1)})`} dot={false} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default function EconomyPanel() {
  const { ui } = useContent();
  const { lang } = useLanguage();
  const t = ui.lab.economy;
  const locale = lang === "en" ? "en-US" : "pt-BR";

  const [quotes, setQuotes] = useState(null);
  const [quotesError, setQuotesError] = useState(false);
  const [updatedAt, setUpdatedAt] = useState(null);
  const [history, setHistory] = useState({});
  const [indicators, setIndicators] = useState({});

  // Cotações ao vivo: busca agora e a cada minuto (só enquanto a aba está visível).
  useEffect(() => {
    let controller;
    const load = () => {
      if (document.hidden) return;
      controller?.abort();
      controller = new AbortController();
      getJson(QUOTES_URL, controller.signal)
        .then((json) => {
          setQuotes(json);
          setQuotesError(false);
          setUpdatedAt(new Date());
        })
        .catch((err) => err.name !== "AbortError" && setQuotesError(true));
    };
    load();
    const id = setInterval(load, REFRESH_MS);
    document.addEventListener("visibilitychange", load);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", load);
      controller?.abort();
    };
  }, []);

  // Histórico de 30 dias (para os mini-gráficos) e indicadores do Banco Central: uma vez só.
  useEffect(() => {
    const controller = new AbortController();
    PAIRS.forEach(({ key, pair }) => {
      getJson(HISTORY_URL(pair), controller.signal)
        .then((rows) => {
          const series = rows
            .map((r) => ({ ts: Number(r.timestamp), value: Number(r.bid) }))
            .filter((r) => Number.isFinite(r.value))
            .sort((a, b) => a.ts - b.ts)
            .map((r) => ({ ...r, date: new Date(r.ts * 1000).toLocaleDateString(locale) }));
          setHistory((h) => ({ ...h, [key]: series }));
        })
        .catch(() => {}); // sem histórico o card continua, só sem o gráfico
    });
    INDICATORS.forEach(({ key, serie }) => {
      getJson(BCB_URL(serie), controller.signal)
        .then(([row]) => setIndicators((s) => ({ ...s, [key]: row })))
        .catch((err) => err.name !== "AbortError" && setIndicators((s) => ({ ...s, [key]: null })));
    });
    return () => controller.abort();
  }, [locale]);

  const money = (v, digits) =>
    Number(v).toLocaleString(locale, { style: "currency", currency: "BRL", minimumFractionDigits: digits, maximumFractionDigits: digits });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 mb-5">
        <span className="inline-flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-400" />
          </span>
          {updatedAt ? t.updatedAt(updatedAt.toLocaleTimeString(locale)) : t.loading}
        </span>
        <span>{t.refreshNote}</span>
      </div>

      {quotesError && !quotes && <p className="text-sm text-slate-500 mb-5">{t.unavailable}</p>}

      <div className="grid sm:grid-cols-3 gap-4">
        {PAIRS.map(({ key, digits }) => {
          const q = quotes?.[key];
          const pct = q ? Number(q.pctChange) : 0;
          const color = pct >= 0 ? UP : DOWN;
          return (
            <div key={key} className="glass rounded-xl p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-400">{t.pairs[key]}</p>
                {q && (
                  <span className="text-xs font-medium" style={{ color }}>
                    {pct >= 0 ? "▲" : "▼"} {Math.abs(pct).toLocaleString(locale, { maximumFractionDigits: 2 })}%
                  </span>
                )}
              </div>
              <p className="text-2xl font-semibold text-slate-100 mt-1 tabular-nums">
                {q ? money(q.bid, digits) : <span className="inline-block w-28 h-7 rounded bg-white/[0.04] animate-pulse" />}
              </p>
              {q && (
                <p className="text-[11px] text-slate-500 mt-0.5 tabular-nums">
                  {t.range(money(q.low, digits), money(q.high, digits))}
                </p>
              )}
              <div className="mt-3">
                <Sparkline data={history[key]} color={color} fmt={(v) => money(v, digits)} />
                {history[key] && <p className="text-[10px] text-slate-600 mt-1">{t.last30}</p>}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-px mt-4 rounded-xl overflow-hidden bg-white/[0.06]">
        {INDICATORS.map(({ key }) => {
          const row = indicators[key];
          return (
            <div key={key} className="bg-panel p-4">
              <p className="text-xs text-slate-500">{t.indicators[key]}</p>
              <p className="text-xl font-semibold text-slate-100 mt-1 tabular-nums">
                {row === undefined ? (
                  <span className="inline-block w-16 h-6 rounded bg-white/[0.04] animate-pulse" />
                ) : row === null ? (
                  "—"
                ) : (
                  `${Number(row.valor).toLocaleString(locale, { minimumFractionDigits: 2 })}%`
                )}
              </p>
              {row && <p className="text-[10px] text-slate-600 mt-0.5">{t.refDate(row.data)}</p>}
            </div>
          );
        })}
      </div>
      <p className="text-[11px] text-slate-600 mt-3">{t.sources}</p>
    </div>
  );
}
