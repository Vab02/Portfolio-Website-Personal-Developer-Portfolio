import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  MessageSquare,
  X,
} from 'lucide-react';
import { LEETCODE, PROFILE } from '../data/portfolioData';

const TOUR_STOPS = [
  {
    id: 'about',
    label: 'About',
    pose: 'wave',
    accent: 'text-cyan-300',
    borderAccent: 'border-cyan-500/30',
    message: `Meet ${PROFILE.shortName}! CS graduate & CDAC 2026 focused on scalable backends.`,
  },
  {
    id: 'skills',
    label: 'Skills',
    pose: 'point',
    accent: 'text-blue-300',
    borderAccent: 'border-blue-500/30',
    message: 'His toolkit: Java, Spring Boot, Python, React.js, MySQL, Docker & REST APIs.',
  },
  {
    id: 'projects',
    label: 'Projects',
    pose: 'excited',
    accent: 'text-violet-300',
    borderAccent: 'border-violet-500/30',
    message: 'Real full-stack builds! Don’t miss the Job Portal with JWT & microservices.',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    pose: 'smart',
    accent: 'text-amber-300',
    borderAccent: 'border-amber-500/30',
    message: `${
      LEETCODE.stats.easy.solved + LEETCODE.stats.medium.solved + LEETCODE.stats.hard.solved
    }+ LeetCode problems solved — live-synced right from his profile!`,
  },
  {
    id: 'education',
    label: 'Education',
    pose: 'point',
    accent: 'text-cyan-300',
    borderAccent: 'border-cyan-500/30',
    message: 'Strong foundations: B.Tech in CSE followed by CDAC Advanced Computing.',
  },
  {
    id: 'services',
    label: 'Services',
    pose: 'excited',
    accent: 'text-blue-300',
    borderAccent: 'border-blue-500/30',
    message: 'Need APIs, full-stack apps, or database design? Here’s how he can help.',
  },
  {
    id: 'contact',
    label: 'Contact',
    pose: 'wave',
    accent: 'text-emerald-300',
    borderAccent: 'border-emerald-500/30',
    message: `That’s the tour! Reach out to ${PROFILE.shortName} — happy to connect!`,
  },
];

