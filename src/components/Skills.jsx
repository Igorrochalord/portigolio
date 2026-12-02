import { motion } from "framer-motion";
import { useContent } from "../content.js";

// Stack agrupada por área, em chips — mais honesto e mais limpo que barras de "porcentagem".
export default function Skills() {
  const { skillGroups, ui } = useContent();

  return (
    <section id="skills" className="px-6 py-24 border-t border-white/[0.05]">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-accent-400 text-xs mb-3 tracking-[0.2em]">{ui.skills.eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-slate-100 mb-12">{ui.skills.heading}</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((g, i) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
              className="glass rounded-2xl p-6"
            >
              <h3 className="text-sm font-medium text-slate-300 mb-4">{g.title}</h3>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.06] text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
