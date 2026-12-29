'use client';

import React from 'react';
import {
  FileText,
  Upload,
  Sparkles,
  Search,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Layers,
  Calendar,
  MessageSquare,
  ArrowRight,
  Clock,
  Cpu,
} from 'lucide-react';
import type { Project } from '@/data/projects';

interface ProjectVisualProps {
  project: Project;
}

export default function ProjectVisual({ project }: ProjectVisualProps) {
  return (
    <div className="relative w-full h-full rounded-xl border border-border-subtle bg-[#0C0E14] overflow-hidden shadow-2xl group">
      {/* Browser chrome */}
      <div className="h-9 bg-[#12151D] border-b border-border-subtle flex items-center justify-between px-3">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
        </div>
        <div className="flex items-center gap-1.5 bg-[#08090D] rounded px-4 py-1 text-[10px] font-mono text-text-secondary border border-border-subtle/60 w-1/2 max-w-[240px] justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-green" />
          {project.slug}.local/{project.visualType === 'resume' ? 'dashboard' : 'workspace'}
        </div>
        <div className="text-[9px] font-mono text-text-secondary hidden sm:block">PREVIEW</div>
      </div>

      {/* Content area */}
      <div className="h-[calc(100%-2.25rem)] p-4 sm:p-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
        {project.visualType === 'resume' && <ResumeMockup />}
        {project.visualType === 'research' && <ResearchMockup />}
        {project.visualType === 'tutor' && <TutorMockup />}
        {project.visualType === 'schedule' && <ScheduleMockup />}
      </div>
    </div>
  );
}

