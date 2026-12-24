import { motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Feather,
  Image,
  Plus,
  StickyNote,
  Target,
} from 'lucide-react';

const TYPE_META = {
  journal: { label: 'Journal', color: 'text-blue-300 bg-blue-500/15' },
  note: { label: 'Note', color: 'text-violet-300 bg-violet-500/15' },
  goal: { label: 'Goal', color: 'text-emerald-300 bg-emerald-500/15' },
  memory: { label: 'Memory', color: 'text-amber-300 bg-amber-500/15' },
  thought: { label: 'Thought', color: 'text-cyan-300 bg-cyan-500/15' },
};

export default function OverviewSection({ summary, onNavigate }) {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const stats = [
    {
      id: 'journal',
      label: 'Journal Entries',
      value: summary?.totalJournalEntries ?? 0,
      icon: BookOpen,
      accent: 'border-blue-500/25 bg-blue-500/10 text-blue-300',
    },
    {
      id: 'notes',
      label: 'Personal Notes',
      value: summary?.totalNotes ?? 0,
      icon: StickyNote,
      accent: 'border-violet-500/25 bg-violet-500/10 text-violet-300',
    },
    {
      id: 'goals',
      label: 'Active Goals',
      value: summary?.activeGoals ?? 0,
      icon: Target,
      accent: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    },
    {
      id: 'goals-done',
      label: 'Completed Goals',
      value: summary?.completedGoals ?? 0,
      icon: CheckCircle2,
      accent: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
      nav: 'goals',
    },
  ];

  const totalGoals = (summary?.activeGoals ?? 0) + (summary?.completedGoals ?? 0);
  const completionPct =
    totalGoals > 0 ? Math.round(((summary?.completedGoals ?? 0) / totalGoals) * 100) : 0;

  return (
    <div className="space-y-8">
      {/* Greeting Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel relative overflow-hidden rounded-3xl border border-white/10 p-7 sm:p-8"
      >
        <div className="pointer-events-none absolute -top-20 -right-16 h-56 w-56 rounded-full bg-violet-500/15 blur-3xl" />
        <p className="font-mono text-xs tracking-wider text-cyan-300 uppercase">{formattedDate}</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Welcome back.
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-400">
          Your quiet, encrypted sanctuary for reflections, ideas, milestones, and goals — visible only to you.
        </p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('journal')}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/20 transition-all hover:brightness-110"
          >
            <Plus className="h-3.5 w-3.5" />
            Write Journal Entry
          </button>
          <button
            type="button"
            onClick={() => onNavigate('thoughts')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08]"
          >
            <Feather className="h-3.5 w-3.5 text-cyan-300" />
            Open Thought Canvas
          </button>
          <button
            type="button"
            onClick={() => onNavigate('memories')}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.08]"
          >
            <Image className="h-3.5 w-3.5 text-amber-300" />
            Add Memory
          </button>
        </div>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.button
              key={stat.id}
              type="button"
              onClick={() => onNavigate(stat.nav || stat.id)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-panel rounded-2xl border border-white/[0.08] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-white/20"
            >
              <div
                className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border ${stat.accent}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="font-display text-3xl font-bold text-white">{stat.value}</p>
              <p className="mt-1 font-mono text-[11px] text-slate-400">{stat.label}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Split: Recent Activity + Goal Progress */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="glass-panel rounded-2xl border border-white/[0.08] p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-white">Recent Activity</h3>
            <span className="font-mono text-[11px] text-slate-500">Latest updates</span>
          </div>

          {summary?.recentActivity?.length ? (
            <ul className="space-y-2.5">
              {summary.recentActivity.map((item) => {
                const meta = TYPE_META[item.type] || TYPE_META.note;
                const targetTab =
                  item.type === 'journal'
                    ? 'journal'
                    : item.type === 'note'
                      ? 'notes'
                      : item.type === 'goal'
                        ? 'goals'
                        : item.type === 'memory'
                          ? 'memories'
                          : 'thoughts';
                return (
                  <li key={`${item.type}-${item.itemId}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate(targetTab)}
                      className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-left transition-colors hover:border-white/15 hover:bg-white/[0.05]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-100">{item.title}</p>
                        <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                          {new Date(item.updatedAt).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] ${meta.color}`}
                      >
                        {meta.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="rounded-xl border border-dashed border-white/10 py-10 text-center">
              <p className="text-sm text-slate-400">Your digital sanctuary is fresh and empty.</p>
              <p className="mt-1 font-mono text-xs text-slate-500">
                Start with a journal entry, note, or personal goal.
              </p>
            </div>
          )}
        </div>

        <div className="glass-panel flex flex-col justify-between rounded-2xl border border-white/[0.08] p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">Personal Snapshot</h3>
            <p className="mt-1 text-xs text-slate-400">
              Quiet progress across your goals and preserved moments.
            </p>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-slate-300">Goal Completion</span>
                <span className="font-mono font-semibold text-emerald-300">{completionPct}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-400 transition-all duration-500"
                  style={{ width: `${completionPct}%` }}
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="font-display text-2xl font-bold text-white">
                  {summary?.totalMemories ?? 0}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">Memories Saved</p>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                <p className="font-display text-2xl font-bold text-white">
                  {summary?.totalThoughts ?? 0}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">Thought Drafts</p>
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-white/[0.07] pt-4 font-mono text-[10px] text-slate-500">
            Session protected by HTTP-only cookie &amp; CSRF verification.
          </p>
        </div>
      </div>
    </div>
  );
}
