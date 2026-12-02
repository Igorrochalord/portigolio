import { motion } from "framer-motion";
import { useContent } from "../content.js";

export default function Timeline() {
  const { timeline, ui } = useContent();

  return (
    <section id="trajetoria" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{ui.timeline.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-12">{ui.timeline.heading}</h2>

        <div className="relative pl-8 border-l border-white/[0.07]">
          {timeline.map((t, i) => (
            <motion.div
              key={t.year}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative mb-10 last:mb-0"
            >
              <span
                className="absolute -left-[2.35rem] top-1 w-4 h-4 rounded-full ring-4 ring-[#111418]"
                style={{ backgroundColor: t.color }}
              />
              <p className="font-mono text-sm" style={{ color: t.textColor }}>
                {t.year}
              </p>
              <h3 className="text-xl font-semibold text-slate-100 mt-1 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: t.color }} />
                {t.company}
              </h3>
              <p className="text-slate-400 mt-1">{t.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