function ResumeMockup() {
  return (
    <div className="relative z-10 flex gap-4 h-full text-left font-sans">
      {/* Sidebar */}
      <div className="hidden sm:flex flex-col w-36 shrink-0 bg-[#11131B]/90 border border-border-subtle rounded-lg p-2.5 gap-1.5">
        <div className="flex items-center gap-1.5 px-2 py-1.5 mb-1">
          <div className="w-4 h-4 rounded bg-accent-blue flex items-center justify-center text-[8px] font-bold text-bg-primary">H</div>
          <span className="text-[10px] font-bold font-heading text-text-primary">HireCraft</span>
        </div>
        {[
          { label: 'Upload', icon: Upload, active: false },
          { label: 'Analysis', icon: FileText, active: true },
          { label: 'Skill Gaps', icon: Layers, active: false },
          { label: 'Interview Prep', icon: MessageSquare, active: false },
        ].map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-2 px-2 py-1.5 rounded text-[9px] font-mono ${
              item.active ? 'bg-accent-blue/15 text-accent-blue' : 'text-text-secondary'
            }`}
          >
            <item.icon size={10} />
            {item.label}
          </div>
        ))}
        <div className="mt-auto p-2 rounded bg-accent-blue/5 border border-accent-blue/20">
          <div className="flex items-center gap-1 text-[8px] font-mono text-accent-blue">
            <Cpu size={9} /> LLM ENGINE
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 flex flex-col gap-3 min-w-0">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[9px] font-mono text-text-secondary">RESUME_INTELLIGENCE</p>
            <h4 className="text-xs sm:text-sm font-heading font-bold text-text-primary">Candidate Evaluation</h4>
          </div>
          <span className="px-2 py-1 rounded bg-accent-green/10 text-accent-green text-[9px] font-mono border border-accent-green/20">
            ANALYZED
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="col-span-1 rounded-lg bg-[#131620] border border-border-subtle p-2.5 flex flex-col items-center justify-center">
            <div className="relative w-14 h-14 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#252A36" strokeWidth="3" />
                <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#6C9EFF" strokeWidth="3" strokeDasharray="82, 100" className="transition-all duration-1000 group-hover:stroke-dasharray-[92,100]" />
              </svg>
              <span className="absolute text-xs font-heading font-bold text-text-primary">82%</span>
            </div>
            <span className="text-[8px] font-mono text-text-secondary mt-1">Match Score</span>
          </div>

          <div className="col-span-2 rounded-lg bg-[#131620] border border-border-subtle p-2.5 space-y-2">
            <div>
              <p className="text-[8px] font-mono text-accent-green mb-1">EXTRACTED SKILLS</p>
              <div className="flex flex-wrap gap-1">
                {['Python', 'Flask', 'SQLAlchemy', 'LLMs'].map((s) => (
                  <span key={s} className="px-1.5 py-0.5 rounded bg-accent-green/10 text-accent-green text-[8px] font-mono">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[8px] font-mono text-[#F59E0B] mb-1">MISSING / SUGGESTED</p>
              <div className="flex flex-wrap gap-1">
                {['Docker', 'System Design'].map((s) => (
                  <span key={s} className="px-1.5 py-0.5 rounded bg-[#F59E0B]/10 text-[#F59E0B] text-[8px] font-mono">
                    + {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-lg bg-[#131620] border border-border-subtle p-2.5 space-y-1.5 flex-1">
          <div className="flex items-center gap-1.5 text-[9px] font-mono text-accent-purple">
            <Sparkles size={10} /> AI RECOMMENDATIONS
          </div>
          <div className="flex items-start gap-1.5 text-[9px] text-text-secondary">
            <CheckCircle2 size={10} className="text-accent-green shrink-0 mt-0.5" />
            <span>Quantify backend impact with metrics in project bullets.</span>
          </div>
          <div className="flex items-start gap-1.5 text-[9px] text-text-secondary">
            <AlertCircle size={10} className="text-[#F59E0B] shrink-0 mt-0.5" />
            <span>Add containerization (Docker) to strengthen deployment section.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResearchMockup() {
  return (
    <div className="relative z-10 flex gap-3 h-full text-left font-mono">
      <div className="hidden md:flex flex-col w-36 shrink-0 bg-[#11131B]/90 border border-border-subtle rounded-lg p-2.5">
        <p className="text-[8px] text-text-secondary mb-2 flex items-center gap-1">
          <BookOpen size={10} /> SOURCES (4)
        </p>
        <div className="space-y-1.5">
          {['attention_is_all.pdf', 'rag_survey_2024.pdf', 'agentic_arch.md', 'notes_llm.txt'].map((doc, i) => (
            <div
              key={doc}
              className={`px-2 py-1.5 rounded text-[8px] truncate border ${
                i === 0 ? 'bg-accent-purple/10 text-accent-purple border-accent-purple/30' : 'text-text-secondary border-transparent bg-[#151821]'
              }`}
            >
              {doc}
            </div>
          ))}
        </div>
        <div className="mt-auto text-[8px] text-accent-purple flex items-center gap-1">
          <Layers size={9} /> ChromaDB • Indexed
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-2 min-w-0">
        <div className="flex items-center justify-between text-[8px]">
          <span className="text-accent-purple font-bold">ResearchMind // RAG PIPELINE</span>
          <div className="flex gap-1 text-text-secondary">
            <span>Retrieve</span>
            <ArrowRight size={8} />
            <span className="text-accent-purple">Generate</span>
          </div>
        </div>

        <div className="self-end max-w-[85%] rounded-lg rounded-br-none bg-accent-purple/15 border border-accent-purple/30 px-2.5 py-1.5 text-[9px] text-text-primary font-sans">
          Compare multi-agent vs single-agent retrieval trade-offs across my documents.
        </div>

        <div className="rounded-lg rounded-bl-none bg-[#131620] border border-border-subtle p-2.5 space-y-2 flex-1 font-sans">
          <div className="flex items-center gap-1.5 text-[8px] font-mono text-accent-purple">
            <Search size={9} /> Retrieved 6 chunks • similarity 0.89
          </div>
          <p className="text-[9px] text-text-secondary leading-relaxed">
            Multi-agent systems decompose complex queries into parallel sub-tasks
            <sup className="text-accent-purple font-mono ml-0.5">[1]</sup>, whereas single-agent pipelines maintain lower latency
            <sup className="text-accent-purple font-mono ml-0.5">[2]</sup>. Cross-document synthesis improves recall when...
          </p>
          <div className="flex gap-1.5 pt-1">
            <span className="px-1.5 py-0.5 rounded bg-[#08090D] border border-border-subtle text-[8px] font-mono text-accent-purple">[1] attention.pdf p.4</span>
            <span className="px-1.5 py-0.5 rounded bg-[#08090D] border border-border-subtle text-[8px] font-mono text-accent-purple hidden sm:inline">[2] survey.pdf p.11</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TutorMockup() {
  const modules = [
    { title: 'Python Foundations', status: 'done', pct: 100 },
    { title: 'Machine Learning Core', status: 'active', pct: 65 },
    { title: 'Deep Learning & ANN', status: 'next', pct: 0 },
    { title: 'LLMs & Agentic AI', status: 'locked', pct: 0 },
  ];
  return (
    <div className="relative z-10 flex flex-col h-full text-left gap-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[9px] font-mono text-accent-cyan">AI LEARNING TUTOR // ROADMAP</p>
          <h4 className="text-xs sm:text-sm font-heading font-bold text-text-primary">AI Engineering Track</h4>
        </div>
        <span className="px-2 py-0.5 rounded text-[8px] font-mono bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">CONCEPT UI</span>
      </div>
      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {modules.map((m, idx) => (
          <div
            key={m.title}
            className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${
              m.status === 'active'
                ? 'bg-accent-cyan/10 border-accent-cyan/40'
                : 'bg-[#131620]/80 border-border-subtle'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-mono shrink-0 ${
                m.status === 'done'
                  ? 'bg-accent-green/20 text-accent-green'
                  : m.status === 'active'
                  ? 'bg-accent-cyan text-bg-primary font-bold'
                  : 'bg-bg-panel text-text-secondary'
              }`}
            >
              {m.status === 'done' ? '✓' : idx + 1}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between text-[10px]">
                <span className={m.status === 'locked' ? 'text-text-secondary' : 'text-text-primary font-medium'}>{m.title}</span>
                {m.pct > 0 && <span className="font-mono text-[9px] text-accent-cyan">{m.pct}%</span>}
              </div>
              <div className="mt-1 h-1 bg-[#08090D] rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent-cyan rounded-full transition-all duration-1000"
                  style={{ width: `${m.pct}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScheduleMockup() {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const slots = [
    [
      { label: 'CS301 • Lab', color: '#7EE787' },
      { label: 'CS302 • A1', color: '#6C9EFF' },
      null,
      { label: 'AI401 • Lab', color: '#A78BFA' },
      { label: 'CS305 • B2', color: '#67E8F9' },
    ],
    [
      { label: 'CS302 • A1', color: '#6C9EFF' },
      null,
      { label: 'CS304 • Lab', color: '#A78BFA' },
      { label: 'CS305 • B2', color: '#67E8F9' },
      null,
    ],
    [
      null,
      { label: 'AI401 • Lab', color: '#A78BFA' },
      { label: 'CS301 • Lab', color: '#7EE787' },
      { label: 'CS302 • A1', color: '#6C9EFF' },
      { label: 'Seminar', color: '#9299A8' },
    ],
    [
      { label: 'CS304 • A1', color: '#6C9EFF' },
      { label: 'CS301 • Lab', color: '#7EE787' },
      null,
      { label: 'CS305 • B2', color: '#67E8F9' },
      { label: 'AI401', color: '#A78BFA' },
    ],
  ];
  return (
    <div className="relative z-10 flex flex-col h-full text-left gap-2.5 font-mono">
      <div className="flex items-center justify-between">
        <span className="text-[9px] text-accent-green flex items-center gap-1">
          <Calendar size={10} /> TIMETABLE OPTIMIZER
        </span>
        <span className="text-[8px] text-accent-green bg-accent-green/10 px-1.5 py-0.5 rounded border border-accent-green/20">
          0 CONFLICTS
        </span>
      </div>
      <div className="grid grid-cols-5 gap-1.5 text-center text-[8px] text-text-secondary mb-1">
        {days.map((d) => (
          <div key={d}>{d}</div>
        ))}
      </div>
      <div className="space-y-1.5 flex-1 overflow-hidden">
        {slots.map((row, r) => (
          <div key={r} className="grid grid-cols-5 gap-1.5">
            {row.map((cell, c) => (
              <div
                key={c}
                className={`h-11 rounded border p-1 flex flex-col justify-center ${
                  cell ? 'bg-[#131620]' : 'bg-[#0A0C11]/50 border-dashed border-border-subtle/40'
                }`}
                style={cell ? { borderColor: `${cell.color}40` } : undefined}
              >
                {cell ? (
                  <>
                    <div className="w-1.5 h-1.5 rounded-full mb-0.5" style={{ backgroundColor: cell.color }} />
                    <span className="text-[7px] text-text-primary leading-tight truncate">{cell.label}</span>
                  </>
                ) : (
                  <span className="text-[7px] text-text-secondary/40 text-center">free</span>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 text-[8px] text-text-secondary">
        <Clock size={9} className="text-accent-green" />
        Constraint solver: Faculty + Rooms + Labs allocated
      </div>
    </div>
  );
}
