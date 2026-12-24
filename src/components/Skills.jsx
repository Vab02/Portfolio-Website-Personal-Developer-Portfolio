import { motion } from 'framer-motion';
import { Code, Database, Globe, Server, Sparkles, Wrench } from 'lucide-react';
import { CORE_CONCEPTS, SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  programming: Code,
  backend: Server,
  frontend: Globe,
  database: Database,
  tools: Wrench,
};

const ACCENT_STYLES = {
  blue: {
    iconWrap: 'border-blue-500/25 bg-blue-500/10 text-blue-400',
    chipHover: 'hover:border-blue-400/40 hover:bg-blue-500/10',
    dot: 'bg-blue-400',
  },
  violet: {
    iconWrap: 'border-violet-500/25 bg-violet-500/10 text-violet-400',
    chipHover: 'hover:border-violet-400/40 hover:bg-violet-500/10',
    dot: 'bg-violet-400',
  },
  cyan: {
    iconWrap: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-400',
    chipHover: 'hover:border-cyan-400/40 hover:bg-cyan-500/10',
    dot: 'bg-cyan-400',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; Technologies"
          subtitle="A focused toolkit for building reliable backend services, relational data layers, and responsive full-stack interfaces."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] || Code;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.blue;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="glass-panel flex flex-col rounded-2xl p-6 transition-all duration-300 hover:border-white/15"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.iconWrap}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-relaxed text-slate-400">
                  {category.description}
                </p>

                <div className="mt-auto grid grid-cols-2 gap-2.5">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className={`group flex flex-col rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5 transition-all duration-200 ${style.chipHover}`}
                    >
                      <div className="flex items-center gap-2">
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        <span className="text-xs font-semibold text-slate-100">
                          {skill.name}
                        </span>
                      </div>
                      <span className="mt-0.5 pl-3.5 font-mono text-[10px] text-slate-500">
                        {skill.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Core Engineering Concepts Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="glass-panel flex flex-col rounded-2xl p-6 transition-all duration-300 hover:border-white/15"
          >
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Architecture &amp; Concepts
                </h3>
              </div>
            </div>

            <p className="mb-5 text-xs leading-relaxed text-slate-400">
              Software engineering patterns and computer science fundamentals applied across projects.
            </p>

            <div className="mt-auto flex flex-wrap gap-2">
              {CORE_CONCEPTS.map((concept) => (
                <span
                  key={concept}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  {concept}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
