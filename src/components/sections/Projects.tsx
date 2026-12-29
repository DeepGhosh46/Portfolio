'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, CircleAlert, Target, Lightbulb } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import ProjectVisual from '@/components/ui/ProjectVisual';
import Button from '@/components/ui/Button';
import { projects, type Project } from '@/data/projects';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  const closeModal = useCallback(() => setSelected(null), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    if (selected) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selected, closeModal]);

  return (
    <section id="projects" className="relative py-28 px-5 sm:px-8 max-w-7xl mx-auto">
      <SectionHeading
        command="git log --oneline --projects"
        title="SELECTED WORK"
        description="Real ideas turned into software — spanning AI resume intelligence, retrieval-augmented research systems, and smart optimization tools. Unfinished work is marked honestly."
      />

      {/* Asymmetric editorial grid */}
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="min-w-0 lg:col-span-7">
          <ProjectCard project={projects[0]} onOpen={setSelected} large />
        </div>
        <div className="min-w-0 lg:col-span-5 lg:pt-16">
          <ProjectCard project={projects[1]} onOpen={setSelected} />
        </div>
        <div className="min-w-0 lg:col-span-5">
          <ProjectCard project={projects[2]} onOpen={setSelected} />
        </div>
        <div className="min-w-0 lg:col-span-7 lg:pt-10">
          <ProjectCard project={projects[3]} onOpen={setSelected} large />
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-bg-primary/85 backdrop-blur-md"
            onClick={closeModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border-subtle bg-bg-secondary shadow-2xl"
            >
              {/* Modal sticky header */}
              <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-bg-secondary/95 backdrop-blur-xl border-b border-border-subtle">
                <div className="flex items-center gap-3 font-mono text-xs text-text-secondary">
                  <span style={{ color: selected.accent }}>~/projects/{selected.slug}</span>
                  <span className="hidden sm:inline">• {selected.status}</span>
                </div>
                <button
                  onClick={closeModal}
                  aria-label="Close project details"
                  className="p-2 rounded-lg border border-border-subtle hover:border-accent-blue hover:text-accent-blue transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Title & status */}
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono border uppercase"
                      style={{
                        color: selected.accent,
                        borderColor: `${selected.accent}44`,
                        backgroundColor: `${selected.accent}14`,
                      }}
                    >
                      STATUS: {selected.status}
                    </span>
                    {selected.status !== 'Completed' && selected.status !== 'Prototype' && (
                      <span className="font-mono text-[11px] text-text-secondary">
                        Planned capabilities listed below
                      </span>
                    )}
                  </div>
                  <h3 id="project-modal-title" className="text-3xl sm:text-4xl font-heading font-bold text-text-primary">
                    {selected.title}
                  </h3>
                  <p className="font-mono text-sm mt-1" style={{ color: selected.accent }}>
                    {selected.subtitle}
                  </p>
                </div>

                {/* Visual */}
                <div className="h-[260px] sm:h-[340px]">
                  <ProjectVisual project={selected} />
                </div>

                <p className="text-base text-text-primary/90 leading-relaxed">{selected.overview}</p>

                {/* Problem & Solution */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div className="rounded-xl bg-bg-panel/60 border border-border-subtle p-5">
                    <div className="flex items-center gap-2 font-mono text-xs text-accent-purple mb-3">
                      <Target size={14} /> PROBLEM STATEMENT
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{selected.problem}</p>
                  </div>
                  <div className="rounded-xl bg-bg-panel/60 border border-border-subtle p-5">
                    <div className="flex items-center gap-2 font-mono text-xs text-accent-green mb-3">
                      <Lightbulb size={14} /> SOLUTION
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">{selected.solution}</p>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="font-mono text-xs text-text-secondary mb-4 tracking-wider">
                    {selected.status === 'In Development' || selected.status === 'Planned'
                      ? 'PLANNED CAPABILITIES & FEATURES'
                      : 'CORE FEATURES'}
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {selected.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-bg-panel/40 border border-border-subtle/70 text-sm text-text-primary"
                      >
                        <CheckCircle2 size={14} style={{ color: selected.accent }} className="shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech stack */}
                <div>
                  <h4 className="font-mono text-xs text-text-secondary mb-3 tracking-wider">TECHNOLOGY STACK</h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.technology.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg bg-bg-panel border border-border-subtle font-mono text-xs text-text-primary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links / Availability */}
                <div className="pt-6 border-t border-border-subtle flex flex-wrap items-center gap-4">
                  {selected.github && (
                    <Button
                      href={selected.github}
                      external
                      variant="primary"
                      icon={<Github size={15} />}
                    >
                      VIEW GITHUB REPOSITORY
                    </Button>
                  )}

                  {selected.liveDemo ? (
                    <Button href={selected.liveDemo} external variant="secondary" icon={<ExternalLink size={14} />}>
                      LIVE DEMO
                    </Button>
                  ) : (
                    <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                      <CircleAlert size={14} className="text-accent-purple" />
                      Live demo not yet deployed — no demo link available.
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
