'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Mail,
  Download,
  Send,
  Copy,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import TerminalWindow from '@/components/ui/TerminalWindow';
import { socialLinks } from '@/data/social';
import { personalInfo } from '@/data/personal';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'copied'>('idle');
  const [emailCopied, setEmailCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.message.trim().length < 20) {
      nextErrors.message = 'Please write at least 20 characters so I understand your idea.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('idle');
    if (!validate()) return;

    const formatted = [
      `Hi Deep,`,
      ``,
      values.message.trim(),
      ``,
      `— ${values.name.trim()}`,
      `Subject: ${values.subject.trim() || 'Project / Collaboration Inquiry'}`,
      `Reply to: ${values.email.trim()}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setStatus('copied');
    } catch {
      // Fallback if clipboard API is blocked
      setStatus('idle');
      window.prompt('Copy your formatted message below:', formatted);
    }
  };

  const copyPlaceholderEmail = async () => {
    // No real email invented — copy LinkedIn URL for convenience
    try {
      await navigator.clipboard.writeText(socialLinks.linkedin);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Ignore
    }
  };

  const socialCards = [
    {
      name: 'GitHub',
      handle: '@DeepGhosh46',
      href: socialLinks.github,
      icon: Github,
      color: '#F2F4F8',
      desc: 'Repositories, code, and experiments',
    },
    {
      name: 'LinkedIn',
      handle: 'Deep Ghosh',
      href: socialLinks.linkedin,
      icon: Linkedin,
      color: '#6C9EFF',
      desc: 'Best channel for opportunities & chats',
    },
    {
      name: 'LeetCode',
      handle: '@Deep_Ghosh',
      href: socialLinks.leetcode,
      icon: BookOpen,
      color: '#F59E0B',
      desc: 'DSA and problem-solving activity',
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-28 px-5 sm:px-8 border-t border-border-subtle/60 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />
      <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-accent-blue/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeading
          command="./connect --init"
          title="LET'S BUILD SOMETHING GREAT"
          description="Have an interesting idea, an exciting AI project, or an opportunity to collaborate? Let's connect and turn ideas into working software."
          align="center"
        />

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Channels & Resume */}
          <div className="min-w-0 lg:col-span-5 space-y-5">
            {/* Email placeholder card — honest, no invented email */}
            <div className="rounded-2xl border border-border-subtle bg-bg-panel/60 p-5">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5 font-mono text-xs text-accent-blue">
                  <Mail size={15} /> EMAIL_ADDRESS
                </div>
                <span className="font-mono text-[10px] text-text-secondary px-2 py-0.5 rounded bg-bg-primary border border-border-subtle">
                  PLACEHOLDER
                </span>
              </div>
              <p className="font-mono text-sm text-text-primary">Not published — connect via LinkedIn</p>
              <p className="mt-2 text-xs text-text-secondary leading-relaxed">
                Email address not published yet. Reach me directly on LinkedIn — fastest response guaranteed.
              </p>
              <button
                onClick={copyPlaceholderEmail}
                className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-mono text-text-secondary hover:text-accent-blue transition-colors"
              >
                {emailCopied ? <Check size={12} className="text-accent-green" /> : <Copy size={12} />}
                {emailCopied ? 'LINKEDIN URL COPIED' : 'COPY LINKEDIN URL INSTEAD'}
              </button>
            </div>

            {/* Social cards */}
            <div className="space-y-3">
              {socialCards.map((card) => (
                <motion.a
                  key={card.name}
                  href={card.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 6 }}
                  className="flex items-center justify-between p-4 rounded-xl bg-bg-panel/60 border border-border-subtle hover:border-accent-blue/50 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-xl bg-bg-primary border border-border-subtle flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ color: card.color }}
                    >
                      <card.icon size={20} />
                    </div>
                    <div>
                      <p className="font-heading font-semibold text-text-primary">{card.name}</p>
                      <p className="font-mono text-xs text-text-secondary">{card.handle}</p>
                      <p className="text-[11px] text-text-secondary/80 mt-0.5 hidden sm:block">{card.desc}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={18} className="text-text-secondary group-hover:text-accent-blue transition-colors" />
                </motion.a>
              ))}
            </div>

            {/* Resume */}
            <div className="rounded-2xl border border-accent-purple/25 bg-accent-purple/5 p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-heading font-semibold text-text-primary">Prefer a quick overview?</p>
                <p className="text-xs text-text-secondary mt-0.5">Download my resume as a PDF</p>
              </div>
              <Button
                href="/resume/Deep_Ghosh_Resume.pdf"
                download="Deep_Ghosh_Resume.pdf"
                variant="secondary"
                className="!px-4 !py-2.5 !text-[10px] shrink-0"
                icon={<Download size={13} />}
              >
                RESUME
              </Button>
            </div>
          </div>

          {/* Right: Functional Contact Form */}
          <div className="min-w-0 lg:col-span-7">
            <TerminalWindow title="compose_message.sh — validated locally" accent="#7EE787">
              <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-5 font-sans">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs text-text-secondary mb-2">
                      <span className="text-accent-purple">const</span> name <span className="text-accent-blue">=</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                      }}
                      placeholder='"Your Name"'
                      className={`w-full px-4 py-3 rounded-xl bg-bg-primary border font-mono text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none transition-colors ${
                        errors.name ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-blue'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 font-mono text-[11px] text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block font-mono text-xs text-text-secondary mb-2">
                      <span className="text-accent-purple">const</span> email =
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                      }}
                      placeholder='"you@domain.com"'
                      className={`w-full px-4 py-3 rounded-xl bg-bg-primary border font-mono text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none transition-colors ${
                        errors.email ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-blue'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 font-mono text-[11px] text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block font-mono text-xs text-text-secondary mb-2">
                    <span className="text-accent-purple">const</span> subject <span className="text-text-secondary">(optional)</span> =
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                    placeholder='"AI Agent collaboration"'
                    className="w-full px-4 py-3 rounded-xl bg-bg-primary border border-border-subtle focus:border-accent-blue font-mono text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block font-mono text-xs text-text-secondary mb-2">
                    <span className="text-accent-purple">const</span> message =
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                    }}
                    placeholder="Tell me about your project, idea, or opportunity..."
                    className={`w-full px-4 py-3 rounded-xl bg-bg-primary border font-mono text-sm text-text-primary placeholder:text-text-secondary/40 focus:outline-none transition-colors resize-y ${
                      errors.message ? 'border-red-500/70' : 'border-border-subtle focus:border-accent-blue'
                    }`}
                  />
                  <div className="mt-1.5 flex items-center justify-between">
                    {errors.message ? (
                      <p className="font-mono text-[11px] text-red-400 flex items-center gap-1">
                        <AlertCircle size={11} /> {errors.message}
                      </p>
                    ) : (
                      <span className="font-mono text-[10px] text-text-secondary">Minimum 20 characters</span>
                    )}
                    <span className="font-mono text-[10px] text-text-secondary">{values.message.length}</span>
                  </div>
                </div>

                {/* Honest info notice */}
                <div className="p-3.5 rounded-xl bg-bg-primary/80 border border-border-subtle font-mono text-[11px] text-text-secondary leading-relaxed">
                  <span className="text-accent-blue">NOTE:</span> No email backend is connected to this site. Submitting
                  validates your message and <strong className="text-text-primary">copies a formatted draft</strong> to your
                  clipboard so you can paste it directly on LinkedIn.
                </div>

                {status === 'copied' && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status"
                    className="p-4 rounded-xl bg-accent-green/10 border border-accent-green/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5 text-xs font-mono text-accent-green">
                      <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
                      <span>Message validated &amp; copied to clipboard! Paste it into LinkedIn to reach Deep.</span>
                    </div>
                    <a
                      href={socialLinks.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-accent-green text-bg-primary font-mono text-[11px] font-bold shrink-0 hover:opacity-90"
                    >
                      OPEN LINKEDIN <ArrowUpRight size={12} />
                    </a>
                  </motion.div>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="flex-1 min-w-[200px] py-3.5 px-6 rounded-xl bg-accent-blue text-bg-primary font-mono text-xs font-bold tracking-wider hover:bg-[#82AEFF] transition-colors flex items-center justify-center gap-2"
                  >
                    <Send size={14} /> VALIDATE &amp; PREPARE MESSAGE
                  </button>
                </div>
              </form>
            </TerminalWindow>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto mt-24 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-text-secondary">
        <div>
          <span className="text-text-primary font-bold">DG.</span> — Designed &amp; engineered by {personalInfo.name}
        </div>
        <div className="flex items-center gap-4">
          <span>{personalInfo.shortLocation}</span>
          <span className="text-border-subtle">|</span>
          <span className="text-accent-blue">&quot;{personalInfo.manifesto}&quot;</span>
        </div>
      </footer>
    </section>
  );
}
