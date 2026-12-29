'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Cpu, Database, Share2, GitBranch, Code, ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import { workspaceNodes } from '@/data/workspace';
import { useReducedMotion, useIsMobile } from '@/hooks/useMediaQuery';

const InteractiveWorkspace3D = dynamic(
  () => import('@/components/three/InteractiveWorkspace3D'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[380px] sm:h-[440px] rounded-t-2xl bg-bg-primary flex items-center justify-center font-mono text-xs text-text-secondary">
        Loading interactive architecture...
      </div>
    ),
  }
);

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  editor: Code,
  ai: Cpu,
  database: Database,
  api: Share2,
  git: GitBranch,
};

export default function Workspace() {
  const [selectedId, setSelectedId] = useState(workspaceNodes[0].id);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const selected = workspaceNodes.find((n) => n.id === selectedId) || workspaceNodes[0];

  return (
    <section
      id="workspace"
      className="relative py-28 px-5 sm:px-8 border-y border-border-subtle/60 bg-bg-secondary/30"
    >
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          command="docker-compose up ~/workflow"
          title="INSIDE MY WORKSPACE"
          description="Tools are easy to list. How you connect them is what matters. Explore how I think through code, AI pipelines, data, APIs, and version control."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Interactive 3D Workspace */}
          <div className="min-w-0 lg:col-span-7 flex flex-col rounded-2xl border border-border-subtle bg-bg-panel/40 overflow-hidden">
            <div className="px-5 py-3.5 bg-bg-panel border-b border-border-subtle flex items-center justify-between font-mono text-xs">
              <div className="flex items-center gap-2 text-text-secondary">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                <span className="ml-2">architecture.graph</span>
              </div>
              <span className="text-[10px] text-accent-blue hidden sm:inline">INTERACTIVE SYSTEM MAP</span>
            </div>

            {!isMobile ? (
              <InteractiveWorkspace3D
                selectedId={selectedId}
                onSelect={setSelectedId}
                reducedMotion={reducedMotion}
              />
            ) : (
              /* Clean architecture flow diagram on mobile */
              <div className="p-6 bg-bg-primary flex flex-col items-center justify-center gap-3 min-h-[260px]">
                <div className="flex flex-wrap justify-center gap-2">
                  {workspaceNodes.map((n) => {
                    const isActive = n.id === selectedId;
                    return (
                      <button
                        key={n.id}
                        onClick={() => setSelectedId(n.id)}
                        className="px-3 py-2 rounded-lg border text-xs font-mono transition-all"
                        style={{
                          borderColor: isActive ? n.color : '#252A36',
                          backgroundColor: isActive ? `${n.color}1A` : '#151821',
                          color: isActive ? n.color : '#9299A8',
                        }}
                      >
                        {n.label}
                      </button>
                    );
                  })}
                </div>
                <p className="font-mono text-[10px] text-text-secondary text-center mt-2">
                  Tap a module above to inspect how I build
                </p>
              </div>
            )}

            {/* Node selector buttons (keyboard & pointer friendly) */}
            <div className="p-4 bg-bg-panel/80 border-t border-border-subtle grid grid-cols-2 sm:grid-cols-5 gap-2 mt-auto">
              {workspaceNodes.map((node) => {
                const Icon = iconMap[node.id] || Terminal;
                const isActive = node.id === selectedId;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    className={`flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-xl border text-center transition-all ${
                      isActive
                        ? 'bg-bg-primary border-accent-blue/50'
                        : 'bg-bg-primary/40 border-border-subtle/60 hover:border-border-subtle'
                    }`}
                    style={isActive ? { borderColor: `${node.color}70` } : undefined}
                  >
                    <span style={{ color: isActive ? node.color : '#9299A8' }}>
                      <Icon size={17} />
                    </span>
                    <span className={`font-mono text-[10px] ${isActive ? 'text-text-primary' : 'text-text-secondary'}`}>
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Detail inspector panel */}
          <div className="min-w-0 lg:col-span-5 flex flex-col rounded-2xl border border-border-subtle bg-bg-primary/80 overflow-hidden">
            <div className="px-5 py-3.5 bg-bg-panel border-b border-border-subtle flex items-center justify-between font-mono text-xs">
              <span className="text-accent-green">$ {selected.terminalCmd}</span>
              <span className="text-text-secondary text-[10px]">INSPECTOR</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="p-6 space-y-5 flex-1 flex flex-col"
              >
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: selected.color }} />
                    <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: selected.color }}>
                      {selected.label}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-text-primary">{selected.summary}</h3>
                </div>

                <p className="text-sm text-text-secondary leading-relaxed">{selected.approach}</p>

                {/* Tools */}
                <div className="flex flex-wrap gap-2">
                  {selected.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-2.5 py-1 rounded bg-bg-panel border border-border-subtle font-mono text-[11px] text-text-primary/90"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Code snippet */}
                <div className="rounded-xl bg-[#0B0D14] border border-border-subtle p-4 font-mono text-xs overflow-x-auto">
                  <pre className="text-text-primary/90 leading-relaxed">
                    {selected.snippet}
                  </pre>
                </div>

                {/* Related project */}
                <div className="mt-auto pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-mono">
                  <span className="text-text-secondary">Applied in:</span>
                  <span className="flex items-center gap-1.5" style={{ color: selected.color }}>
                    {selected.relatedProject} <ArrowRight size={12} />
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
