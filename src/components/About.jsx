import { motion } from 'framer-motion';
import { BookOpen, Code2, Cpu, GraduationCap } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const HIGHLIGHTS = [
  {
    icon: Cpu,
    title: 'Backend Engineering',
    description:
      'Passionate about designing clean REST APIs, business logic, and relational database schemas with Java & Spring Boot.',
    accent: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    icon: GraduationCap,
    title: 'B.Tech in Computer Science',
    description:
      'Strong academic grounding in Data Structures, Algorithms, OOP, DBMS, and core software engineering principles.',
    accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
  {
    icon: Code2,
    title: 'CDAC Advanced Computing',
    description:
      'Advancing full-stack and enterprise Java capabilities through intensive practical training (2026).',
    accent: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'Committed to solving real-world problems and sharpening skills across Java, Spring Boot, Python, and modern web tech.',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="A little about me."
        />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-6"
          >
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              {PROFILE.aboutIntro}
            </p>

            <div className="mt-6 space-y-4 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-slate-400">
              <p>
                With a <span className="font-medium text-slate-200">B.Tech in Computer Science Engineering</span> and ongoing specialization in{' '}
                <span className="font-medium text-slate-200">CDAC Advanced Computing (2026)</span>, I bridge theoretical computer science fundamentals with practical full-stack execution.
              </p>
              <p>
                Whether architecting role-based authentication with Spring Boot and JWT or building responsive interfaces in React.js, I focus on writing clean, maintainable code and solving problems methodically.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {['Problem Solving', 'REST API Design', 'Database Modeling', 'Clean Architecture'].map(
                (pill) => (
                  <span
                    key={pill}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {pill}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Right Column: Bento Highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="glass-panel group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/20"
                >
                  <div
                    className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${item.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
