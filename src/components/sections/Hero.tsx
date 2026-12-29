'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { BookOpen, ArrowDown, Download, MapPin, ArrowUpRight } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import { personalInfo } from '@/data/personal';
import { socialLinks } from '@/data/social';
import { useTypewriter } from '@/hooks/useTypewriter';
import Button from '@/components/ui/Button';
import FallbackWorkstation from '@/components/three/FallbackWorkstation';

const DeveloperWorkspace = dynamic(() => import('@/components/three/DeveloperWorkspace'), {
  ssr: false,
  loading: () => <FallbackWorkstation />,
});

export default function Hero() {
  const typedCommand = useTypewriter({
    strings: [
      'whoami --verbose',
      'python build_agent.py --future',
      'git commit -m "build what\'s next"',
    ],
    typingSpeed: 55,
    deletingSpeed: 25,
    pauseDuration: 2200,
  });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center pt-28 pb-20 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient background grid + radial glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,#000_35%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/4 -left-40 w-[480px] h-[480px] bg-accent-blue/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[520px] h-[520px] bg-accent-purple/8 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Hero Text */}
          <div id="hero-copy-block" className="min-w-0 lg:col-span-6 space-y-6">
            {/* Terminal typing intro */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-bg-panel/80 border border-border-subtle font-mono text-xs backdrop-blur-md"
            >
              <span className="text-accent-green">$</span>
              <span className="text-text-primary">{typedCommand}</span>
              <span className="w-2 h-3.5 bg-accent-green animate-cursor-blink" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="font-mono text-xs sm:text-sm text-accent-blue tracking-[0.3em] mb-3">
                HELLO, WORLD! I&apos;M
              </p>
              <h1 className="text-5xl sm:text-7xl xl:text-[5.5rem] font-heading font-bold tracking-tight leading-[0.98] text-text-primary">
                DEEP{' '}
                <span className="bg-gradient-to-r from-text-primary via-accent-blue to-accent-purple bg-clip-text text-transparent">
                  GHOSH
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-1 font-heading font-semibold text-xl sm:text-3xl tracking-tight"
            >
              <p className="text-text-primary">{personalInfo.roleLine1}</p>
              <p className="text-text-secondary">{personalInfo.roleLine2}</p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-base sm:text-lg text-text-primary/90 font-medium border-l-2 border-accent-blue pl-4"
            >
              {personalInfo.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl"
            >
              I build intelligent applications, experiment with emerging technologies, and turn
              complex ideas into practical software solutions.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button
                href="#projects"
                variant="primary"
                icon={<ArrowUpRight size={15} />}
              >
                EXPLORE MY PROJECTS
              </Button>
              <Button
                href="/resume/Deep_Ghosh_Resume.pdf"
                download="Deep_Ghosh_Resume.pdf"
                variant="secondary"
                icon={<Download size={15} />}
              >
                DOWNLOAD RESUME
              </Button>
            </motion.div>

            {/* Location + social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-4 flex flex-wrap items-center gap-6"
            >
              <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
                <MapPin size={14} className="text-accent-blue" />
                <span>Based in Kolkata, India</span>
                <span className="ml-1 flex items-center gap-1 text-accent-green">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
                  online
                </span>
              </div>

              <div className="flex items-center gap-2">
                {[
                  { href: socialLinks.github, icon: Github, label: 'GitHub' },
                  { href: socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
                  { href: socialLinks.leetcode, icon: BookOpen, label: 'LeetCode' },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="group p-2.5 rounded-lg bg-bg-panel/60 border border-border-subtle text-text-secondary hover:text-accent-blue hover:border-accent-blue/50 transition-all"
                  >
                    <s.icon size={17} />
                  </a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: 3D Floating Workstation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 lg:col-span-6 relative"
          >
            <div id="hero-workspace-parallax">
            {/* Subtle frame */}
            <div className="relative rounded-2xl border border-border-subtle/80 bg-bg-secondary/40 backdrop-blur-sm overflow-hidden">
              <DeveloperWorkspace />
            </div>
            {/* Manifesto tag below workstation */}
            <p className="mt-3 text-right font-mono text-[10px] sm:text-xs tracking-[0.2em] text-text-secondary">
              &quot;{personalInfo.manifesto}&quot;
            </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-text-secondary hover:text-accent-blue transition-colors group"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] tracking-[0.25em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.a>
    </section>
  );
}