function MiniStandingRobot({ pose, isScrolling }) {
  const eyeColor =
    pose === 'excited'
      ? '#34d399'
      : pose === 'smart'
        ? '#fbbf24'
        : '#38bdf8';

  const leftArmAnim =
    pose === 'point'
      ? { rotate: [42, 34, 42] }
      : pose === 'excited'
        ? { rotate: [120, 145, 120] }
        : pose === 'smart'
          ? { rotate: [25, 18, 25] }
          : { rotate: [15, 25, 15] };

  const rightArmAnim =
    pose === 'wave'
      ? { rotate: [-110, -145, -110] }
      : pose === 'excited'
        ? { rotate: [-120, -145, -120] }
        : pose === 'smart'
          ? { rotate: [-45, -52, -45] }
          : { rotate: [-15, -24, -15] };

  return (
    <motion.div
      animate={{
        y: isScrolling ? [-8, 2, -8] : [-4, 4, -4],
        rotate: isScrolling ? -5 : 0,
      }}
      transition={{
        y: { duration: isScrolling ? 1.2 : 2.8, repeat: Infinity, ease: 'easeInOut' },
        rotate: { type: 'spring', stiffness: 200, damping: 18 },
      }}
      className="relative h-28 w-24 shrink-0 sm:h-32 sm:w-28"
    >
      <svg
        viewBox="0 0 120 150"
        className="h-full w-full overflow-visible drop-shadow-[0_12px_24px_rgba(56,189,248,0.28)]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="tourHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="50%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
          <linearGradient id="tourBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="55%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#1e293b" />
          </linearGradient>
          <linearGradient id="tourVisorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#05070e" />
          </linearGradient>
          <linearGradient id="thrusterFlame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e0f2fe" />
            <stop offset="35%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
          <filter id="tourGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Jet Thruster Flames */}
        <motion.path
          d="M46 122 L42 146 L50 122 Z"
          fill="url(#thrusterFlame)"
          animate={{ scaleY: isScrolling ? [1.2, 1.8, 1.2] : [0.8, 1.25, 0.8], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: isScrolling ? 0.25 : 0.45, repeat: Infinity }}
          style={{ originX: '46px', originY: '122px' }}
        />
        <motion.path
          d="M70 122 L74 146 L78 122 Z"
          fill="url(#thrusterFlame)"
          animate={{ scaleY: isScrolling ? [1.1, 1.7, 1.1] : [0.9, 1.2, 0.9], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: isScrolling ? 0.25 : 0.45, repeat: Infinity, delay: 0.1 }}
          style={{ originX: '74px', originY: '122px' }}
        />

        {/* Hover Legs / Boots */}
        <rect x="40" y="106" width="12" height="17" rx="6" fill="#475569" stroke="rgba(255,255,255,0.2)" />
        <rect x="68" y="106" width="12" height="17" rx="6" fill="#475569" stroke="rgba(255,255,255,0.2)" />
        <rect x="38" y="118" width="16" height="5" rx="2.5" fill="#38bdf8" filter="url(#tourGlow)" />
        <rect x="66" y="118" width="16" height="5" rx="2.5" fill="#38bdf8" filter="url(#tourGlow)" />

        {/* Left Arm (Points toward website content on the left!) */}
        <motion.g
          style={{ originX: '34px', originY: '74px' }}
          animate={leftArmAnim}
          transition={{ duration: pose === 'point' ? 1.2 : 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="28" y="70" width="11" height="28" rx="5.5" fill="#94a3b8" stroke="rgba(255,255,255,0.25)" />
          <circle cx="33.5" cy="99" r="6" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.2" />
        </motion.g>

        {/* Right Arm (Waves or celebrates!) */}
        <motion.g
          style={{ originX: '86px', originY: '74px' }}
          animate={rightArmAnim}
          transition={{ duration: pose === 'wave' ? 0.85 : 1.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="81" y="70" width="11" height="28" rx="5.5" fill="#94a3b8" stroke="rgba(255,255,255,0.25)" />
          <circle cx="86.5" cy="99" r="6" fill="#e2e8f0" stroke="#a78bfa" strokeWidth="1.2" />
        </motion.g>

        {/* Torso */}
        <rect
          x="36"
          y="67"
          width="48"
          height="42"
          rx="14"
          fill="url(#tourBodyGrad)"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="1.4"
        />
        {/* Chest Screen */}
        <rect x="45" y="75" width="30" height="24" rx="7" fill="#0f172a" stroke="rgba(56,189,248,0.4)" />
        <motion.circle
          cx="60"
          cy="87"
          r="7.5"
          fill="rgba(56,189,248,0.16)"
          stroke={eyeColor}
          strokeWidth="1.3"
          filter="url(#tourGlow)"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
          style={{ originX: '60px', originY: '87px' }}
        />
        <text
          x="60"
          y="90"
          textAnchor="middle"
          fill="#f8fafc"
          fontSize="6.5"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {PROFILE.initials}
        </text>

        {/* Neck */}
        <rect x="52" y="60" width="16" height="9" rx="4" fill="#334155" />

        {/* Head */}
        <motion.g
          style={{ originX: '60px', originY: '60px' }}
          animate={{ rotate: pose === 'point' ? [-6, -2, -6] : [-2, 3, -2] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {/* Antenna */}
          <line x1="60" y1="18" x2="60" y2="7" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
          <motion.circle
            cx="60"
            cy="6"
            r="4.5"
            fill={eyeColor}
            filter="url(#tourGlow)"
            animate={{ scale: [1, 1.25, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            style={{ originX: '60px', originY: '6px' }}
          />

          {/* Ear pods */}
          <rect x="20" y="30" width="9" height="22" rx="4.5" fill="#334155" stroke="rgba(56,189,248,0.5)" />
          <rect x="91" y="30" width="9" height="22" rx="4.5" fill="#334155" stroke="rgba(167,139,250,0.5)" />

          {/* Helmet */}
          <rect
            x="26"
            y="18"
            width="68"
            height="46"
            rx="18"
            fill="url(#tourHeadGrad)"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
          />

          {/* Visor */}
          <rect
            x="33"
            y="26"
            width="54"
            height="30"
            rx="11"
            fill="url(#tourVisorGrad)"
            stroke="rgba(56,189,248,0.35)"
          />

          {/* Blinking LED Eyes */}
          <motion.g
            animate={{ scaleY: [1, 1, 0.12, 1, 1] }}
            transition={{ duration: 3.6, repeat: Infinity, times: [0, 0.45, 0.49, 0.53, 1] }}
            style={{ originX: '60px', originY: '39px' }}
          >
            <rect x="43" y="33" width="11" height="12" rx="4.5" fill={eyeColor} filter="url(#tourGlow)" />
            <circle cx="46.5" cy="36.5" r="1.5" fill="#ffffff" />
            <rect x="66" y="33" width="11" height="12" rx="4.5" fill={eyeColor} filter="url(#tourGlow)" />
            <circle cx="69.5" cy="36.5" r="1.5" fill="#ffffff" />
          </motion.g>

          {/* Happy digital smile */}
          <path
            d={pose === 'excited' ? 'M52 48 Q60 55 68 48' : 'M54 49 Q60 53 66 49'}
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

export default function RobotTourGuide() {
  const [activeIndex, setActiveIndex] = useState(-1); // -1 means user is on Hero
  const [bubbleOpen, setBubbleOpen] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  // Track active section as user scrolls
  useEffect(() => {
    const heroEl = document.getElementById('hero');
    const stopElements = TOUR_STOPS.map((stop) => document.getElementById(stop.id)).filter(Boolean);
    const allTargets = heroEl ? [heroEl, ...stopElements] : stopElements;

    if (allTargets.length === 0) return;

    const handleScrollDetect = () => {
      const triggerLine = window.innerHeight * 0.42;
      let currentIdx = -1;

      if (heroEl) {
        const heroRect = heroEl.getBoundingClientRect();
        if (heroRect.bottom > window.innerHeight * 0.48) {
          setActiveIndex(-1);
          return;
        }
      }

      TOUR_STOPS.forEach((stop, idx) => {
        const el = document.getElementById(stop.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          currentIdx = idx;
        }
      });

      setActiveIndex(currentIdx === -1 ? 0 : currentIdx);
    };

    let scrollTimeout;
    const onScroll = () => {
      setIsScrolling(true);
      handleScrollDetect();
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => setIsScrolling(false), 180);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScrollDetect();

    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(scrollTimeout);
    };
  }, []);

  const jumpToStop = (index) => {
    if (index < 0) {
      const hero = document.getElementById('hero');
      if (hero) hero.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    const clamped = Math.min(TOUR_STOPS.length - 1, Math.max(0, index));
    const el = document.getElementById(TOUR_STOPS[clamped].id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setBubbleOpen(true);
    }
  };

  const isVisible = activeIndex >= 0;
  const currentStop = isVisible ? TOUR_STOPS[activeIndex] : null;

  return (
    <AnimatePresence>
      {isVisible && currentStop && (
        <motion.aside
          aria-label="Interactive Robot Portfolio Tour"
          initial={{ opacity: 0, x: 90, y: -120, scale: 0.7 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, y: -140, scale: 0.65 }}
          transition={{ type: 'spring', stiffness: 210, damping: 22 }}
          className="fixed right-3 bottom-3 z-40 flex items-end gap-2 sm:right-5 sm:bottom-5 sm:gap-3"
        >
          {/* Speech Bubble (Desktop expanded / Mobile toggleable) */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                key="tour-bubble"
                initial={{ opacity: 0, scale: 0.88, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88, y: 10 }}
                transition={{ duration: 0.22 }}
                className={`glass-panel relative mb-3 w-[238px] overflow-hidden rounded-2xl border p-3.5 shadow-2xl shadow-black/60 sm:w-[268px] sm:p-4 ${currentStop.borderAccent}`}
              >
                {/* Thin Scroll Progress Bar along top of bubble */}
                <div className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.06]">
                  <motion.div
                    className="h-full origin-left bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400"
                    style={{ scaleX: smoothProgress }}
                  />
                </div>

                {/* Bubble Header */}
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${currentStop.accent}`}>
                      Tour · {currentStop.label}
                    </span>
                    <span className="rounded-full bg-white/[0.07] px-1.5 py-0.5 font-mono text-[9px] text-slate-400">
                      {activeIndex + 1}/{TOUR_STOPS.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setBubbleOpen(false)}
                    aria-label="Hide tour guide message"
                    className="rounded-md p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Animated Commentary per Section */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentStop.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                    className="text-xs leading-relaxed text-slate-200"
                  >
                    {currentStop.message}
                  </motion.p>
                </AnimatePresence>

                {/* Prev / Next Tour Navigation */}
                <div className="mt-3 flex items-center justify-between border-t border-white/[0.07] pt-2.5">
                  <button
                    type="button"
                    onClick={() => jumpToStop(-1)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400 transition-colors hover:text-cyan-300"
                  >
                    <ChevronUp className="h-3 w-3" />
                    Back to Desk
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => jumpToStop(activeIndex - 1)}
                      aria-label="Previous section"
                      className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        activeIndex < TOUR_STOPS.length - 1
                          ? jumpToStop(activeIndex + 1)
                          : jumpToStop(-1)
                      }
                      aria-label={
                        activeIndex < TOUR_STOPS.length - 1 ? 'Next section' : 'Return to top'
                      }
                      className="flex h-6 w-6 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                    >
                      {activeIndex < TOUR_STOPS.length - 1 ? (
                        <ChevronRight className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 rotate-180" />
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Clickable Standing / Hovering Tour Robot */}
          <button
            type="button"
            onClick={() => setBubbleOpen((open) => !open)}
            aria-label={bubbleOpen ? 'Minimize robot tour guide' : 'Open robot tour guide'}
            title={bubbleOpen ? 'Click to minimize tour bubble' : `Touring ${currentStop.label} — click to open`}
            className="group relative focus:outline-none"
          >
            {!bubbleOpen && (
              <span className="absolute -top-1 -left-1 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/50 bg-[#0b1222] text-cyan-300 shadow-lg">
                <MessageSquare className="h-2.5 w-2.5" />
              </span>
            )}
            <MiniStandingRobot pose={currentStop.pose} isScrolling={isScrolling} />
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
