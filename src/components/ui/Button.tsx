'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  download?: boolean | string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  icon?: React.ReactNode;
}

export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  className,
  external,
  download,
  type = 'button',
  disabled,
  icon,
}: ButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 group overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-accent-blue text-bg-primary hover:bg-[#82AEFF] shadow-[0_0_0_1px_rgba(108,158,255,0.3)]',
    secondary:
      'bg-bg-panel/80 text-text-primary border border-border-subtle hover:border-accent-blue/60 hover:text-accent-blue backdrop-blur-md',
    ghost: 'text-text-secondary hover:text-text-primary',
  };

  const content = (
    <>
      {/* Bracket accents */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-0 group-hover:opacity-100 transition-opacity" />
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        onClick={onClick}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={cn(baseStyles, variants[variant], className)}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseStyles, variants[variant], className)}
    >
      {content}
    </motion.button>
  );
}
