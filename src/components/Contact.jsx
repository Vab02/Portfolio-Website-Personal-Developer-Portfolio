import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({
        type: 'error',
        message: 'Please fill out your name, email address, and message.',
      });
      return;
    }

    // Honest handling when no external form backend endpoint is configured
    if (!PROFILE.contactFormEndpoint) {
      setStatus({
        type: 'config-needed',
        message:
          'Contact form backend is not configured yet. Add your Formspree endpoint to contactFormEndpoint in src/data/portfolioData.js, or use the direct email button below.',
      });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    try {
      const response = await fetch(PROFILE.contactFormEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: 'Unable to send message right now. Please try emailing directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while sending message. Please use the direct email link.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.socials.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(formData.message || '')}`;

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Build Something Great Together."
          subtitle="Open to software developer roles, backend engineering opportunities, and full-stack collaborations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Connect with me on LinkedIn, explore my repositories on GitHub, or send a message using the form.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-all hover:border-blue-400/40 hover:bg-blue-500/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                      <Linkedin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">LinkedIn</p>
                      <p className="font-mono text-xs text-slate-400">Professional Profile</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-blue-400">Connect &rarr;</span>
                </a>

                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-all hover:border-violet-400/40 hover:bg-violet-500/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/15 text-violet-400">
                      <Github className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">GitHub</p>
                      <p className="font-mono text-xs text-slate-400">Code &amp; Repositories</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-violet-400">Explore &rarr;</span>
                </a>

                <a
                  href={`mailto:${PROFILE.socials.email}`}
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 transition-all hover:border-cyan-400/40 hover:bg-cyan-500/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-white">Email</p>
                      <p className="font-mono text-xs text-slate-400">{PROFILE.socials.email}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-cyan-400">Write &rarr;</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs font-medium text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#07090f]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs font-medium text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#07090f]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs font-medium text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, role, or inquiry..."
                  className="w-full resize-y rounded-xl border border-white/10 bg-[#07090f]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-400 focus:outline-none"
                />
              </div>

              {/* Status Banner */}
              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'config-needed'
                      ? 'border-amber-500/30 bg-amber-500/10 text-amber-200'
                      : 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    {status.type === 'config-needed' && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 underline underline-offset-4 hover:text-cyan-200"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open in default email client instead
                      </a>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="font-mono text-[11px] text-slate-500">
                  Powered by Formspree-ready endpoint configuration
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
