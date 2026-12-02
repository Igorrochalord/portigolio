import { motion } from "framer-motion";
import { Server, BrainCircuit, Workflow, CloudCog, Check, MessageCircle } from "lucide-react";
import { useContent } from "../content.js";

const ICONS = { server: Server, brain: BrainCircuit, workflow: Workflow, cloud: CloudCog };

export default function Services() {
  const { services, links, ui } = useContent();
  const t = ui.services;

  return (
    <section id="servicos" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{t.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-3">{t.heading}</h2>
        <p className="text-slate-400 max-w-2xl mb-12">{t.subheading}</p>

        <div className="grid md:grid-cols-2 gap-5">
          {services.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.article
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                className="glass rounded-2xl p-7 hover:border-accent-500/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-500/10 text-accent-300 flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mt-5">{s.title}</h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">{s.description}</p>
                <ul className="mt-5 space-y-2">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                      <Check size={15} className="text-accent-400 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-slate-100 font-medium">{t.ctaTitle}</p>
            <p className="text-slate-400 text-sm mt-1">{t.ctaText}</p>
          </div>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-accent-500 text-[#111418] font-semibold hover:bg-accent-400 transition-colors shrink-0"
          >
            <MessageCircle size={18} /> {t.ctaButton}
          </a>
        </div>
      </div>
    </section>
  );
}
