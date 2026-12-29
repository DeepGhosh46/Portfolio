'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface CodeToken {
  text: string;
  className: string;
}

interface CodeLine {
  tokens: CodeToken[];
  indent: number;
}

export const CODE_LINES: CodeLine[] = [
  {
    indent: 0,
    tokens: [
      { text: 'const ', className: 'token-keyword' },
      { text: 'developer', className: 'token-function' },
      { text: ' = ', className: 'token-punctuation' },
      { text: '{', className: 'token-punctuation' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: 'name', className: 'token-property' },
      { text: ': ', className: 'token-punctuation' },
      { text: '"Deep Ghosh"', className: 'token-string' },
      { text: ',', className: 'token-punctuation' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: 'role', className: 'token-property' },
      { text: ': ', className: 'token-punctuation' },
      { text: '"AI Engineer"', className: 'token-string' },
      { text: ',', className: 'token-punctuation' },
    ],
  },
  {
    indent: 1,
    tokens: [
      { text: 'passion', className: 'token-property' },
      { text: ': [', className: 'token-punctuation' },
      { text: '"Building"', className: 'token-string' },
      { text: ', ', className: 'token-punctuation' },
      { text: '"Learning"', className: 'token-string' },
      { text: ', ', className: 'token-punctuation' },
      { text: '"Innovating"', className: 'token-string' },
      { text: ']', className: 'token-punctuation' },
    ],
  },
  {
    indent: 1,
    tokens: [{ text: '...', className: 'token-comment' }],
  },
  {
    indent: 0,
    tokens: [{ text: '};', className: 'token-punctuation' }],
  },
];

export const FILES = [
  { name: 'developer.ts', icon: 'TS', color: '#6C9EFF' },
  { name: 'agent.py', icon: 'PY', color: '#7EE787' },
  { name: 'README.md', icon: 'MD', color: '#9299A8' },
];

interface CodeEditor3DProps {
  compact?: boolean;
  staticMode?: boolean;
  className?: string;
}

