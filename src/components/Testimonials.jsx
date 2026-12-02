import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { useContent } from "../content.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";

function initials(name) {
  return name
    .split(" ")
    .filter((w) => w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export default function Testimonials() {
  const { testimonials, ui } = useContent();
  const { lang } = useLanguage();

  return (
    <section id="depoimentos" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{ui.testimonials.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-2">{ui.testimonials.heading}</h2>
        <p className="text-slate-400 max-w-2xl mb-10">{ui.testimonials.subheading}</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              <Quote size={22} className="text-accent-400/60 mb-3" />
              <blockquote className="text-sm text-slate-300 leading-relaxed flex-1">"{t.quote}"</blockquote>
              {lang === "en" && (
                <p className="text-slate-600 text-[11px] mt-3 italic">{ui.testimonials.translatedNote}</p>
              )}
              <figcaption className="flex items-center gap-3 mt-5 pt-5 border-t border-white/[0.07]">
                <span className="w-10 h-10 rounded-full bg-accent-500/15 border border-accent-500/30 text-accent-400 font-semibold text-sm flex items-center justify-center shrink-0">
                  {initials(t.name)}
                </span>
                <div className="min-w-0">
                  <p className="text-slate-100 font-semibold text-sm truncate" title={t.name}>
                    {t.name}
                  </p>
                  <p className="text-slate-500 text-xs truncate" title={t.role}>
                    {t.role}
                  </p>
                  <p className="text-accent-400/80 text-[11px] mt-0.5">{t.relation}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
