'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  command: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export default function SectionHeading({
  command,
  title,
  description,
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-14 md:mb-20',
        align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-4xl',
        className
      )}
    >
      <div
        className={cn(
          'flex items-center gap-3 font-mono text-xs sm:text-sm text-accent-blue mb-4 tracking-wider',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="text-text-secondary">deep@ghosh</span>
        <span className="text-text-secondary">:</span>
        <span className="text-accent-purple">~</span>
        <span className="text-accent-green">$</span>
        <span className="text-text-secondary">{command}</span>
        {align === 'center' && (
          <span className="flex-1 max-w-[80px] h-px bg-border-subtle ml-2 hidden sm:block" />
        )}
      </div>

      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-bold tracking-tight text-text-primary leading-[1.08]">
        {title}
        <span className="text-accent-blue animate-cursor-blink inline-block ml-1">_</span>
      </h2>

      {description && (
        <p className="mt-5 text-base sm:text-lg text-text-secondary leading-relaxed max-w-2xl">
          {description}
        </p>
      )}
    </motion.div>
  );
}
