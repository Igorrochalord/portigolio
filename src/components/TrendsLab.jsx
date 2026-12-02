import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ExternalLink, Code2, TrendingUp, Newspaper, LineChart, GitBranch } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { useContent } from "../content.js";
import EconomyPanel from "./EconomyPanel.jsx";
import GithubActivity from "./GithubActivity.jsx";

const ACCENT = "#86c2b2";
const ACCENT_DIM = "#4f8e7e";
const tooltipStyle = {
  background: "#1b2027",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 8,
  color: "#e2e8f0",
  fontSize: 12,
};

// Mesmo critério do scraper: minúsculas e sem acento ("Câmara" == "camara").
function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function Block({ icon: Icon, title, subtitle, actions, children }) {
  return (
    <div className="mt-14 first:mt-0">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-2">
        <h3 className="flex items-center gap-2 text-xl font-semibold text-slate-100">
          <Icon size={18} className="text-accent-400" />
          {title}
        </h3>
        {actions && <div className="flex gap-4 text-sm">{actions}</div>}
      </div>
      <p className="text-slate-400 text-sm max-w-3xl mb-6">{subtitle}</p>
      {children}
    </div>
  );
}

function relativeTime(iso, t) {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (min < 1) return t.justNow;
  if (min < 60) return t.minutesAgo(min);
  const hr = Math.round(min / 60);
  if (hr < 24) return t.hoursAgo(hr);
  return t.daysAgo(Math.round(hr / 24));
}

