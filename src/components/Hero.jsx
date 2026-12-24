import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import DeveloperRobot from './DeveloperRobot';

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const robotY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen flex-col justify-center pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pb-24"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Personal Introduction */}
          <motion.div style={{ y: textY }} className="lg:col-span-6">
            {/* Availability & Location Badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Personal Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mb-3"
            >
              <p className="font-mono text-xs text-cyan-400 sm:text-sm">
                &gt; Hi, I&apos;m
              </p>
              <p className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Vaibhav Kurhewar
              </p>
              <p className="mt-1 font-mono text-xs text-blue-400 sm:text-sm">
                Java Backend Developer <span className="text-slate-600">|</span> Full Stack Developer{' '}
                <span className="text-slate-600">|</span> Software Engineer
              </p>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-3xl leading-[1.1] font-bold tracking-tight text-white sm:text-5xl lg:text-[3.05rem]"
            >
              Building{' '}
              <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Digital Experiences
              </span>{' '}
              &amp; Scalable Backend Systems.
            </motion.h1>

            {/* Supporting Bio */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
            >
              {PROFILE.heroSubheading}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-violet-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:scale-[1.02] hover:shadow-blue-500/40 active:scale-[0.99]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="/resume.pdf"
                download="Vaibhav_Kurhewar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-all duration-200 hover:border-blue-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                <Download className="h-4 w-4 text-cyan-400" />
                Download Resume
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-white/[0.08] pt-6"
            >
              <span className="mr-1 font-mono text-xs text-slate-500 uppercase">Connect:</span>
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
              >
                <Github className="h-3.5 w-3.5 text-slate-400" />
                GitHub
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/30 hover:bg-blue-500/10 hover:text-blue-200"
              >
                <Linkedin className="h-3.5 w-3.5 text-blue-400" />
                LinkedIn
              </a>
              <a
                href={PROFILE.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-amber-400/30 hover:bg-amber-500/10 hover:text-amber-200"
              >
                <Code2 className="h-3.5 w-3.5 text-amber-400" />
                LeetCode
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/30 hover:bg-cyan-500/10 hover:text-cyan-200"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied Email
                  </>
                ) : (
                  <>
                    <Mail className="h-3.5 w-3.5 text-cyan-400" />
                    Email
                    <Copy className="h-3 w-3 text-slate-500" />
                  </>
                )}
              </button>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Animated Developer Robot */}
          <motion.div
            style={{ y: robotY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <DeveloperRobot />
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Down Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="mt-10 flex justify-center lg:absolute lg:right-0 lg:bottom-6 lg:left-0 lg:mt-0"
      >
        <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="group inline-flex flex-col items-center gap-1.5 font-mono text-[11px] tracking-wider text-slate-400 uppercase transition-colors hover:text-cyan-300"
          aria-label="Scroll down to About section"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-cyan-400/50"
          >
            <ArrowDown className="h-3 w-3 text-cyan-400" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  );
}
