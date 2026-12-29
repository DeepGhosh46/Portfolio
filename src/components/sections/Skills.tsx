'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Brain, Layers, Database, Wrench, FolderOpen, ChevronRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import SkillCard from '@/components/ui/SkillCard';
import TerminalWindow from '@/components/ui/TerminalWindow';
import { skillCategories } from '@/data/skills';

const categoryIcons = [Code2, Brain, Layers, Database, Wrench];

// Positions for the radial ecosystem SVG (viewBox 0 0 600 360)
const nodePositions = [
  { x: 130, y: 85 },
  { x: 300, y: 48 },
  { x: 470, y: 85 },
  { x: 165, y: 275 },
  { x: 435, y: 275 },
];

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[1].id);
  const activeIndex = skillCategories.findIndex((c) => c.id === activeId);
  const activeCategory = skillCategories[activeIndex];

  return (
    <section id="skills" className="relative py-28 px-5 sm:px-8 border-y border-border-subtle/60 bg-bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          command="ls -la ~/toolkit"
          title="TECH STACK & EXPERTISE"
          description="An interconnected ecosystem of languages, AI techniques, frameworks, and tools — organized by how I build, not arbitrary scores."
        />

        {/* Interactive Ecosystem Map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 rounded-2xl border border-border-subtle bg-bg-primary/70 relative overflow-hidden bg-dots"
        >
          <div className="absolute top-4 left-5 font-mono text-[11px] text-text-secondary flex items-center gap-2 z-10">
            <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
            ECOSYSTEM_GRAPH — click a node to inspect
          </div>

          <div className="w-full overflow-x-auto pt-10 pb-2">
            <svg
              viewBox="0 0 600 350"
              className="w-full min-w-[520px] max-w-4xl mx-auto h-auto"
              role="group"
              aria-label="Skill categories network graph"
            >
              {/* Connecting lines */}
              {nodePositions.map((pos, i) => {
                const isSelected = i === activeIndex;
                return (
                  <g key={`line-${i}`}>
                    <line
                      x1={300}
                      y1={165}
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isSelected ? activeCategory.accent : '#252A36'}
                      strokeWidth={isSelected ? 2 : 1.5}
                      strokeDasharray={isSelected ? 'none' : '4 5'}
                      className="transition-all duration-300"
                    />
                    {/* Outer links */}
                    <line
                      x1={pos.x}
                      y1={pos.y}
                      x2={nodePositions[(i + 1) % nodePositions.length].x}
                      y2={nodePositions[(i + 1) % nodePositions.length].y}
                      stroke="#1C202B"
                      strokeWidth="1"
                    />
                  </g>
                );
              })}

              {/* Center core */}
              <g>
                <circle cx={300} cy={165} r={44} fill="#151821" stroke="#6C9EFF" strokeWidth="1.5" />
                <circle cx={300} cy={165} r={52} fill="none" stroke="#6C9EFF" strokeOpacity="0.2" strokeDasharray="3 4" />
                <text x={300} y={161} textAnchor="middle" fill="#F2F4F8" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="bold">
                  DEEP
                </text>
                <text x={300} y={178} textAnchor="middle" fill="#6C9EFF" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  .CORE
                </text>
              </g>

              {/* Category nodes */}
              {skillCategories.map((cat, i) => {
                const pos = nodePositions[i];
                const isSelected = i === activeIndex;
                return (
                  <g
                    key={cat.id}
                    onClick={() => setActiveId(cat.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Show ${cat.label} skills`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(cat.id);
                      }
                    }}
                  >
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 36 : 30}
                      fill="#151821"
                      stroke={isSelected ? cat.accent : '#343B4E'}
                      strokeWidth={isSelected ? 2 : 1.2}
                      className="transition-all duration-300"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? cat.accent : '#F2F4F8'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="bold"
                    >
                      {cat.id === 'languages' ? 'CODE' : cat.id === 'ai-ml' ? 'AI/ML' : cat.id === 'frameworks' ? 'FRAME' : cat.id === 'databases' ? 'DB' : 'TOOLS'}
                    </text>
                    <text
                      x={pos.x}
                      y={pos.y + (isSelected ? 54 : 48)}
                      textAnchor="middle"
                      fill={isSelected ? '#F2F4F8' : '#9299A8'}
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {cat.items.length} items
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </motion.div>

        {/* Explorer layout */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Category sidebar */}
          <div className="min-w-0 lg:col-span-4 space-y-2">
            <div className="px-3 py-2 mb-3 flex items-center gap-2 text-xs font-mono text-text-secondary border-b border-border-subtle">
              <FolderOpen size={14} className="text-accent-blue" /> ~/developer/skills/
            </div>
            {skillCategories.map((cat, idx) => {
              const Icon = categoryIcons[idx];
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveId(cat.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-all flex items-center justify-between group ${
                    isActive
                      ? 'bg-bg-panel border-accent-blue/40 shadow-lg'
                      : 'bg-bg-primary/40 border-transparent hover:border-border-subtle hover:bg-bg-panel/50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={18}
                      style={{ color: isActive ? cat.accent : '#9299A8' }}
                    />
                    <div>
                      <p className={`font-heading font-semibold text-sm ${isActive ? 'text-text-primary' : 'text-text-secondary group-hover:text-text-primary'}`}>
                        {cat.label}
                      </p>
                      <p className="font-mono text-[10px] text-text-secondary/80 mt-0.5">
                        {cat.terminalLabel}
                      </p>
                    </div>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`transition-transform ${isActive ? 'translate-x-0' : '-translate-x-1 opacity-0 group-hover:opacity-60'}`}
                    style={{ color: cat.accent }}
                  />
                </button>
              );
            })}
          </div>

          {/* Category content */}
          <div className="min-w-0 lg:col-span-8">
            <TerminalWindow
              title={`${activeCategory.terminalLabel} — ${activeCategory.items.length} modules loaded`}
              accent={activeCategory.accent}
            >
              <div className="p-5 sm:p-6 border-b border-border-subtle bg-bg-panel/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px]" style={{ color: activeCategory.accent }}>
                    $ cat {activeCategory.terminalLabel}
                  </p>
                  <p className="mt-1.5 font-sans text-sm text-text-secondary">
                    {activeCategory.summary}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[10px] px-2.5 py-1 rounded bg-bg-primary border border-border-subtle text-text-secondary self-start sm:self-auto">
                  {activeCategory.items.length} TECHNOLOGIES
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="p-5 sm:p-6 grid sm:grid-cols-2 gap-4"
                >
                  {activeCategory.items.map((skill, i) => (
                    <SkillCard
                      key={skill.name}
                      skill={skill}
                      accent={activeCategory.accent}
                      index={i}
                    />
                  ))}
                </motion.div>
              </AnimatePresence>
            </TerminalWindow>
          </div>
        </div>
      </div>
    </section>
  );
}
