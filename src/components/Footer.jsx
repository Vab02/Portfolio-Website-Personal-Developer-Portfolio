import { Link } from 'react-router-dom';
import { Code2, Github, Linkedin, Lock, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.08] bg-[#050609]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-base font-bold text-white">{PROFILE.name}</p>
          <p className="mt-0.5 font-mono text-xs text-slate-400">Software Developer</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-blue-400/40 hover:text-blue-300"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.socials.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-amber-400/40 hover:text-amber-300"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${PROFILE.socials.email}`}
            aria-label="Email"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>

        <div className="flex flex-col items-center gap-1.5 sm:items-end">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>
          <Link
            to="/private-login"
            aria-label="Private Space"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-600 transition-colors hover:text-slate-300"
          >
            <Lock className="h-2.5 w-2.5" />
            Private Space
          </Link>
        </div>
      </div>
    </footer>
  );
}
