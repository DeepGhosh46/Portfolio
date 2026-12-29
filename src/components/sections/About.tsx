'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Cpu, Sparkles, Terminal } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import TerminalWindow from '@/components/ui/TerminalWindow';
import { personalInfo } from '@/data/personal';

// Deterministic pseudo-random contribution-style matrix (explicitly labeled as illustrative)
const matrixCells = Array.from({ length: 26 * 7 }, (_, i) => {
  const v = (Math.sin(i * 12.9898) * 43758.5453) % 1;
  const abs = Math.abs(v);
  return abs > 0.72 ? 3 : abs > 0.5 ? 2 : abs > 0.32 ? 1 : 0;
});

export default function About() {
  return (
    <section id="about" className="relative py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        command="cat about_me.md"
        title="A LITTLE ABOUT ME"
        description="Engineer by curiosity. Builder by practice."
      />

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Left column: Profile card + visual details */}
        <div className="min-w-0 lg:col-span-5 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-2xl p-6 relative overflow-hidden group"
          >
            {/* Corner brackets */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-accent-blue/50" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-accent-blue/50" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-accent-blue/50" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-accent-blue/50" />

            {/* Profile Photo Placeholder */}
            <div className="relative w-full aspect-[4/3] rounded-xl bg-bg-primary border border-border-subtle overflow-hidden flex items-center justify-center bg-grid-pattern">
              <div className="absolute inset-0 bg-gradient-to-t from-bg-panel via-transparent to-transparent" />
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-accent-blue/20 to-accent-purple/20 border border-accent-blue/40 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-500">
                  <span className="text-3xl font-heading font-bold text-text-primary">DG</span>
                </div>
                <p className="font-mono text-[10px] text-text-secondary tracking-widest">
                  [ profile_photo.png ]
                </p>
              </div>
              <div className="absolute top-3 left-4 font-mono text-[9px] text-accent-green flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-green" /> USER_ID: DEEP_GHOSH
              </div>
            </div>

            {/* Identity details */}
            <div className="mt-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-text-primary">
                    {personalInfo.name}
                  </h3>
                  <p className="text-sm font-mono text-accent-blue mt-0.5">{personalInfo.role}</p>
                </div>
              </div>

              <div className="space-y-2.5 text-xs font-mono">
                <div className="flex items-center gap-2.5 text-text-secondary">
                  <MapPin size={14} className="text-accent-purple shrink-0" />
                  <span>{personalInfo.location}</span>
                </div>
                <div className="flex items-center gap-2.5 text-text-secondary">
                  <Cpu size={14} className="text-accent-cyan shrink-0" />
                  <span>CSE (AI &amp; ML) — The Neotia University</span>
                </div>
              </div>

              <div className="pt-3 border-t border-border-subtle">
                <p className="font-mono text-[10px] text-text-secondary uppercase tracking-wider mb-2.5">
                  Current Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Agentic AI', 'LLMs', 'RAG', 'Full Stack', 'DSA'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-bg-primary border border-border-subtle text-xs font-mono text-text-primary/85 hover:border-accent-blue/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* GitHub-inspired activity visual (labeled illustrative) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-panel rounded-2xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[11px] text-text-primary flex items-center gap-2">
                <Terminal size={12} className="text-accent-green" /> consistency.log
              </span>
              <span className="font-mono text-[9px] text-text-secondary">SAMPLE VISUAL</span>
            </div>
            <div className="grid grid-cols-26 gap-[3px] overflow-hidden" style={{ gridTemplateColumns: 'repeat(26, minmax(0, 1fr))' }}>
              {matrixCells.map((level, idx) => (
                <div
                  key={idx}
                  className="aspect-square rounded-[2px]"
                  style={{
                    backgroundColor:
                      level === 0
                        ? '#151821'
                        : level === 1
                        ? 'rgba(108,158,255,0.25)'
                        : level === 2
                        ? 'rgba(108,158,255,0.55)'
                        : '#6C9EFF',
                  }}
                />
              ))}
            </div>
            <p className="mt-2 text-[10px] font-mono text-text-secondary">
              Small daily commits compound into systems. (Illustrative pattern)
            </p>
          </motion.div>
        </div>

        {/* Right column: Narrative + Identity Code Card */}
        <div className="min-w-0 lg:col-span-7 space-y-8">
          <div className="space-y-5 text-base sm:text-lg leading-relaxed">
            {personalInfo.aboutParagraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className={idx === 0 ? 'text-text-primary text-lg sm:text-xl font-medium' : 'text-text-secondary'}
              >
                {para}
              </motion.p>
            ))}
          </div>

          {/* Professional interests chips */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {personalInfo.professionalInterests.map((interest) => (
              <span
                key={interest}
                className="px-3 py-1.5 rounded-full bg-accent-blue/5 border border-accent-blue/15 text-xs font-mono text-accent-blue/90"
              >
                #{interest.replace(/\s+/g, '_')}
              </span>
            ))}
          </motion.div>

          {/* Code Identity Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Floating code snippet accent */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -top-5 -right-3 z-20 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-panel border border-accent-purple/40 shadow-lg font-mono text-[10px] text-accent-purple"
            >
              <Sparkles size={11} /> agent.learn()
            </motion.div>

            <TerminalWindow title="deep.config.ts — identity card" accent="#6C9EFF">
              <div className="p-5 sm:p-7 space-y-1.5 text-xs sm:text-sm leading-7">
                <div className="token-comment">{'// Who I am, expressed in code'}</div>
                <div>
                  <span className="token-keyword">const</span>{' '}
                  <span className="token-function">deep</span>{' '}
                  <span className="token-punctuation">=</span>{' '}
                  <span className="token-punctuation">{'{'}</span>
                </div>
                <div className="pl-6">
                  <span className="token-property">role</span>
                  <span className="token-punctuation">: </span>
                  <span className="token-string">&quot;AI Engineer&quot;</span>
                  <span className="token-punctuation">,</span>
                </div>
                <div className="pl-6">
                  <span className="token-property">focus</span>
                  <span className="token-punctuation">: [</span>
                  <span className="token-string">&quot;AI&quot;</span>,{' '}
                  <span className="token-string">&quot;LLMs&quot;</span>,{' '}
                  <span className="token-string">&quot;Agentic AI&quot;</span>,{' '}
                  <span className="token-string">&quot;Full Stack&quot;</span>
                  <span className="token-punctuation">],</span>
                </div>
                <div className="pl-6">
                  <span className="token-property">location</span>
                  <span className="token-punctuation">: </span>
                  <span className="token-string">&quot;Kolkata, India&quot;</span>
                  <span className="token-punctuation">,</span>
                </div>
                <div className="pl-6">
                  <span className="token-property">mindset</span>
                  <span className="token-punctuation">: </span>
                  <span className="token-string">&quot;Always Building&quot;</span>
                </div>
                <div>
                  <span className="token-punctuation">{'};'}</span>
                </div>
                <div className="pt-3 text-[11px] text-text-secondary flex items-center gap-2">
                  <span className="text-accent-green">✓</span> Compiled with curiosity, zero exaggeration.
                  <span className="terminal-cursor" />
                </div>
              </div>
            </TerminalWindow>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
