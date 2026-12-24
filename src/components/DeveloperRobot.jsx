import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Coffee, Sparkles, Terminal } from 'lucide-react';
import { LEETCODE, PROFILE } from '../data/portfolioData';

const STATUS_MESSAGES = [
  { icon: Terminal, text: 'Coding in Java & Spring Boot...', accent: 'text-blue-300' },
  { icon: Sparkles, text: 'POST /api/v1/jobs -> 200 OK', accent: 'text-emerald-300' },
  {
    icon: Terminal,
    text: `LeetCode: ${LEETCODE.stats.easy.solved + LEETCODE.stats.medium.solved + LEETCODE.stats.hard.solved} Solved`,
    accent: 'text-amber-300',
  },
  { icon: Coffee, text: 'Building React.js interfaces...', accent: 'text-cyan-300' },
  { icon: Sparkles, text: 'docker compose up -d', accent: 'text-violet-300' },
];

export default function DeveloperRobot() {
  const [statusIndex, setStatusIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [turbo, setTurbo] = useState(false);
  const [awayGivingTour, setAwayGivingTour] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('hero');
    if (!heroEl) return;

    const checkAway = () => {
      const rect = heroEl.getBoundingClientRect();
      setAwayGivingTour(rect.bottom <= window.innerHeight * 0.48);
    };

    window.addEventListener('scroll', checkAway, { passive: true });
    checkAway();
    return () => window.removeEventListener('scroll', checkAway);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setStatusIndex((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const currentStatus = awayGivingTour
    ? {
        icon: Sparkles,
        text: 'Got up to give you the tour!',
        accent: 'text-emerald-300',
      }
    : isHovered
      ? {
          icon: Sparkles,
          text: turbo ? 'Turbo coding mode activated!' : `Hi! I'm ${PROFILE.shortName}'s dev bot`,
          accent: 'text-cyan-200',
        }
      : turbo
        ? { icon: Sparkles, text: 'Turbo coding mode activated!', accent: 'text-amber-300' }
        : STATUS_MESSAGES[statusIndex];

  const StatusIcon = currentStatus.icon;
  const typingDuration = isHovered || turbo ? 0.16 : 0.28;

  return (
    <div
      className="relative mx-auto w-full max-w-[500px] select-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setTurbo((t) => !t)}
      role="img"
      title="Click to toggle turbo coding mode"
      aria-label="Animated developer robot coding Java, Spring Boot, and React applications at a futuristic desk"
    >
      {/* Ambient Radial Halo */}
      <div
        className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-blue-500/20 via-violet-500/20 to-cyan-500/20 opacity-75 blur-3xl transition-opacity duration-500"
        style={{ opacity: isHovered ? 0.95 : 0.65 }}
      />

      {/* Main Glass Stage */}
      <div className="glass-panel relative overflow-hidden rounded-3xl p-4 shadow-2xl sm:p-5">
        {/* Top Console Strip */}
        <div className="relative z-10 mb-2 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[11px] text-slate-400">
              {PROFILE.shortName.toLowerCase()}-bot.workspace
            </span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            {awayGivingTour ? 'TOURING' : 'ACTIVE'}
          </span>
        </div>

        {/* Live Status Bubble */}
        <div className="relative z-10 flex min-h-[34px] items-center justify-center pt-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStatus.text}
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#080b14]/90 px-3.5 py-1.5 font-mono text-[11px] shadow-lg"
            >
              <StatusIcon className={`h-3.5 w-3.5 ${currentStatus.accent}`} />
              <span className={currentStatus.accent}>{currentStatus.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Animated SVG Robot Scene */}
        <div className="relative z-10 mt-1">
          <svg
            viewBox="0 0 480 390"
            className="h-auto w-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Robot Metallic Gradients */}
              <linearGradient id="botHeadGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#e2e8f0" />
                <stop offset="45%" stopColor="#94a3b8" />
                <stop offset="100%" stopColor="#334155" />
              </linearGradient>

              <linearGradient id="botBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cbd5e1" />
                <stop offset="50%" stopColor="#64748b" />
                <stop offset="100%" stopColor="#1e293b" />
              </linearGradient>

              <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="60%" stopColor="#090d1a" />
                <stop offset="100%" stopColor="#05070e" />
              </linearGradient>

              <linearGradient id="deskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0b101d" />
              </linearGradient>

              <linearGradient id="screenGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#581c87" stopOpacity="0.35" />
              </linearGradient>

              <linearGradient id="cyanNeon" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="50%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>

              <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.45" />
                <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#06070a" stopOpacity="0" />
              </radialGradient>

              <radialGradient id="monitorLight" cx="50%" cy="100%" r="70%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
              </radialGradient>

              <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Rotating subtle orbit ring behind robot */}
            <motion.circle
              cx="240"
              cy="178"
              r="142"
              fill="none"
              stroke="rgba(96, 165, 250, 0.14)"
              strokeWidth="1.2"
              strokeDasharray="8 12"
              style={{ originX: '240px', originY: '178px' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx="240"
              cy="178"
              r="116"
              fill="none"
              stroke="rgba(167, 139, 250, 0.12)"
              strokeWidth="1"
              strokeDasharray="4 10"
              style={{ originX: '240px', originY: '178px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            />

            {/* Soft Floor / Aura Glow */}
            <ellipse cx="240" cy="340" rx="185" ry="30" fill="url(#floorGlow)" />

            {/* Floating Holographic Code Card (Top Left) */}
            <motion.g
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect
                x="28"
                y="62"
                width="102"
                height="64"
                rx="10"
                fill="rgba(12, 18, 34, 0.85)"
                stroke="rgba(56, 189, 248, 0.35)"
                strokeWidth="1.2"
              />
              <circle cx="40" cy="74" r="2.5" fill="#fb7185" />
              <circle cx="49" cy="74" r="2.5" fill="#fbbf24" />
              <circle cx="58" cy="74" r="2.5" fill="#34d399" />
              <motion.rect
                x="39"
                y="86"
                height="5"
                rx="2.5"
                fill="#60a5fa"
                animate={{ width: [24, 58, 42, 58] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.rect
                x="39"
                y="97"
                height="5"
                rx="2.5"
                fill="#a78bfa"
                animate={{ width: [46, 72, 34, 72] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              />
              <motion.rect
                x="39"
                y="108"
                height="5"
                rx="2.5"
                fill="#34d399"
                animate={{ width: [30, 48, 60, 30] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              />
            </motion.g>

            {/* Floating API / Metrics Card (Top Right) */}
            <motion.g
              animate={{ y: [5, -5, 5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect
                x="352"
                y="70"
                width="102"
                height="58"
                rx="10"
                fill="rgba(12, 18, 34, 0.85)"
                stroke="rgba(167, 139, 250, 0.35)"
                strokeWidth="1.2"
              />
              <text
                x="365"
                y="90"
                fill="#94a3b8"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
              >
                API LATENCY
              </text>
              {/* Animated Mini Bar Chart */}
              {[
                { x: 365, h: 14, delay: 0, color: '#38bdf8' },
                { x: 379, h: 20, delay: 0.2, color: '#818cf8' },
                { x: 393, h: 12, delay: 0.4, color: '#34d399' },
                { x: 407, h: 22, delay: 0.6, color: '#38bdf8' },
                { x: 421, h: 16, delay: 0.8, color: '#a78bfa' },
                { x: 435, h: 19, delay: 1.0, color: '#22d3ee' },
              ].map((bar) => (
                <motion.rect
                  key={bar.x}
                  x={bar.x}
                  width="8"
                  rx="2"
                  fill={bar.color}
                  animate={{
                    y: [118 - bar.h, 118 - bar.h * 0.55, 118 - bar.h],
                    height: [bar.h, bar.h * 0.55, bar.h],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    delay: bar.delay,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </motion.g>

            {/* ================= ROBOT BODY & HEAD (Gets up to tour when scrolling past Hero!) ================= */}
            <motion.g
              animate={
                awayGivingTour
                  ? { y: -120, x: 40, opacity: 0, scale: 0.78 }
                  : { y: isHovered ? [-6, -1, -6] : [-3, 3, -3], x: 0, opacity: 1, scale: 1 }
              }
              transition={
                awayGivingTour
                  ? { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
                  : {
                      y: { duration: isHovered ? 1.8 : 3.2, repeat: Infinity, ease: 'easeInOut' },
                      opacity: { duration: 0.35 },
                      scale: { duration: 0.4 },
                    }
              }
            >
              {/* Shoulder/Neck Connector */}
              <rect x="225" y="198" width="30" height="18" rx="6" fill="#334155" />
              <rect x="229" y="202" width="22" height="4" rx="2" fill="#38bdf8" opacity="0.6" />

              {/* Torso */}
              <path
                d="M188 232 C188 214 202 208 240 208 C278 208 292 214 292 232 L298 286 L182 286 Z"
                fill="url(#botBodyGrad)"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />

              {/* Chest Armor Panel */}
              <rect
                x="206"
                y="224"
                width="68"
                height="44"
                rx="12"
                fill="#0f172a"
                stroke="rgba(56, 189, 248, 0.35)"
                strokeWidth="1.2"
              />

              {/* Glowing Chest Core Badge ("VK") */}
              <motion.circle
                cx="240"
                cy="246"
                r="14"
                fill="rgba(56, 189, 248, 0.14)"
                stroke="#38bdf8"
                strokeWidth="1.6"
                filter="url(#neonBlur)"
                animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '240px', originY: '246px' }}
              />
              <text
                x="240"
                y="250"
                textAnchor="middle"
                fill="#e0f2fe"
                fontSize="11"
                fontWeight="700"
                fontFamily="Space Grotesk, Inter, sans-serif"
              >
                {PROFILE.initials}
              </text>

              {/* Robot Head (slight nodding tilt as it codes) */}
              <motion.g
                style={{ originX: '240px', originY: '198px' }}
                animate={{ rotate: isHovered ? [0, -4, 4, 0] : [-1.8, 1.8, -1.8] }}
                transition={{
                  duration: isHovered ? 1.4 : 4.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                {/* Antenna */}
                <line
                  x1="240"
                  y1="96"
                  x2="240"
                  y2="72"
                  stroke="#94a3b8"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <motion.circle
                  cx="240"
                  cy="68"
                  r="8"
                  fill="#38bdf8"
                  filter="url(#neonBlur)"
                  animate={{
                    fill: isHovered ? ['#38bdf8', '#fbbf24', '#38bdf8'] : ['#38bdf8', '#818cf8', '#38bdf8'],
                    scale: [1, 1.2, 1],
                  }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ originX: '240px', originY: '68px' }}
                />

                {/* Left Ear Pod / Headphones */}
                <rect
                  x="156"
                  y="130"
                  width="18"
                  height="42"
                  rx="8"
                  fill="#334155"
                  stroke="rgba(56, 189, 248, 0.45)"
                  strokeWidth="1.2"
                />
                <rect x="160" y="142" width="4" height="18" rx="2" fill="#38bdf8" />

                {/* Right Ear Pod / Headphones */}
                <rect
                  x="306"
                  y="130"
                  width="18"
                  height="42"
                  rx="8"
                  fill="#334155"
                  stroke="rgba(167, 139, 250, 0.45)"
                  strokeWidth="1.2"
                />
                <rect x="316" y="142" width="4" height="18" rx="2" fill="#a78bfa" />

                {/* Main Rounded Helmet */}
                <rect
                  x="168"
                  y="96"
                  width="144"
                  height="104"
                  rx="36"
                  fill="url(#botHeadGrad)"
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth="1.8"
                />

                {/* Specular Top Reflection */}
                <path
                  d="M196 108 C220 100 260 100 284 108"
                  fill="none"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Dark Glossy Visor Faceplate */}
                <rect
                  x="182"
                  y="116"
                  width="116"
                  height="66"
                  rx="22"
                  fill="url(#visorGrad)"
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="1.5"
                />

                {/* Blinking & Tracking Cyan Eyes */}
                <motion.g
                  animate={{
                    x: isHovered ? 0 : [-3, 3, -3],
                    scaleY: [1, 1, 1, 0.12, 1, 1, 1, 1],
                  }}
                  transition={{
                    x: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
                    scaleY: { duration: 3.8, repeat: Infinity, times: [0, 0.44, 0.47, 0.5, 0.53, 0.7, 0.9, 1] },
                  }}
                  style={{ originX: '240px', originY: '146px' }}
                >
                  {/* Left Eye */}
                  <rect
                    x="204"
                    y="134"
                    width="22"
                    height="24"
                    rx="9"
                    fill="#38bdf8"
                    filter="url(#neonBlur)"
                  />
                  <circle cx="211" cy="141" r="3" fill="#e0f2fe" />

                  {/* Right Eye */}
                  <rect
                    x="254"
                    y="134"
                    width="22"
                    height="24"
                    rx="9"
                    fill="#38bdf8"
                    filter="url(#neonBlur)"
                  />
                  <circle cx="261" cy="141" r="3" fill="#e0f2fe" />
                </motion.g>

                {/* Cute Digital Smile */}
                <motion.path
                  d={isHovered ? 'M224 166 Q240 179 256 166' : 'M228 167 Q240 174 252 167'}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  filter="url(#neonBlur)"
                />
              </motion.g>

              {/* ================= TYPING ARMS ================= */}
              {/* Left Arm (Typing rapidly) */}
              <motion.g
                style={{ originX: '186px', originY: '234px' }}
                animate={{
                  rotate: [0, -7, 2, -5, 0],
                  y: [0, 4, -2, 3, 0],
                }}
                transition={{
                  duration: typingDuration * 2.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <circle cx="184" cy="236" r="13" fill="#475569" stroke="rgba(255,255,255,0.2)" />
                <path
                  d="M178 240 L166 284 L208 292"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Hand */}
                <circle cx="212" cy="292" r="10" fill="#e2e8f0" stroke="#38bdf8" strokeWidth="1.5" />
              </motion.g>

              {/* Right Arm (Alternating typing rhythm) */}
              <motion.g
                style={{ originX: '294px', originY: '234px' }}
                animate={{
                  rotate: isHovered ? [0, -18, 8, -18, 0] : [0, 6, -3, 5, 0],
                  y: [0, -3, 4, -2, 0],
                }}
                transition={{
                  duration: isHovered ? 0.8 : typingDuration * 2.2,
                  repeat: Infinity,
                  delay: 0.14,
                  ease: 'easeInOut',
                }}
              >
                <circle cx="296" cy="236" r="13" fill="#475569" stroke="rgba(255,255,255,0.2)" />
                <path
                  d="M302 240 L314 284 L272 292"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="16"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Hand */}
                <circle cx="268" cy="292" r="10" fill="#e2e8f0" stroke="#a78bfa" strokeWidth="1.5" />
              </motion.g>
            </motion.g>

            {/* Holographic "BRB" Note when robot leaves desk to give tour */}
            <AnimatePresence>
              {awayGivingTour && (
                <motion.g
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3 }}
                >
                  <rect
                    x="156"
                    y="168"
                    width="168"
                    height="50"
                    rx="12"
                    fill="rgba(12, 18, 34, 0.9)"
                    stroke="rgba(52, 211, 153, 0.45)"
                    strokeWidth="1.2"
                  />
                  <text
                    x="240"
                    y="189"
                    textAnchor="middle"
                    fill="#6ee7b7"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    BRB - Giving a tour!
                  </text>
                  <text
                    x="240"
                    y="206"
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    Scroll up to return to desk
                  </text>
                </motion.g>
              )}
            </AnimatePresence>

            {/* ================= DESK & WORKSTATION ================= */}
            {/* Light Cone radiating from Laptop */}
            <polygon points="156,294 324,294 358,200 122,200" fill="url(#monitorLight)" opacity="0.7" />

            {/* Curved Futuristic Desk Surface */}
            <rect
              x="54"
              y="300"
              width="372"
              height="26"
              rx="10"
              fill="url(#deskGrad)"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1.2"
            />
            {/* Glowing Cyan Front Rim Light */}
            <line
              x1="68"
              y1="301"
              x2="412"
              y2="301"
              stroke="url(#cyanNeon)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#neonBlur)"
            />

            {/* Desk Legs */}
            <rect x="86" y="326" width="12" height="36" rx="4" fill="#1e293b" />
            <rect x="382" y="326" width="12" height="36" rx="4" fill="#1e293b" />

            {/* Laptop Base */}
            <rect
              x="166"
              y="291"
              width="148"
              height="10"
              rx="4"
              fill="#334155"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            {/* Tiny pulsing typing sparks on keyboard (only when robot is at desk) */}
            {!awayGivingTour && (
              <>
                <motion.circle
                  cx="212"
                  cy="292"
                  r="3"
                  fill="#38bdf8"
                  animate={{ opacity: [0, 1, 0], y: [0, -8, -12] }}
                  transition={{ duration: 0.6, repeat: Infinity }}
                />
                <motion.circle
                  cx="268"
                  cy="292"
                  r="3"
                  fill="#a78bfa"
                  animate={{ opacity: [0, 1, 0], y: [0, -9, -13] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                />
              </>
            )}

            {/* Laptop Screen (viewed from back/angle with glowing logo) */}
            <rect
              x="182"
              y="252"
              width="116"
              height="40"
              rx="6"
              fill="#0b1222"
              stroke="rgba(56, 189, 248, 0.45)"
              strokeWidth="1.5"
            />
            <rect x="186" y="256" width="108" height="32" rx="4" fill="url(#screenGlow)" />
            {/* Code brackets on laptop back */}
            <text
              x="240"
              y="277"
              textAnchor="middle"
              fill="#7dd3fc"
              fontSize="14"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              filter="url(#neonBlur)"
            >
              &lt;/&gt;
            </text>

            {/* Coffee Mug + Rising Steam (Right Side of Desk) */}
            <g>
              <rect x="348" y="274" width="22" height="26" rx="4" fill="#cbd5e1" />
              <rect x="348" y="280" width="22" height="6" fill="#3b82f6" />
              <path
                d="M370 280 C379 280 379 294 370 294"
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Steam Wisps */}
              <motion.path
                d="M354 270 Q351 262 356 254"
                fill="none"
                stroke="rgba(226,232,240,0.45)"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [2, -8], opacity: [0, 0.7, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.path
                d="M362 270 Q365 261 360 252"
                fill="none"
                stroke="rgba(226,232,240,0.35)"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ y: [2, -10], opacity: [0, 0.6, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, delay: 0.7, ease: 'easeOut' }}
              />
            </g>

            {/* Small Potted Tech Plant (Left Side of Desk) */}
            <g>
              <path d="M98 282 L120 282 L117 300 L101 300 Z" fill="#334155" stroke="#475569" />
              <motion.ellipse
                cx="103"
                cy="274"
                rx="6"
                ry="11"
                fill="#10b981"
                transform="rotate(-22 103 274)"
                animate={{ rotate: [-22, -18, -22] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.ellipse
                cx="115"
                cy="274"
                rx="6"
                ry="11"
                fill="#34d399"
                transform="rotate(20 115 274)"
                animate={{ rotate: [20, 24, 20] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              />
              <ellipse cx="109" cy="270" rx="5" ry="12" fill="#059669" />
            </g>
          </svg>
        </div>

        {/* Bottom Floating Stack Labels */}
        <div className="relative z-10 mt-1 flex flex-wrap items-center justify-center gap-2 border-t border-white/[0.06] pt-3">
          {[
            { label: 'Java', className: 'border-blue-500/30 bg-blue-500/10 text-blue-300' },
            {
              label: 'Spring Boot',
              className: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
            },
            { label: 'React.js', className: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300' },
            { label: 'MySQL', className: 'border-blue-400/30 bg-blue-400/10 text-blue-200' },
            {
              label: 'DSA / LeetCode',
              className: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
            },
          ].map((chip) => (
            <span
              key={chip.label}
              className={`rounded-lg border px-2.5 py-1 font-mono text-[10px] font-medium ${chip.className}`}
            >
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