export default function CodeEditor3D({
  compact = false,
  staticMode = false,
  className,
}: CodeEditor3DProps) {
  const [activeFile, setActiveFile] = useState(0);
  const [charCount, setCharCount] = useState(staticMode ? 9999 : 0);

  const fullText = CODE_LINES.map(
    (line) => '  '.repeat(line.indent) + line.tokens.map((t) => t.text).join('')
  ).join('\n');

  useEffect(() => {
    if (staticMode) {
      setCharCount(fullText.length);
      return;
    }

    let current = 0;
    let timeout: ReturnType<typeof setTimeout>;

    const tick = () => {
      current += 1;
      setCharCount(current);
      if (current < fullText.length) {
        const ch = fullText[current - 1];
        const delay = ch === '\n' ? 140 : ch === ' ' ? 28 : 42;
        timeout = setTimeout(tick, delay);
      } else {
        timeout = setTimeout(() => {
          current = 0;
          setCharCount(0);
          tick();
        }, 6500);
      }
    };

    timeout = setTimeout(tick, 600);
    return () => clearTimeout(timeout);
  }, [staticMode, fullText]);

  // Compute visible lines from charCount
  let remaining = charCount;
  const visibleLines: { line: CodeLine; charsToShow: number }[] = [];
  let activeLineIndex = 0;

  CODE_LINES.forEach((line, idx) => {
    const indentChars = '  '.repeat(line.indent).length;
    const lineContent = line.tokens.map((t) => t.text).join('').length + indentChars;
    if (remaining <= 0) {
      visibleLines.push({ line, charsToShow: -1 });
    } else if (remaining >= lineContent) {
      visibleLines.push({ line, charsToShow: lineContent });
      remaining -= lineContent + 1; // newline char
      activeLineIndex = idx;
    } else {
      visibleLines.push({ line, charsToShow: remaining });
      remaining = 0;
      activeLineIndex = idx;
    }
  });

  return (
    <div
      className={cn(
        'rounded-xl overflow-hidden border border-[#2B3245] bg-[#0E1118] text-left select-none shadow-2xl',
        compact ? 'text-[11px]' : 'text-[13px]',
        className
      )}
    >
      {/* Window controls + tabs */}
      <div className="flex items-center bg-[#12151F] border-b border-[#1F2533] overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-1.5 pl-3 pr-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
        </div>
        <div className="flex flex-1">
          {FILES.map((file, idx) => {
            const isActive = activeFile === idx;
            return (
              <button
                key={file.name}
                type="button"
                onClick={() => setActiveFile(idx)}
                className={cn(
                  'shrink-0 flex items-center gap-1.5 px-3 py-2 font-mono text-[11px] border-r border-[#1F2533] transition-colors',
                  isActive
                    ? 'bg-[#0E1118] text-text-primary'
                    : 'bg-transparent text-text-secondary hover:bg-[#171B26]'
                )}
                style={isActive ? { boxShadow: `inset 0 2px 0 ${file.color}` } : undefined}
              >
                <span
                  className="text-[9px] font-bold px-1 rounded"
                  style={{ color: file.color, backgroundColor: `${file.color}15` }}
                >
                  {file.icon}
                </span>
                {file.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor body */}
      <div className={cn('p-3 bg-[#0B0D14] overflow-x-auto no-scrollbar', compact ? 'min-h-[160px]' : 'min-h-[215px]')}>
        {/* Breadcrumb */}
        <div className="font-mono text-[10px] text-text-secondary mb-2 px-1">
          workspace <span className="mx-1 text-border-subtle">&gt;</span> src{' '}
          <span className="mx-1 text-border-subtle">&gt;</span>{' '}
          <span className="text-accent-blue">{FILES[activeFile].name}</span>
        </div>

        <div className="font-mono space-y-1">
          {CODE_LINES.map((line, idx) => {
            const v = visibleLines[idx];
            const isCurrentLine = idx === activeLineIndex && charCount < fullText.length;

            // Render tokens up to charsToShow
            let tokensToRender: React.ReactNode[] = [];
            if (v.charsToShow > 0) {
              let charBudget = v.charsToShow - line.indent * 2;
              if (charBudget > 0) {
                line.tokens.forEach((token, tIdx) => {
                  if (charBudget <= 0) return;
                  const slice = token.text.slice(0, charBudget);
                  charBudget -= slice.length;
                  tokensToRender.push(
                    <span key={tIdx} className={token.className}>
                      {slice}
                    </span>
                  );
                });
              }
            }

            return (
              <div
                key={idx}
                className={cn(
                  'flex items-center leading-6',
                  isCurrentLine && charCount > 0 && 'bg-accent-blue/5'
                )}
              >
                <span className="w-8 text-right pr-4 text-[#4A5168] select-none text-xs shrink-0">
                  {v.charsToShow !== -1 ? idx + 1 : ''}
                </span>
                <div className="whitespace-pre">
                  {v.charsToShow !== -1 && (
                    <>
                      {'  '.repeat(line.indent)}
                      {tokensToRender}
                      {isCurrentLine && (
                        <span className="inline-block w-[7px] h-[15px] bg-accent-green align-middle ml-0.5 animate-pulse" />
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mini minimap-like decorative bars on right */}
        <div className="absolute top-14 right-3 hidden flex-col gap-1 opacity-25 pointer-events-none">
          {[20, 32, 28, 38, 24].map((w, i) => (
            <div key={i} className="h-1 rounded bg-accent-blue" style={{ width: w / 2 }} />
          ))}
        </div>
      </div>

      {/* Status bar */}
      <div className="h-6 bg-[#131824] border-t border-[#1F2533] px-3 flex items-center justify-between text-[10px] font-mono text-text-secondary">
        <div className="flex items-center gap-3">
          <span className="text-accent-green">⎇ main</span>
          <span className="hidden sm:inline text-accent-blue">0 errors</span>
        </div>
        <div className="flex items-center gap-3">
          <span>Ln {activeLineIndex + 1}</span>
          <span>UTF-8</span>
          <span className="text-accent-blue">TypeScript</span>
        </div>
      </div>
    </div>
  );
}
