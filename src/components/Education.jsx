import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 55%'],
  });
  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          title="Education &amp; Training"
          subtitle="Structured computer science fundamentals combined with intensive advanced computing specialization."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl">
          {/* Base Muted Spine */}
          <div
            className="absolute top-2 bottom-2 left-4 w-px bg-white/[0.08] sm:left-6"
            aria-hidden="true"
          />
          {/* Scroll-Animated Glowing Spine */}
          <motion.div
            style={{ scaleY: spineScaleY }}
            className="absolute top-2 bottom-2 left-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-blue-500 via-violet-500 to-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.5)] sm:left-[23.5px]"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EDUCATION_TIMELINE.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Node */}
                <div className="absolute top-6 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-blue-400/50 bg-[#0b0d13] shadow-lg shadow-blue-500/30 sm:left-3.5">
                  <span className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400" />
                </div>

                <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-white/15 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                        <GraduationCap className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-medium text-cyan-300">
                        {item.status}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-violet-400" />
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-slate-400">{item.institution}</p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
