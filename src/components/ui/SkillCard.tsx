'use client';

import React from 'react';
import { motion } from 'framer-motion';
import type { SkillItem } from '@/data/skills';

interface SkillCardProps {
  skill: SkillItem;
  accent: string;
  index: number;
}

export default function SkillCard({ skill, accent, index }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
      whileHover={{ y: -4 }}
      className="group relative rounded-xl border border-border-subtle bg-bg-panel/70 p-4 hover:bg-bg-panel transition-all overflow-hidden"
      style={{ ['--accent' as string]: accent }}
    >
      {/* Hover top border glow */}
      <div
        className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500"
        style={{ backgroundColor: accent }}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-lg border flex items-center justify-center font-mono text-xs font-bold transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
            style={{
              borderColor: `${accent}33`,
              backgroundColor: `${accent}0D`,
              color: accent,
            }}
          >
            {skill.short}
          </div>
          <div>
            <h4 className="font-heading font-semibold text-base text-text-primary">
              {skill.name}
            </h4>
            <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
              {skill.category}
            </p>
          </div>
        </div>
        <span
          className="font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ color: accent }}
        >
          {'</>'}
        </span>
      </div>

      <p className="mt-3 text-xs text-text-secondary leading-relaxed">
        {skill.description}
      </p>

      {/* Reveal context on hover */}
      <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-300">
        <div className="overflow-hidden">
          <div className="pt-3 mt-3 border-t border-border-subtle/80 text-[11px] font-mono flex gap-2 items-start">
            <span style={{ color: accent }} className="shrink-0">&gt;</span>
            <span className="text-text-primary/90">{skill.context}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
