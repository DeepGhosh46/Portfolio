'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, Terminal } from 'lucide-react';
import MobileMenu from './MobileMenu';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'HOME', href: '#hero', id: 'hero' },
  { name: 'ABOUT', href: '#about', id: 'about' },
  { name: 'SKILLS', href: '#skills', id: 'skills' },
  { name: 'PROJECTS', href: '#projects', id: 'projects' },
  { name: 'JOURNEY', href: '#journey', id: 'journey' },
  { name: 'CONTACT', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'projects', 'journey', 'education', 'workspace', 'beyond', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            // Map sub-sections to nearest nav parent
            if (id === 'education' || id === 'workspace' || id === 'beyond') {
              setActiveSection('journey');
            } else {
              setActiveSection(id);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-[60] px-4 sm:px-6 pt-4 pointer-events-none"
      >
        <nav
          aria-label="Main navigation"
          className={cn(
            'pointer-events-auto max-w-7xl mx-auto rounded-2xl transition-all duration-300 flex items-center justify-between px-5 h-16',
            scrolled
              ? 'bg-bg-primary/85 backdrop-blur-xl border border-border-subtle shadow-[0_8px_32px_rgba(0,0,0,0.4)]'
              : 'bg-bg-primary/40 backdrop-blur-md border border-border-subtle/50'
          )}
        >
          {/* Brand */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Deep Ghosh Home"
          >
            <div className="w-9 h-9 rounded-lg bg-bg-panel border border-border-subtle flex items-center justify-center group-hover:border-accent-blue/60 transition-colors">
              <Terminal size={17} className="text-accent-blue" />
            </div>
            <div className="font-mono">
              <span className="text-lg font-bold tracking-tight text-text-primary">
                DEEP<span className="text-accent-blue">.</span>GHOSH
              </span>
              <span className="block text-[9px] text-text-secondary tracking-widest hidden sm:block">
                ~/developer_dimension
              </span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link, idx) => {
              const isActive = activeSection === link.id;
              const isHovered = hovered === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHovered(link.id)}
                  onMouseLeave={() => setHovered(null)}
                  className={cn(
                    'relative px-4 py-2 rounded-lg text-xs font-mono transition-colors flex items-center gap-1.5',
                    isActive ? 'text-accent-blue' : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {/* Code-editor inspired line number on hover */}
                  <span
                    className={cn(
                      'text-[10px] transition-all duration-200',
                      isHovered || isActive
                        ? 'opacity-100 text-accent-blue/80 w-auto'
                        : 'opacity-0 w-0 overflow-hidden'
                    )}
                  >
                    0{idx + 1}:
                  </span>
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 rounded-lg bg-accent-blue/10 border border-accent-blue/20 -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Status + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-green/5 border border-accent-green/20 font-mono text-[10px] text-accent-green">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
              OPEN_TO_BUILD
            </div>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-lg border border-border-subtle text-text-primary hover:text-accent-blue transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </nav>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        links={navLinks}
      />
    </>
  );
}
