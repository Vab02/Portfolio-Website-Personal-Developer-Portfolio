import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Info, Quote, Sparkles } from 'lucide-react';
import { INSPIRATION_QUOTES, MORE_INSPIRATION_QUOTES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

function FeaturedQuoteCard({ item }) {
  const [showContext, setShowContext] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-panel group relative overflow-hidden rounded-3xl border border-white/10 transition-all duration-500 ${item.accent.border} hover:shadow-2xl hover:shadow-emerald-500/10`}
    >
      {/* Subtle Ambient Corner Wash */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent.glow} opacity-50 transition-opacity duration-500 group-hover:opacity-90`}
      />

      <div className="relative z-10 grid lg:grid-cols-12">
        {/* Widescreen Artwork Panel */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#06090f] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
          <img
            src={item.image}
            alt={item.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Cinematic dark scrim fading seamlessly into copy panel */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-[#080b12]/20 lg:to-[#0c101b]" />

          {/* Floating Spotlight Pill */}
          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2 sm:top-5 sm:left-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#06090f]/80 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 uppercase backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              Featured Spotlight
            </span>
          </div>
        </div>

        {/* Editorial Quote Panel */}
        <div className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-medium tracking-wider text-slate-300 uppercase">
              {item.anime}
            </span>
            <span className="text-slate-600">·</span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${item.accent.badge}`}
            >
              {item.quoteType}
            </span>
          </div>

          <Quote className={`mt-6 h-8 w-8 ${item.accent.quoteIcon} opacity-80`} />

          <motion.blockquote
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-4 font-display text-2xl leading-[1.25] font-bold tracking-tight text-white sm:text-3xl"
          >
            &ldquo;{item.quote}&rdquo;
          </motion.blockquote>

          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <p className="font-display text-lg font-bold text-white">{item.character}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {item.themes.map((theme) => (
                <span
                  key={theme}
                  className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${item.accent.tag}`}
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>

          {/* Toggleable Source Verification Note */}
          <div className="mt-5">
            <button
              type="button"
              onClick={() => setShowContext((prev) => !prev)}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 transition-colors hover:text-emerald-300"
            >
              <Info className="h-3.5 w-3.5" />
              {showContext ? 'Hide quote note' : 'Quote verification note'}
            </button>

            <AnimatePresence>
              {showContext && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="mt-2 overflow-hidden text-xs leading-relaxed text-slate-400"
                >
                  {item.sourceNote}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function QuoteCard({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`glass-panel group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 transition-all duration-500 hover:-translate-y-1 ${item.accent.border} hover:shadow-2xl`}
    >
      {/* Subtle Hover Wash */}
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${item.accent.glow} opacity-0 transition-opacity duration-500 group-hover:opacity-70`}
      />

      {/* Cinematic Artwork Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#06090f]">
        <img
          src={item.image}
          alt={item.imageAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0e18] via-[#0b0e18]/35 to-transparent" />

        {/* Anime & Verification Tag Overlaid Top */}
        <div className="absolute top-3.5 right-3.5 left-3.5 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full border border-white/15 bg-[#06090f]/75 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-slate-200 uppercase backdrop-blur-md">
            {item.anime}
          </span>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] backdrop-blur-md ${item.accent.badge}`}
          >
            {item.quoteType}
          </span>
        </div>
      </div>

      {/* Quote Content */}
      <div className="relative z-10 flex flex-1 flex-col p-6">
        <Quote className={`h-6 w-6 ${item.accent.quoteIcon} opacity-80`} />

        <motion.blockquote
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 + index * 0.06 }}
          className="mt-3 font-display text-lg leading-snug font-semibold text-white sm:text-xl"
        >
          &ldquo;{item.quote}&rdquo;
        </motion.blockquote>

        {item.sourceNote && (
          <p className="mt-2.5 text-[11px] leading-relaxed text-slate-400">
            {item.sourceNote}
          </p>
        )}

        <div className="mt-auto pt-5">
          <div className="border-t border-white/[0.08] pt-4">
            <p className="font-display text-base font-bold text-white">{item.character}</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {item.themes.map((theme) => (
                <span
                  key={theme}
                  className={`rounded-md border px-2 py-0.5 font-mono text-[10px] ${item.accent.tag}`}
                >
                  {theme}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Inspiration() {
  const [showMore, setShowMore] = useState(false);

  const featured = INSPIRATION_QUOTES.find((q) => q.featured) || INSPIRATION_QUOTES[0];
  const others = INSPIRATION_QUOTES.filter((q) => q.id !== featured.id);

  return (
    <section id="inspiration" className="relative overflow-hidden py-24 sm:py-28">
      {/* Subtle section-specific cinematic aura */}
      <div
        className="pointer-events-none absolute top-1/4 -left-32 h-[380px] w-[380px] rounded-full bg-emerald-500/[0.06] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 bottom-10 h-[360px] w-[360px] rounded-full bg-rose-500/[0.06] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Mindset &amp; Philosophy"
          title="Words That Inspire"
          subtitle="Memorable philosophies from stories that reinforce discipline, resilience, bold ambition, and thoughtful craftsmanship in engineering and life."
        />

        {/* Featured Highlight Card (Roronoa Zoro) */}
        <FeaturedQuoteCard item={featured} />

        {/* 2x2 Cinematic Gallery Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {others.map((item, idx) => (
            <QuoteCard key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* More Inspiration Interactive Expansion */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setShowMore((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 font-mono text-xs font-medium text-slate-200 backdrop-blur-sm transition-all duration-200 hover:border-violet-400/45 hover:bg-violet-500/15 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5 text-violet-400" />
            {showMore ? 'Show Less' : 'More Inspiration'}
            {showMore ? (
              <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            )}
          </button>

          <AnimatePresence>
            {showMore && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.3 }}
                className="mt-6 grid w-full gap-4 md:grid-cols-3"
              >
                {MORE_INSPIRATION_QUOTES.map((bonus) => (
                  <div
                    key={bonus.id}
                    className="glass-panel flex flex-col rounded-2xl border border-white/[0.08] p-5 transition-colors hover:border-violet-400/30"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                        {bonus.anime}
                      </span>
                      <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] text-slate-300">
                        {bonus.quoteType}
                      </span>
                    </div>
                    <blockquote className="mt-3 text-sm leading-relaxed text-slate-200 italic">
                      &ldquo;{bonus.quote}&rdquo;
                    </blockquote>
                    <div className="mt-auto pt-4">
                      <p className="font-display text-sm font-semibold text-white">
                        &mdash; {bonus.character}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {bonus.themes.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-400"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-8 text-center font-mono text-[10px] text-slate-500">
          Original anime-inspired silhouette artwork created for this portfolio. Paraphrased and translated quotes are labeled above.
        </p>
      </div>
    </section>
  );
}
