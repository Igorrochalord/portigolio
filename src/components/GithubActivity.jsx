import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitBranch, CircleCheck, CircleX, Clock, RefreshCw, ExternalLink } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { useContent } from "../content.js";

const EMERALD = "#7fbf9a";
const ROSE = "#d48f8f";
const AMBER = "#d6b46c";

const tooltipStyle = {
  background: "#1b2027",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 8,
  color: "#e2e8f0",
  fontSize: 12,
};

function statusColor(run) {
  if (run.status !== "completed") return AMBER;
  return run.conclusion === "success" ? EMERALD : ROSE;
}

function relativeTime(iso, t) {
  const diffMs = Date.now() - new Date(iso).getTime();
  const min = Math.round(diffMs / 60000);
  if (min < 1) return t.justNow;
  if (min < 60) return t.minutesAgo(min);
  const hr = Math.round(min / 60);
  if (hr < 24) return t.hoursAgo(hr);
  const days = Math.round(hr / 24);
  return t.daysAgo(days);
}

export default function GithubActivity({ embedded = false }) {
  const { githubRepo, links, ui } = useContent();
  const t = ui.github;
  const [runs, setRuns] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/repos/${githubRepo.owner}/${githubRepo.name}/actions/workflows/${githubRepo.workflow}/runs?per_page=8`,
      { signal: controller.signal, headers: { Accept: "application/vnd.github+json" } }
    )
      .then((res) => {
        if (!res.ok) throw new Error("github api error");
        return res.json();
      })
      .then((data) => {
        const parsed = (data.workflow_runs || [])
          .map((r) => ({
            id: r.id,
            status: r.status,
            conclusion: r.conclusion,
            message: (r.head_commit?.message || r.display_title || t.noMessage).split("\n")[0],
            sha: r.head_sha?.slice(0, 7),
            createdAt: r.created_at,
            durationSec: Math.max(1, Math.round((new Date(r.updated_at) - new Date(r.created_at)) / 1000)),
            url: r.html_url,
          }))
          .reverse(); // mais antigo -> mais recente, pro gráfico ler da esquerda pra direita
        setRuns(parsed);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // cleanup do StrictMode/unmount, não é erro real
        setError(true);
      });
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [githubRepo.owner, githubRepo.name, githubRepo.workflow]);

  // embedded: usado dentro do Laboratório, sem moldura de seção nem título próprio.
  const Outer = embedded ? "div" : "section";
  const liveBadge = (
    <span className="flex items-center gap-1 text-[11px] text-emerald-300/90 px-2 py-0.5 rounded-full border border-emerald-300/25 bg-emerald-300/5">
      <RefreshCw size={10} />
      {t.liveBadge}
    </span>
  );
  const githubLink = (
    <a
      href={`https://github.com/${githubRepo.owner}/${githubRepo.name}/actions`}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-accent-300 transition-colors"
    >
      <GitBranch size={14} /> {t.viewOnGithub} <ExternalLink size={12} />
    </a>
  );

  return (
    <Outer {...(embedded ? {} : { id: "deploys", className: "px-6 py-24 border-t border-white/[0.05]" })}>
      <div className={embedded ? "" : "max-w-5xl mx-auto"}>
        {embedded ? (
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            {liveBadge}
            {githubLink}
          </div>
        ) : (
        <>
        <div className="flex items-center gap-2 mb-2">
          <p className="font-mono text-accent-400 text-xs tracking-[0.2em]">{t.eyebrow}</p>
          <span className="flex items-center gap-1 text-[11px] text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-400/30 bg-emerald-400/5">
            <RefreshCw size={10} />
            {t.liveBadge}
          </span>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-10">
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-100">{t.heading}</h2>
          <a
            href={`https://github.com/${githubRepo.owner}/${githubRepo.name}/actions`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-accent-400 transition-colors"
          >
            <GitBranch size={14} /> {t.viewOnGithub} <ExternalLink size={12} />
          </a>
        </div>
        </>
        )}

        {error && (
          <p className="text-slate-500 text-sm">
            {t.errorPrefix}{" "}
            <a href={links.github} target="_blank" rel="noreferrer" className="text-accent-400 underline">
              github.com/{githubRepo.owner}/{githubRepo.name}
            </a>
            .
          </p>
        )}

        {!error && !runs && <p className="text-slate-500 text-sm animate-pulse">{t.loading}</p>}

        {!error && runs && runs.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6"
          >
            <p className="text-xs text-slate-500 mb-3">{t.durationCaption}</p>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={runs} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="sha" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v) => [`${v}s`, t.tooltipDurationLabel]}
                    labelFormatter={(label, payload) => payload?.[0]?.payload?.message || label}
                  />
                  <Bar dataKey="durationSec" radius={[4, 4, 0, 0]}>
                    {runs.map((r) => (
                      <Cell key={r.id} fill={statusColor(r)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-6 divide-y divide-white/5">
              {[...runs]
                .reverse()
                .slice(0, 5)
                .map((r) => (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 py-3 text-sm hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
                  >
                    {r.status !== "completed" ? (
                      <Clock size={16} className="text-amber-300 shrink-0" />
                    ) : r.conclusion === "success" ? (
                      <CircleCheck size={16} className="text-emerald-400 shrink-0" />
                    ) : (
                      <CircleX size={16} className="text-rose-400 shrink-0" />
                    )}
                    <span className="text-slate-300 truncate flex-1">{r.message}</span>
                    <span className="text-slate-600 font-mono text-xs shrink-0">{r.sha}</span>
                    <span className="text-slate-500 text-xs shrink-0 w-16 text-right">
                      {relativeTime(r.createdAt, t)}
                    </span>
                  </a>
                ))}
            </div>
          </motion.div>
        )}
      </div>
    </Outer>
  );
}