export default function TrendsLab() {
  const { githubRepo, ui } = useContent();
  const t = ui.lab;
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}data/trends.json`, { signal: controller.signal, cache: "no-cache" })
      .then((res) => {
        if (!res.ok) throw new Error("trends.json indisponível");
        return res.json();
      })
      .then((json) => {
        setData(json);
        if (json.topics?.[0]) setQuery(json.topics[0].term);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setError(true);
      });
    return () => controller.abort();
  }, []);

  const matches = useMemo(() => {
    if (!data || query.trim().length < 2) return [];
    // Casa no início de palavra: "lula" acha "Lula", mas não "celular".
    const escaped = normalize(query.trim()).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(^|[^a-z0-9])${escaped}`);
    return data.headlines.filter((h) => re.test(normalize(h.title)));
  }, [data, query]);

  const bySource = useMemo(() => {
    const counts = {};
    matches.forEach((h) => (counts[h.source] = (counts[h.source] || 0) + 1));
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [matches]);

  const repoBase = `https://github.com/${githubRepo.owner}/${githubRepo.name}`;
  const okSources = data?.sources.filter((s) => s.ok).length ?? 0;
  const chartData = data?.topics.slice(0, 10).map((tp) => ({ ...tp, outlets: tp.sources.length })) ?? [];

  return (
    <section id="laboratorio" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-3">{t.title}</h2>
        <p className="text-slate-400 max-w-3xl mb-12">{t.intro}</p>

        <Block icon={LineChart} title={t.economy.title} subtitle={t.economy.subtitle}>
          <EconomyPanel />
        </Block>

        <Block
          icon={Newspaper}
          title={t.heading}
          subtitle={t.subheading}
          actions={
            <>
              <a
                href={`${repoBase}/blob/main/scripts/scrape_trends.py`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-accent-300 transition-colors"
              >
                <Code2 size={15} /> {t.viewCode}
              </a>
              <a
                href={`${repoBase}/actions/workflows/${githubRepo.workflow}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-accent-300 transition-colors"
              >
                <ExternalLink size={14} /> {t.viewRuns}
              </a>
            </>
          }
        >
        {error && <p className="text-slate-500 text-sm">{t.unavailable}</p>}
        {!error && !data && <p className="text-slate-500 text-sm animate-pulse">{t.loading}</p>}

        {data && (
          <>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-400 mb-6">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
                {t.lastRun} {relativeTime(data.generatedAt, t)}
              </span>
              <span>{t.headlinesCount(data.headlines.length)}</span>
              <span>{t.sourcesOk(okSources, data.sources.length)}</span>
              <span>{t.duration(data.durationMs)}</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-8">
              {data.sources.map((s) => (
                <span
                  key={s.name}
                  title={s.ok ? `${s.count} itens · ${s.ms} ms` : s.error}
                  className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-slate-300"
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${s.ok ? "bg-emerald-300/80" : "bg-rose-300/80"}`} />
                  {s.name}
                  <span className="text-slate-500">{s.count}</span>
                </span>
              ))}
            </div>

            <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Newspaper size={16} className="text-accent-400" />
                  <h3 className="font-medium text-slate-100">{t.topicsTitle}</h3>
                </div>
                <p className="text-xs text-slate-500 mb-4">{t.topicsCaption}</p>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 16, left: 0, bottom: 0 }}>
                      <XAxis type="number" hide allowDecimals={false} />
                      <YAxis
                        type="category"
                        dataKey="term"
                        width={120}
                        stroke="#7b8490"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                      />
                      <Tooltip
                        contentStyle={tooltipStyle}
                        cursor={{ fill: "rgba(255,255,255,0.03)" }}
                        formatter={(v, _n, item) => [t.topicTooltip(v, item.payload.count), item.payload.term]}
                        labelFormatter={() => ""}
                      />
                      <Bar
                        dataKey="outlets"
                        radius={[0, 4, 4, 0]}
                        className="cursor-pointer"
                        onClick={(entry) => setQuery(entry.term)}
                      >
                        {chartData.map((d) => (
                          <Cell key={d.key} fill={normalize(d.term) === normalize(query) ? ACCENT : ACCENT_DIM} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <p className="text-[11px] text-slate-500 mt-2">{t.clickHint}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="glass rounded-2xl p-6"
              >
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp size={16} className="text-accent-400" />
                  <h3 className="font-medium text-slate-100">{t.googleTitle}</h3>
                </div>
                <p className="text-xs text-slate-500 mb-4">{t.googleCaption}</p>
                {data.googleTrends.length === 0 ? (
                  <p className="text-sm text-slate-500">{t.googleUnavailable}</p>
                ) : (
                  <ol className="space-y-1">
                    {data.googleTrends.slice(0, 10).map((g, i) => (
                      <li key={g.term}>
                        <button
                          type="button"
                          onClick={() => setQuery(g.term)}
                          className="w-full flex items-center gap-3 text-left text-sm px-2 py-1.5 -mx-2 rounded-md hover:bg-white/[0.03] transition-colors"
                        >
                          <span className="text-slate-600 font-mono text-xs w-4">{i + 1}</span>
                          <span className="text-slate-200 flex-1 truncate">{g.term}</span>
                          <span className="text-slate-500 text-xs shrink-0">{g.traffic}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                )}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass rounded-2xl p-6 mt-5"
            >
              <label htmlFor="lab-search" className="font-medium text-slate-100">
                {t.searchTitle}
              </label>
              <p className="text-xs text-slate-500 mt-1 mb-4">{t.searchCaption}</p>
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  id="lab-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full bg-[#111418] border border-white/10 rounded-lg pl-9 pr-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent-500/60"
                />
              </div>

              {query.trim().length >= 2 && (
                <div className="mt-5">
                  <p className="text-sm text-slate-300">
                    {t.resultsSummary(matches.length, bySource.length, query.trim())}
                  </p>
                  {bySource.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {bySource.map(([source, n]) => (
                        <span
                          key={source}
                          className="text-xs px-2.5 py-1 rounded-md bg-accent-500/10 border border-accent-500/20 text-accent-200"
                        >
                          {source} · {n}
                        </span>
                      ))}
                    </div>
                  )}
                  <ul className="mt-4 divide-y divide-white/[0.05]">
                    {matches.slice(0, 8).map((h) => (
                      <li key={h.url || h.title}>
                        <a
                          href={h.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-start gap-3 py-2.5 text-sm hover:bg-white/[0.02] -mx-2 px-2 rounded-md transition-colors"
                        >
                          <span className="text-slate-500 text-xs w-20 shrink-0 pt-0.5">{h.source}</span>
                          <span className="text-slate-300 flex-1">{h.title}</span>
                          <ExternalLink size={13} className="text-slate-600 shrink-0 mt-1" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>

            <p className="text-[11px] text-slate-600 mt-4">{t.disclaimer}</p>
          </>
        )}
        </Block>

        <Block icon={GitBranch} title={ui.github.heading} subtitle={ui.github.subtitle}>
          <GithubActivity embedded />
        </Block>
      </div>
    </section>
  );
}
