import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Vote, RadioTower, Banknote, Bot, Wallet, BrainCircuit, Package, Flame, Receipt, PawPrint, FileText, Download } from "lucide-react";
import { useContent } from "../content.js";

const ICONS = {
  vote: Vote,
  "radio-tower": RadioTower,
  banknote: Banknote,
  bot: Bot,
  wallet: Wallet,
  brain: BrainCircuit,
  package: Package,
  flame: Flame,
  receipt: Receipt,
  paw: PawPrint,
  file: FileText,
};

// Carregado sob demanda: isola o recharts (biblioteca pesada) fora do bundle inicial.
const ProjectChart = lazy(() => import("./ProjectChart.jsx"));

export default function Projects() {
  const { projects, personalProjects, ui } = useContent();
  const t = ui.projects;

  return (
    <section id="projetos" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-2">{t.heading}</h2>
        <p className="text-slate-400 max-w-2xl mb-10">{t.subheading}</p>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => {
            const Icon = ICONS[p.icon];
            return (
              <motion.article
                key={p.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass rounded-2xl p-7 flex flex-col"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-100 flex items-center gap-2">
                    <Icon size={20} className="text-accent-400 shrink-0" />
                    {p.name}
                  </h3>
                  {p.link && p.link !== "#" && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-500 hover:text-accent-400 transition-colors"
                      aria-label={`Abrir ${p.name}`}
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
                {p.company && (
                  <p className="text-[11px] uppercase tracking-[0.15em] text-slate-500 mt-2">{p.company}</p>
                )}
                <p className="text-accent-300 text-sm mt-1 mb-4">{p.tagline}</p>

                {p.metrics && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {p.metrics.map((m) => (
                      <div key={m.label} className="rounded-lg bg-white/[0.03] border border-white/[0.05] p-3">
                        <p className="text-sm font-semibold text-slate-100 leading-tight">{m.value}</p>
                        <p className="text-xs text-slate-400">{m.label}</p>
                      </div>
                    ))}
                  </div>
                )}

                <Suspense fallback={<div className="h-20 mb-4 rounded-lg bg-black/20 animate-pulse" />}>
                  <ProjectChart chart={p.chart} />
                </Suspense>

                <div className="flex flex-wrap gap-2 mb-5">
                  {p.stack.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-300">
                      {s}
                    </span>
                  ))}
                </div>

                <ul className="space-y-2">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 size={16} className="text-accent-400 shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-semibold text-slate-100 mb-1">{t.personalHeading}</h3>
          <p className="text-slate-400 text-sm mb-6">{t.personalSubheading}</p>

          <div className="grid md:grid-cols-2 gap-6">
            {personalProjects.map((p, i) => {
              const Icon = ICONS[p.icon];
              return (
                <motion.article
                  key={p.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-2xl border border-white/[0.07] bg-transparent p-6"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                      <Icon size={18} className="text-accent-400 shrink-0" />
                      {p.name}
                    </h4>
                    {p.link && p.link !== "#" && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-500 hover:text-accent-400 transition-colors"
                        aria-label={`Abrir ${p.name}`}
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  {p.status && (
                    <span className="inline-block mt-2 text-[11px] px-2 py-0.5 rounded-full border border-accent-500/25 text-accent-300">
                      {p.status}
                    </span>
                  )}
                  <p className="text-accent-300 text-xs mt-2 mb-1">{p.tagline}</p>
                  {p.period ? <p className="text-slate-500 text-xs mb-4">{p.period}</p> : <div className="mb-4" />}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.stack.map((s) => (
                      <span key={s} className="text-xs px-2 py-1 rounded-md bg-white/5 text-slate-300">
                        {s}
                      </span>
                    ))}
                  </div>

                  <ul className="space-y-1.5">
                    {p.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle2 size={14} className="text-accent-400 shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>

                  {p.links && (
                    <div className="flex flex-wrap gap-2 mt-5">
                      {p.links.map((l, j) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className={
                            j === 0
                              ? "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-md bg-accent-500 text-[#111418] hover:bg-accent-400 transition-colors"
                              : "inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-white/10 text-slate-300 hover:border-accent-400/60 hover:text-accent-300 transition-colors"
                          }
                        >
                          {j === 0 ? <Download size={13} /> : <ExternalLink size={13} />}
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
