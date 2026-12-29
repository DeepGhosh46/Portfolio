'use client';

import React, { useEffect, useMemo, useState } from 'react';
import * as THREE from 'three';
import { CODE_LINES, FILES } from './CodeEditor3D';
import { TERMINAL_SCRIPT } from './Terminal3D';

export const EDITOR_TEXTURE_SIZE = { width: 1024, height: 650 };
export const TERMINAL_TEXTURE_SIZE = { width: 760, height: 570 };

const TOKEN_COLORS: Record<string, string> = {
  'token-keyword': '#A78BFA',
  'token-function': '#67E8F9',
  'token-property': '#F2F4F8',
  'token-string': '#7EE787',
  'token-punctuation': '#9299A8',
  'token-comment': '#64748B',
};

const FONT_MONO = '"JetBrains Mono", "SFMono-Regular", Consolas, monospace';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill?: string,
  stroke?: string
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

export const EDITOR_FULL_TEXT = CODE_LINES.map(
  (line) => '  '.repeat(line.indent) + line.tokens.map((t) => t.text).join('')
).join('\n');

export interface EditorFrameState {
  charCount: number;
  activeFile: number;
}

export function drawEditorFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: EditorFrameState
) {
  const { charCount, activeFile } = state;
  ctx.clearRect(0, 0, width, height);

  // Window chrome
  ctx.fillStyle = '#0B0D14';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#12151F';
  ctx.fillRect(0, 0, width, 56);

  // Traffic lights
  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(24 + i * 22, 28, 7, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });

  // File tabs
  let tabX = 102;
  FILES.forEach((file, idx) => {
    const tabW = 196;
    const active = activeFile === idx;
    ctx.fillStyle = active ? '#0B0D14' : '#12151F';
    ctx.fillRect(tabX, 0, tabW, 56);
    if (active) {
      ctx.fillStyle = file.color;
      ctx.fillRect(tabX, 0, tabW, 4);
    }
    ctx.strokeStyle = '#1F2533';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(tabX + tabW, 0);
    ctx.lineTo(tabX + tabW, 56);
    ctx.stroke();

    roundRect(ctx, tabX + 14, 17, 38, 22, 4, `${file.color}20`);
    ctx.fillStyle = file.color;
    ctx.font = `bold 13px ${FONT_MONO}`;
    ctx.fillText(file.icon, tabX + 23, 32);

    ctx.fillStyle = active ? '#F2F4F8' : '#9299A8';
    ctx.font = `16px ${FONT_MONO}`;
    ctx.fillText(file.name, tabX + 62, 33);
    tabX += tabW;
  });
  ctx.strokeStyle = '#1F2533';
  ctx.beginPath();
  ctx.moveTo(0, 56);
  ctx.lineTo(width, 56);
  ctx.stroke();

  // Breadcrumb
  ctx.fillStyle = '#9299A8';
  ctx.font = `15px ${FONT_MONO}`;
  ctx.fillText('workspace  >  src  >  ', 28, 94);
  ctx.fillStyle = '#6C9EFF';
  ctx.fillText(FILES[activeFile].name, 28 + ctx.measureText('workspace  >  src  >  ').width, 94);

  // Compute visible lines from charCount
  let remaining = charCount;
  const visibleLines: number[] = [];
  let activeLineIndex = 0;
  CODE_LINES.forEach((line) => {
    const indentChars = '  '.repeat(line.indent).length;
    const contentLen = line.tokens.map((t) => t.text).join('').length + indentChars;
    if (remaining <= 0) {
      visibleLines.push(-1);
    } else if (remaining >= contentLen) {
      visibleLines.push(contentLen);
      remaining -= contentLen + 1;
      activeLineIndex = CODE_LINES.indexOf(line);
    } else {
      visibleLines.push(remaining);
      remaining = 0;
      activeLineIndex = CODE_LINES.indexOf(line);
    }
  });

  const lineTop = 130;
  const lineHeight = 52;
  const codeStartX = 92;

  CODE_LINES.forEach((line, idx) => {
    const y = lineTop + idx * lineHeight;
    const show = visibleLines[idx];
    const isActive = idx === activeLineIndex && charCount < EDITOR_FULL_TEXT.length;

    if (isActive && charCount > 0) {
      ctx.fillStyle = 'rgba(108, 158, 255, 0.08)';
      ctx.fillRect(0, y - 34, width, lineHeight - 4);
    }

    // Line number
    ctx.fillStyle = '#4A5168';
    ctx.font = `17px ${FONT_MONO}`;
    ctx.textAlign = 'right';
    ctx.fillText(show !== -1 ? String(idx + 1) : '', 58, y);
    ctx.textAlign = 'left';

    if (show === -1) return;

    let x = codeStartX + line.indent * 34;
    let budget = show - line.indent * 2;
    for (const token of line.tokens) {
      if (budget <= 0) break;
      const slice = token.text.slice(0, budget);
      budget -= slice.length;
      ctx.font = `24px ${FONT_MONO}`;
      ctx.fillStyle = TOKEN_COLORS[token.className] || '#F2F4F8';
      ctx.fillText(slice, x, y);
      x += ctx.measureText(slice).width;
    }

    if (isActive) {
      ctx.fillStyle = '#7EE787';
      ctx.fillRect(x + 6, y - 22, 10, 28);
    }
  });

  // Status bar
  const statusY = height - 42;
  ctx.fillStyle = '#131824';
  ctx.fillRect(0, statusY, width, 42);
  ctx.strokeStyle = '#1F2533';
  ctx.beginPath();
  ctx.moveTo(0, statusY);
  ctx.lineTo(width, statusY);
  ctx.stroke();

  ctx.font = `16px ${FONT_MONO}`;
  ctx.fillStyle = '#7EE787';
  ctx.fillText('⎇ main', 24, statusY + 27);
  ctx.fillStyle = '#6C9EFF';
  ctx.fillText('0 errors', 126, statusY + 27);
  ctx.fillStyle = '#9299A8';
  ctx.textAlign = 'right';
  ctx.fillText(`Ln ${activeLineIndex + 1}   UTF-8   TypeScript`, width - 24, statusY + 27);
  ctx.textAlign = 'left';
}

