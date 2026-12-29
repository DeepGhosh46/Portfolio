'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen } from 'lucide-react';
import { Github, Linkedin } from '@/components/ui/BrandIcons';
import { socialLinks } from '@/data/social';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  links: { name: string; href: string; id: string }[];
}

export default function MobileMenu({ open, onClose, activeSection, links }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] bg-bg-primary/95 backdrop-blur-xl md:hidden flex flex-col"
        >
          <div className="flex items-center justify-between px-6 h-20 border-b border-border-subtle">
            <span className="font-mono text-sm text-text-secondary">
              <span className="text-accent-blue">~/</span>navigation.menu
            </span>
            <button
              onClick={onClose}
              aria-label="Close navigation menu"
              className="p-2 rounded-lg border border-border-subtle text-text-primary hover:text-accent-blue"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 flex flex-col justify-center px-8 gap-4">
            {links.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  className={`flex items-baseline gap-4 py-2 border-b border-border-subtle/50 text-3xl font-heading font-bold ${
                    isActive ? 'text-accent-blue' : 'text-text-primary'
                  }`}
                >
                  <span className="font-mono text-xs text-text-secondary">0{idx + 1}</span>
                  <span>{link.name}</span>
                </motion.a>
              );
            })}
          </nav>

          <div className="p-8 border-t border-border-subtle flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-accent-green" /> Available to build
            </div>
            <div className="flex items-center gap-4 text-text-secondary">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href={socialLinks.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode">
                <BookOpen size={20} />
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
