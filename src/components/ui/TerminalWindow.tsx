'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface TerminalWindowProps {
  title: string;
  tabs?: string[];
  activeTab?: string;
  onTabChange?: (tab: string) => void;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  accent?: string;
}

export default function TerminalWindow({
  title,
  tabs,
  activeTab,
  onTabChange,
  children,
  className,
  bodyClassName,
  accent = '#6C9EFF',
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border-subtle bg-bg-panel/90 overflow-hidden shadow-2xl backdrop-blur-md',
        className
      )}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 h-11 bg-[#101218] border-b border-border-subtle">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]/90" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]/90" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]/90" />
          <span className="ml-3 text-xs font-mono text-text-secondary hidden sm:inline">
            {title}
          </span>
        </div>
        {tabs ? (
          <div className="flex items-center gap-1">
            {tabs.map((tab) => {
              const isActive = tab === activeTab;
              return (
                <button
                  key={tab}
                  onClick={() => onTabChange?.(tab)}
                  className={cn(
                    'px-3 py-1.5 text-[11px] font-mono rounded-t-md transition-all border-b-2',
                    isActive
                      ? 'bg-bg-panel text-text-primary border-accent-blue'
                      : 'text-text-secondary hover:text-text-primary border-transparent'
                  )}
                  style={isActive ? { borderBottomColor: accent } : undefined}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex items-center gap-2 text-[10px] font-mono text-text-secondary">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
            UTF-8
          </div>
        )}
      </div>
      <div className={cn('font-mono text-xs sm:text-sm leading-relaxed', bodyClassName)}>
        {children}
      </div>
    </div>
  );
}