export interface TerminalFrameState {
  history: { cmd: string; out: string }[];
  currentCmd: string;
}

function drawPrompt(ctx: CanvasRenderingContext2D, x: number, y: number, cmd: string, fontSize = 18) {
  ctx.font = `${fontSize}px ${FONT_MONO}`;
  const parts = [
    { text: 'deep@ai', color: '#7EE787' },
    { text: ':', color: '#9299A8' },
    { text: '~', color: '#6C9EFF' },
    { text: '$', color: '#A78BFA' },
    { text: ' ' + cmd, color: '#F2F4F8' },
  ];
  let cx = x;
  for (const p of parts) {
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, cx, y);
    cx += ctx.measureText(p.text).width;
  }
  return cx;
}

export function drawTerminalFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: TerminalFrameState
) {
  const { history, currentCmd } = state;
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = '#0A0C12';
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = '#12151F';
  ctx.fillRect(0, 0, width, 48);

  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((color, i) => {
    ctx.beginPath();
    ctx.arc(22 + i * 20, 24, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  });
  ctx.fillStyle = '#9299A8';
  ctx.font = `15px ${FONT_MONO}`;
  ctx.fillText('zsh — terminal', 96, 29);
  ctx.fillStyle = '#7EE787';
  ctx.textAlign = 'right';
  ctx.fillText('● LIVE', width - 20, 29);
  ctx.textAlign = 'left';
  ctx.strokeStyle = '#1F2533';
  ctx.beginPath();
  ctx.moveTo(0, 48);
  ctx.lineTo(width, 48);
  ctx.stroke();

  let y = 88;
  for (const entry of history.slice(-3)) {
    drawPrompt(ctx, 22, y, entry.cmd, 17);
    y += 28;
    ctx.font = `15px ${FONT_MONO}`;
    ctx.fillStyle = '#A6B0C3';
    for (const line of entry.out.split('\n')) {
      if (y < height - 40) ctx.fillText(line, 30, y);
      y += 24;
    }
    y += 14;
  }

  const cursorEnd = drawPrompt(ctx, 22, Math.min(y, height - 44), currentCmd, 17);
  ctx.fillStyle = '#7EE787';
  ctx.fillRect(cursorEnd + 4, Math.min(y, height - 44) - 16, 9, 20);
}

export function drawSymbolSprite(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  text: string,
  color: string
) {
  ctx.clearRect(0, 0, width, height);
  roundRect(ctx, 8, 8, width - 16, height - 16, 18, `${color}18`, `${color}55`);
  ctx.font = `bold 52px ${FONT_MONO}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.fillStyle = color;
  ctx.fillText(text, width / 2, height / 2 + 2);
  ctx.shadowBlur = 0;
}

export function useCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  deps: React.DependencyList
): THREE.CanvasTexture {
  const { texture, ctx } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d')!;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    return { texture: tex, ctx: context };
  }, [width, height]);

  useEffect(() => {
    draw(ctx, width, height);
    texture.needsUpdate = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ctx, texture, width, height, ...deps]);

  useEffect(() => () => texture.dispose(), [texture]);

  return texture;
}

export function useEditorTyping() {
  const [charCount, setCharCount] = useState(0);
  const [activeFile, setActiveFile] = useState(0);

  useEffect(() => {
    let current = 0;
    let timeout: ReturnType<typeof setTimeout>;
    const tick = () => {
      current += 1;
      setCharCount(current);
      if (current < EDITOR_FULL_TEXT.length) {
        const ch = EDITOR_FULL_TEXT[current - 1];
        timeout = setTimeout(tick, ch === '\n' ? 140 : ch === ' ' ? 28 : 42);
      } else {
        timeout = setTimeout(() => {
          current = 0;
          setCharCount(0);
          tick();
        }, 6500);
      }
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, []);

  return { charCount, activeFile, setActiveFile };
}

export function useTerminalTyping() {
  const [history, setHistory] = useState<{ cmd: string; out: string }[]>([TERMINAL_SCRIPT[0]]);
  const [currentCmd, setCurrentCmd] = useState('');

  useEffect(() => {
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
          cmdIdx = (cmdIdx + 1) % TERMINAL_SCRIPT.length;
          charIdx = 0;
          timeout = setTimeout(runStep, 600);
        }, 500);
      }
    };
    timeout = setTimeout(runStep, 1800);
    return () => clearTimeout(timeout);
  }, []);

  return { history, currentCmd };
}
