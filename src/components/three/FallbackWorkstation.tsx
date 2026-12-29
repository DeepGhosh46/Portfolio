'use client';

import React from 'react';
import CodeEditor3D from './CodeEditor3D';
import Terminal3D from './Terminal3D';

export default function FallbackWorkstation() {
  return (
    <div className="relative w-full h-full min-h-[400px] rounded-2xl bg-grid-pattern flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="relative w-full max-w-lg min-w-0 origin-center scale-[0.82] sm:scale-100">
        <div className="transform -rotate-2 translate-x-[-4%] transition-transform duration-500 hover:rotate-0">
          <CodeEditor3D staticMode={false} />
        </div>
        <div className="transform rotate-2 translate-x-[18%] -mt-8 sm:-mt-12 relative z-10 w-[78%] ml-auto shadow-2xl">
          <Terminal3D compact staticMode={false} />
        </div>
      </div>
      <div className="absolute bottom-3 right-4 font-mono text-[10px] text-text-secondary flex items-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-green" /> OPTIMIZED_VIEW
      </div>
    </div>
  );
}
