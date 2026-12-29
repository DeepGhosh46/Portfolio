'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export const TERMINAL_SCRIPT = [
  { cmd: 'whoami', out: 'deep_ghosh — AI Engineer & Agentic AI Developer' },
  { cmd: 'python init_agent.py', out: '✓ Loading LLM core... 100%\n✓ Connecting RAG vector store... OK\n✓ Initializing agent tools... READY' },
  { cmd: './build_future.sh', out: '> Engineering the Future with AI, LLMs & Agentic Systems.\n> Status: BUILDING WHAT\'S NEXT' },
];

interface Terminal3DProps {
  compact?: boolean;
  staticMode?: boolean;
  className?: string;
}

export default function Terminal3D({ compact = false, staticMode = false, className }: Terminal3DProps) {
  const [history, setHistory] = useState<{ cmd: string; out: string }[]>(
    staticMode ? TERMINAL_SCRIPT : [TERMINAL_SCRIPT[0]]
  );
  const [currentCmd, setCurrentCmd] = useState('');
  const [scriptIdx, setScriptIdx] = useState(staticMode ? TERMINAL_SCRIPT.length : 1);

  useEffect(() => {
    if (staticMode) return;

    let cmdIdx = 1;
    let charIdx = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const runStep = () => {
      const item = TERMINAL_SCRIPT[cmdIdx % TERMINAL_SCRIPT.length];
      if (charIdx < item.cmd.length) {
        charIdx += 1;
        setCurrentCmd(item.cmd.slice(0, charIdx));
        timeout = setTimeout(runStep, 65);
      } else {
        timeout = setTimeout(() => {
          setHistory((prev) => [...prev.slice(-2), item]);
          setCurrentCmd('');
          setScriptIdx(cmdIdx + 1);
          cmdIdx = (cmdIdx + 1) % TERMINAL_SCRIPT.length;
          charIdx = 0;
          timeout = setTimeout(runStep, 600);
        }, 500);
      }
    };

    timeout = setTimeout(runStep, 2200);
    return () => clearTimeout(timeout);
  }, [staticMode]);

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden border border-[#2B3245] bg-[#080A10]/95 shadow-2xl font-mono text-left select-none',
        compact ? 'text-[10px]' : 'text-xs',
        className
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-[#12151F] border-b border-[#1F2533]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#ff5f56]" />
          <span className="w-2 h-2 rounded-full bg-[#ffbd2e]" />
          <span className="w-2 h-2 rounded-full bg-[#27c93f]" />
          <span className="ml-2 text-[10px] text-text-secondary">zsh — terminal</span>
        </div>
        <span className="text-[9px] text-accent-green">● LIVE</span>
      </div>

      {/* Body */}
      <div className={cn('p-3 space-y-2.5', compact ? 'min-h-[120px]' : 'min-h-[175px]')}>
        {history.slice(-3).map((entry, i) => (
          <div key={i} className="space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="text-accent-green">deep@ai</span>
              <span className="text-text-secondary">:</span>
              <span className="text-accent-blue">~</span>
              <span className="text-accent-purple">$</span>
              <span className="text-text-primary ml-1">{entry.cmd}</span>
            </div>
            <pre className="text-[#A6B0C3] text-[10px] leading-relaxed whitespace-pre-wrap font-mono pl-1">
              {entry.out}
            </pre>
          </div>
        ))}

        {/* Live typing line */}
        <div className="flex items-center gap-1.5">
          <span className="text-accent-green">deep@ai</span>
          <span className="text-text-secondary">:</span>
          <span className="text-accent-blue">~</span>
          <span className="text-accent-purple">$</span>
          <span className="text-text-primary ml-1">{currentCmd}</span>
          <span className="inline-block w-[7px] h-[14px] bg-accent-green animate-pulse ml-0.5" />
        </div>
      </div>
    </div>
  );
}
