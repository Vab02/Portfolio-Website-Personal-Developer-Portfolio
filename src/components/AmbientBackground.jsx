import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

export default function AmbientBackground() {
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 25, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 25, mass: 0.5 });

  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.04) 40%, transparent 75%)`;

  useEffect(() => {
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern mask-radial-faded absolute inset-0 opacity-80" />

      {/* Top electric blue & violet aura */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            'radial-gradient(circle, rgba(59,130,246,0.55) 0%, rgba(139,92,246,0.35) 45%, transparent 75%)',
        }}
      />

      {/* Secondary cyan-violet ambient glow */}
      <div
        className="absolute top-[38%] -right-40 h-[420px] w-[420px] rounded-full opacity-15 blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.45) 0%, rgba(139,92,246,0.25) 60%, transparent 80%)',
        }}
      />

      {/* Lower left subtle glow */}
      <div
        className="absolute bottom-[12%] -left-32 h-[380px] w-[380px] rounded-full opacity-15 blur-[130px]"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 75%)',
        }}
      />

      {/* Interactive cursor spotlight */}
      <motion.div className="absolute inset-0" style={{ background: spotlight }} />
    </div>
  );
}
