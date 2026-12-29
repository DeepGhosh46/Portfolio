'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowRight, Maximize2 } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import type { Project } from '@/data/projects';
import ProjectVisual from './ProjectVisual';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  large?: boolean;
}

const statusStyles: Record<string, string> = {
  Completed: 'bg-accent-green/10 text-accent-green border-accent-green/30',
  Prototype: 'bg-accent-blue/10 text-accent-blue border-accent-blue/30',
  'In Development': 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30',
  Planned: 'bg-accent-purple/10 text-accent-purple border-accent-purple/30',
};

export default function ProjectCard({ project, onOpen, large = false }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'group relative rounded-2xl border border-border-subtle bg-bg-secondary/70 overflow-hidden hover:border-accent-blue/40 transition-colors duration-500',
        large && 'lg:col-span-7'
      )}
    >
      {/* Subtle glow accent */}
      <div
        className="absolute -top-32 -right-32 w-64 h-64 rounded-full blur-[100px] opacity-0 group-hover:opacity-15 transition-opacity duration-700 pointer-events-none"
        style={{ backgroundColor: project.accent }}
      />

      <div className="p-6 sm:p-8 flex flex-col h-full">
        {/* Top metadata row */}
        <div className="flex items-center justify-between mb-5 font-mono text-xs">
          <div className="flex items-center gap-3">
            <span className="text-text-secondary">/{project.index}</span>
            <span
              className={cn(
                'px-2.5 py-1 rounded-full text-[10px] border uppercase tracking-wider',
                statusStyles[project.status] || ''
              )}
            >
              {project.status}
            </span>
          </div>
          <span className="text-text-secondary hidden sm:inline">FEATURED_PROJECT</span>
        </div>

        {/* Visual preview */}
        <button
          onClick={() => onOpen(project)}
          aria-label={`Open details for ${project.title}`}
          className={cn(
            'relative w-full mb-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-xl',
            large ? 'h-[280px] sm:h-[340px]' : 'h-[250px] sm:h-[300px]'
          )}
        >
          <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.025] group-hover:-rotate-1">
            <ProjectVisual project={project} />
          </div>
          <div className="absolute inset-0 rounded-xl bg-bg-primary/0 group-hover:bg-bg-primary/20 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 px-4 py-2 rounded-full bg-bg-primary/90 border border-border-subtle text-xs font-mono text-text-primary flex items-center gap-2 shadow-xl">
              <Maximize2 size={12} className="text-accent-blue" /> INSPECT_PROJECT
            </span>
          </div>
        </button>

        {/* Title & description */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary group-hover:text-accent-blue transition-colors">
                {project.title}
              </h3>
              <p className="font-mono text-xs text-accent-blue mt-1">{project.subtitle}</p>
            </div>
          </div>

          <p className="mt-4 text-sm sm:text-base text-text-secondary leading-relaxed">
            {project.overview}
          </p>

          {/* Tech stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technology.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded bg-bg-panel border border-border-subtle text-[11px] font-mono text-text-primary/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="mt-7 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpen(project)}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-text-primary hover:text-accent-blue transition-colors"
            >
              CASE STUDY <ArrowRight size={14} />
            </button>
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-mono text-accent-green hover:underline"
              >
                LIVE DEMO <ArrowUpRight size={14} />
              </a>
            )}
          </div>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-bg-panel border border-border-subtle hover:border-accent-blue text-xs font-mono text-text-primary hover:text-accent-blue transition-all"
            >
              <Github size={14} /> SOURCE CODE
            </a>
          ) : (
            <span className="text-[11px] font-mono text-text-secondary/70 italic">
              Source: Local repository
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
