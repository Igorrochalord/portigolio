import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, MapPin, Briefcase } from "lucide-react";
import { useContent } from "../content.js";

export default function Hero() {
  const { profile, heroMetrics, links, current, ui } = useContent();

  return (
    <section id="top" className="pt-36 pb-24 px-6">
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-[1.25fr_1fr] gap-14 items-center">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="inline-flex items-center gap-2 text-xs text-accent-300 border border-accent-500/25 bg-accent-500/[0.06] rounded-full px-3 py-1">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
            {ui.hero.available}
          </span>

          <h1 className="mt-6 text-4xl md:text-5xl font-semibold text-slate-100 leading-tight tracking-tight">
            {profile.name}
          </h1>
          <h2 className="text-xl md:text-2xl text-accent-300 mt-3 font-medium">{profile.role}</h2>
          <p className="mt-6 text-slate-300 text-lg max-w-xl leading-relaxed">{profile.tagline}</p>
          <p className="mt-3 text-slate-400 max-w-xl leading-relaxed">{profile.summary}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent-500 text-[#111418] font-semibold hover:bg-accent-400 transition-colors"
            >
              <MessageCircle size={18} /> {ui.hero.hireMe}
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/10 text-slate-200 hover:border-accent-400/60 hover:text-accent-300 transition-colors"
            >
              {ui.hero.viewServices} <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="glass rounded-2xl p-7"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{ui.hero.nowLabel}</p>
          <div className="mt-3 flex items-start gap-3">
            <Briefcase size={18} className="text-accent-400 mt-1 shrink-0" />
            <div>
              <p className="text-slate-100 font-medium">{current.role}</p>
              <p className="text-slate-400 text-sm">{current.org}</p>
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-slate-400">
            <MapPin size={18} className="text-accent-400 shrink-0" />
            {profile.location}
          </div>

          <div className="grid grid-cols-2 gap-px mt-7 rounded-xl overflow-hidden bg-white/[0.06]">
            {heroMetrics.map((m) => (
              <div key={m.label} className="bg-panel p-4">
                <p className="text-2xl font-semibold text-slate-100">{m.value}</p>
                <p className="text-xs text-slate-500 mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
