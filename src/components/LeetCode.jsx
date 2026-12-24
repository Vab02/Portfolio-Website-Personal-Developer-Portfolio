import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  CalendarCheck2,
  CheckCircle2,
  Code2,
  ExternalLink,
  Flame,
  Layers,
  Terminal,
  Trophy,
} from 'lucide-react';
import { LEETCODE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const HIGHLIGHT_ICONS = {
  ranking: Trophy,
  streak: Flame,
  activeDays: CalendarCheck2,
};

const HIGHLIGHT_ACCENTS = {
  ranking: 'border-amber-500/25 bg-amber-500/10 text-amber-400',
  streak: 'border-rose-500/25 bg-rose-500/10 text-rose-400',
  activeDays: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-400',
};

const RING_SIZE = 188;
const STROKE_WIDTH = 13;
const RADIUS = (RING_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function computeCalendarMetrics(calendar) {
  if (!calendar || typeof calendar !== 'object') return null;
  const days = Object.keys(calendar)
    .map(Number)
    .filter((n) => Number.isFinite(n))
    .sort((a, b) => a - b);

  if (days.length === 0) return { activeDays: 0, maxStreak: 0 };

  let maxStreak = 1;
  let currentStreak = 1;
  for (let i = 1; i < days.length; i += 1) {
    if (days[i] - days[i - 1] === 86400) {
      currentStreak += 1;
      if (currentStreak > maxStreak) maxStreak = currentStreak;
    } else if (days[i] !== days[i - 1]) {
      currentStreak = 1;
    }
  }

  return { activeDays: days.length, maxStreak };
}

function extractRecentAccepted(submissions, limit = 6) {
  if (!Array.isArray(submissions)) return null;
  const seen = new Set();
  const result = [];
  for (const sub of submissions) {
    if (sub?.statusDisplay !== 'Accepted' || !sub.titleSlug || seen.has(sub.titleSlug)) {
      continue;
    }
    seen.add(sub.titleSlug);
    result.push({
      title: sub.title,
      slug: sub.titleSlug,
      lang: sub.lang === 'java' ? 'Java' : sub.lang,
    });
    if (result.length >= limit) break;
  }
  return result.length > 0 ? result : null;
}

export default function LeetCode() {
  const [liveData, setLiveData] = useState(null);

  useEffect(() => {
    if (!LEETCODE.liveStatsEndpoint) return;

    const controller = new AbortController();
    fetch(LEETCODE.liveStatsEndpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data) return;
        const easySolved = data.easySolved ?? data.easy?.solved;
        const mediumSolved = data.mediumSolved ?? data.medium?.solved;
        const hardSolved = data.hardSolved ?? data.hard?.solved;

        if (
          typeof easySolved !== 'number' ||
          typeof mediumSolved !== 'number' ||
          typeof hardSolved !== 'number'
        ) {
          return;
        }

        const calendarMetrics = computeCalendarMetrics(data.submissionCalendar);
        const recent = extractRecentAccepted(data.recentSubmissions);

        setLiveData({
          stats: {
            easy: {
              solved: easySolved,
              total: data.totalEasy ?? LEETCODE.stats.easy.total,
            },
            medium: {
              solved: mediumSolved,
              total: data.totalMedium ?? LEETCODE.stats.medium.total,
            },
            hard: {
              solved: hardSolved,
              total: data.totalHard ?? LEETCODE.stats.hard.total,
            },
          },
          ranking: typeof data.ranking === 'number' ? data.ranking : null,
          calendarMetrics,
          recent,
        });
      })
      .catch(() => {
        // Keep configured snapshot stats on error or abort
      });

    return () => controller.abort();
  }, []);

  const stats = liveData?.stats ?? LEETCODE.stats;
  const recentSolved = liveData?.recent ?? LEETCODE.recentSolved ?? [];

  const highlights = useMemo(() => {
    return LEETCODE.highlights.map((item) => {
      if (item.id === 'ranking' && liveData?.ranking) {
        return { ...item, value: `#${liveData.ranking.toLocaleString()}` };
      }
      if (item.id === 'streak' && liveData?.calendarMetrics) {
        return { ...item, value: `${liveData.calendarMetrics.maxStreak} Days` };
      }
      if (item.id === 'activeDays' && liveData?.calendarMetrics) {
        return { ...item, value: String(liveData.calendarMetrics.activeDays) };
      }
      return item;
    });
  }, [liveData]);

  const { totalSolved, totalQuestions, completionRate, segments, difficulties } = useMemo(() => {
    const solvedSum = stats.easy.solved + stats.medium.solved + stats.hard.solved;
    const totalSum = stats.easy.total + stats.medium.total + stats.hard.total;
    const safeSolved = solvedSum || 1;

    const difficultyList = [
      {
        id: 'easy',
        label: 'Easy',
        solved: stats.easy.solved,
        total: stats.easy.total,
        color: '#34d399', // emerald-400
        textClass: 'text-emerald-400',
        barClass: 'bg-emerald-400',
        trackClass: 'bg-emerald-500/15',
      },
      {
        id: 'medium',
        label: 'Medium',
        solved: stats.medium.solved,
        total: stats.medium.total,
        color: '#fbbf24', // amber-400
        textClass: 'text-amber-400',
        barClass: 'bg-amber-400',
        trackClass: 'bg-amber-500/15',
      },
      {
        id: 'hard',
        label: 'Hard',
        solved: stats.hard.solved,
        total: stats.hard.total,
        color: '#fb7185', // rose-400
        textClass: 'text-rose-400',
        barClass: 'bg-rose-400',
        trackClass: 'bg-rose-500/15',
      },
    ];

    const nonZeroCount = difficultyList.filter((d) => d.solved > 0).length;
    const gap = nonZeroCount > 1 ? 5 : 0;
    let cumulative = 0;
    const ringSegments = difficultyList.map((diff) => {
      const fraction = solvedSum > 0 ? diff.solved / safeSolved : 0;
      const rawLength = fraction * CIRCUMFERENCE;
      const dashLength = diff.solved > 0 ? Math.max(0, rawLength - gap) : 0;
      const offset = -cumulative;
      cumulative += rawLength;
      return {
        ...diff,
        dashArray: `${dashLength} ${CIRCUMFERENCE}`,
        dashOffset: offset,
      };
    });

    return {
      totalSolved: solvedSum,
      totalQuestions: totalSum,
      completionRate: totalSum > 0 ? ((solvedSum / totalSum) * 100).toFixed(1) : '0.0',
      segments: ringSegments,
      difficulties: difficultyList,
    };
  }, [stats]);

  return (
    <section id="leetcode" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Problem Solving"
          title="LeetCode &amp; DSA"
          subtitle="Consistent practice in data structures, algorithms, and complexity analysis to write faster, cleaner production code."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Card: Profile & Donut Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 lg:col-span-5"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl" />

            {/* Card Header */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-400">
                  <Code2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">LeetCode</h3>
                  <p className="font-mono text-xs text-slate-400">@{LEETCODE.username}</p>
                </div>
              </div>

              {liveData ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  </span>
                  Live
                </span>
              ) : LEETCODE.isPlaceholder ? (
                <span
                  title="Update your LeetCode username and stats in src/data/portfolioData.js"
                  className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-amber-300"
                >
                  Sample Stats
                </span>
              ) : null}
            </div>

            {/* SVG Donut Chart */}
            <div className="relative z-10 my-7 flex flex-col items-center justify-center">
              <div className="relative" style={{ width: RING_SIZE, height: RING_SIZE }}>
                <svg
                  width={RING_SIZE}
                  height={RING_SIZE}
                  viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
                  className="-rotate-90"
                  role="img"
                  aria-label={`${totalSolved} problems solved: ${stats.easy.solved} easy, ${stats.medium.solved} medium, ${stats.hard.solved} hard`}
                >
                  {/* Background track */}
                  <circle
                    cx={RING_SIZE / 2}
                    cy={RING_SIZE / 2}
                    r={RADIUS}
                    fill="none"
                    stroke="rgba(255,255,255,0.06)"
                    strokeWidth={STROKE_WIDTH}
                  />

                  {/* Difficulty segments */}
                  {segments.map((segment, idx) =>
                    segment.solved > 0 ? (
                      <motion.circle
                        key={segment.id}
                        cx={RING_SIZE / 2}
                        cy={RING_SIZE / 2}
                        r={RADIUS}
                        fill="none"
                        stroke={segment.color}
                        strokeWidth={STROKE_WIDTH}
                        strokeLinecap="round"
                        strokeDashoffset={segment.dashOffset}
                        initial={{ strokeDasharray: `0 ${CIRCUMFERENCE}` }}
                        whileInView={{ strokeDasharray: segment.dashArray }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{
                          duration: 0.85,
                          delay: 0.15 + idx * 0.12,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    ) : null
                  )}
                </svg>

                {/* Center Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-display text-4xl font-bold tracking-tight text-white">
                    {totalSolved}
                  </span>
                  <span className="mt-0.5 font-mono text-[11px] text-slate-400">
                    / {totalQuestions} solved
                  </span>
                  <span className="mt-1 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    {completionRate}%
                  </span>
                </div>
              </div>

              {/* Languages Breakdown */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {LEETCODE.languages?.length ? (
                  LEETCODE.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      <Terminal className="h-3 w-3 text-blue-400" />
                      <span className="font-semibold text-white">{lang.name}</span>
                      <span className="text-slate-500">{lang.count}</span>
                    </span>
                  ))
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    Primary Language:{' '}
                    <span className="font-semibold text-white">{LEETCODE.primaryLanguage}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Profile CTA */}
            <a
              href={LEETCODE.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs font-semibold text-amber-200 transition-all duration-200 hover:border-amber-400/50 hover:bg-amber-500/20 hover:text-white"
            >
              View LeetCode Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Right Column: Difficulty Bars, Metrics & DSA Topics */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Difficulty Breakdown Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="glass-panel rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold text-white">
                  Difficulty Breakdown
                </h3>
                <span className="font-mono text-xs text-slate-400">Solved vs. Total</span>
              </div>

              <div className="space-y-4">
                {difficulties.map((diff, idx) => {
                  const pct = diff.total > 0 ? Math.min(100, (diff.solved / diff.total) * 100) : 0;
                  return (
                    <div key={diff.id}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className={`font-semibold ${diff.textClass}`}>{diff.label}</span>
                        <span className="font-mono text-slate-300">
                          <span className="font-semibold text-white">{diff.solved}</span>
                          <span className="text-slate-500"> / {diff.total}</span>
                        </span>
                      </div>
                      <div className={`h-2.5 w-full overflow-hidden rounded-full ${diff.trackClass}`}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{
                            duration: 0.75,
                            delay: 0.15 + idx * 0.1,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full ${diff.barClass}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Quick Highlights Row */}
            <div className="grid gap-4 sm:grid-cols-3">
              {highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[item.id] || Trophy;
                const accent =
                  HIGHLIGHT_ACCENTS[item.id] || 'border-blue-500/25 bg-blue-500/10 text-blue-400';

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.12 + idx * 0.06 }}
                    className="glass-panel rounded-2xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15"
                  >
                    <div
                      className={`mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border ${accent}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <p className="font-display text-xl font-bold text-white">{item.value}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">{item.label}</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Focus Topics Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="glass-panel flex-1 rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-500/25 bg-blue-500/10 text-blue-400">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    Top DSA Topics Solved
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {LEETCODE.topics.map((topic) => {
                  const name = typeof topic === 'string' ? topic : topic.name;
                  const count = typeof topic === 'object' ? topic.count : null;
                  return (
                    <span
                      key={name}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-amber-400/35 hover:bg-amber-500/10 hover:text-amber-200"
                    >
                      <span>{name}</span>
                      {typeof count === 'number' && (
                        <span className="text-[10px] text-slate-500">{count}</span>
                      )}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Recent Accepted Submissions */}
        {recentSolved.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="glass-panel mt-6 rounded-2xl p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                </span>
                <h3 className="font-display text-base font-semibold text-white">
                  Recent Accepted Problems
                </h3>
              </div>
              <span className="font-mono text-xs text-slate-500">Latest unique solves</span>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {recentSolved.map((problem) => (
                <a
                  key={problem.slug}
                  href={`https://leetcode.com/problems/${problem.slug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 transition-all duration-200 hover:border-emerald-400/35 hover:bg-emerald-500/10"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-slate-200 transition-colors group-hover:text-white">
                      {problem.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-slate-500">{problem.lang}</p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-emerald-400" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
