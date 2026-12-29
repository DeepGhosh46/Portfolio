'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Terminal, FileCode, Sliders, CheckSquare, Square } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { notebookEntries } from '@/data/workspace';

const fileIcons = [FileCode, Terminal, FileText, Sliders];

export default function BeyondCode() {
  const [activeId, setActiveId] = useState(notebookEntries[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const activeEntry = notebookEntries.find((e) => e.id === activeId) || notebookEntries[0];

  const toggleCheck = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="beyond" className="relative py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        command="vim ~/notebook/curiosity.md"
        title="CURIOSITY NEVER COMPILES TO ZERO"
        align="center"
        description="An open notebook of what I'm learning next, technologies I'm testing, and problems I want to solve."
      />

      <div className="max-w-5xl mx-auto rounded-2xl border border-border-subtle bg-bg-panel/40 overflow-hidden shadow-2xl">
        {/* Notebook file tabs */}
        <div className="flex overflow-x-auto bg-bg-secondary border-b border-border-subtle no-scrollbar">
          {notebookEntries.map((entry, idx) => {
            const Icon = fileIcons[idx];
            const isActive = entry.id === activeId;
            return (
              <button
                key={entry.id}
                onClick={() => setActiveId(entry.id)}
                className={`shrink-0 flex items-center gap-2 px-4 sm:px-5 py-3.5 font-mono text-xs border-r border-border-subtle transition-all ${
                  isActive
                    ? 'bg-bg-panel text-text-primary border-t-2 border-t-accent-blue'
                    : 'bg-transparent text-text-secondary hover:text-text-primary hover:bg-bg-panel/40'
                }`}
              >
                <Icon size={14} className={isActive ? 'text-accent-blue' : ''} />
                <span>{entry.label}</span>
              </button>
            );
          })}
        </div>

        {/* Notebook page */}
        <div className="relative min-h-[360px] p-6 sm:p-10 bg-grid-pattern/30">
          <div className="absolute top-0 bottom-0 left-6 sm:left-10 w-px bg-accent-purple/20" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeEntry.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.25 }}
              className="pl-4 sm:pl-8 relative z-10"
            >
              {/* Date / status stamp */}
              <div className="flex flex-wrap items-center gap-3 mb-4 font-mono text-[11px]">
                <span className="px-2 py-0.5 rounded bg-accent-blue/10 text-accent-blue border border-accent-blue/20">
                  {activeEntry.date}
                </span>
                <span className="text-text-secondary">notebook_entry::{activeEntry.id}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary mb-4">
                {activeEntry.title}
              </h3>

              <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-3xl mb-6">
                {activeEntry.content}
              </p>

              {/* Interactive checklist */}
              <div className="space-y-2.5 max-w-2xl">
                {activeEntry.bullets.map((bullet, i) => {
                  const key = `${activeEntry.id}-${i}`;
                  const isChecked = !!checkedItems[key];
                  return (
                    <button
                      key={key}
                      onClick={() => toggleCheck(key)}
                      className={`w-full text-left flex items-center gap-3 p-3 rounded-lg border transition-all ${
                        isChecked
                          ? 'bg-accent-blue/5 border-accent-blue/30'
                          : 'bg-bg-primary/60 border-border-subtle hover:border-border-subtle'
                      }`}
                    >
                      <span className={isChecked ? 'text-accent-blue' : 'text-text-secondary'}>
                        {isChecked ? <CheckSquare size={16} /> : <Square size={16} />}
                      </span>
                      <span
                        className={`text-sm font-mono transition-all ${
                          isChecked ? 'text-accent-blue line-through opacity-80' : 'text-text-primary/90'
                        }`}
                      >
                        {bullet}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Tags */}
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] text-text-secondary mr-1">tags:</span>
                {activeEntry.tags.map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded bg-bg-primary border border-border-subtle font-mono text-[11px] text-accent-purple">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Notebook footer */}
        <div className="px-6 py-3 bg-bg-secondary border-t border-border-subtle flex items-center justify-between font-mono text-[10px] text-text-secondary">
          <span>status: CURIOUS</span>
          <span>click items to bookmark ideas</span>
        </div>
      </div>
    </section>
  );
}
