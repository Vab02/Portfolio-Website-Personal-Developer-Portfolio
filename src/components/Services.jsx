import { motion } from 'framer-motion';
import { Check, Database, Layers, Server } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const SERVICE_ICONS = {
  backend: Server,
  fullstack: Layers,
  'database-api': Database,
};

const SERVICE_ACCENTS = {
  blue: {
    icon: 'border-blue-500/25 bg-blue-500/10 text-blue-400',
    glow: 'group-hover:border-blue-400/35',
    check: 'text-blue-400',
  },
  violet: {
    icon: 'border-violet-500/25 bg-violet-500/10 text-violet-400',
    glow: 'group-hover:border-violet-400/35',
    check: 'text-violet-400',
  },
  cyan: {
    icon: 'border-cyan-500/25 bg-cyan-500/10 text-cyan-400',
    glow: 'group-hover:border-cyan-400/35',
    check: 'text-cyan-400',
  },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          title="What I Do"
          subtitle="Core engineering areas where I design, build, and integrate reliable software systems."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] || Server;
            const style = SERVICE_ACCENTS[service.accent] || SERVICE_ACCENTS.blue;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className={`glass-panel group flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${style.glow}`}
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border ${style.icon}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-display text-xl font-bold text-white">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/[0.08] pt-5">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-slate-200"
                    >
                      <Check className={`h-4 w-4 shrink-0 ${style.check}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
