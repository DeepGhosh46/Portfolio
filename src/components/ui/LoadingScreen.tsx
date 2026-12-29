'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useMediaQuery';

export default function LoadingScreen() {
  const reducedMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const duration = reducedMotion ? 300 : 1500;
    const start = performance.now();
    let rafId: number;

    const update = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(update);
      } else {
        setTimeout(() => setDone(true), 180);
      }
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  useEffect(() => {
    if (!done) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ y: '-100%', transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[200] bg-bg-primary flex flex-col items-center justify-center cursor-pointer"
          onClick={() => setDone(true)}
          role="status"
          aria-live="polite"
          aria-label="Loading Deep Ghosh portfolio"
        >
          <div className="absolute inset-0 bg-grid-pattern opacity-30" />

          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-7xl sm:text-8xl font-heading font-bold tracking-tighter text-text-primary"
            >
              DG<span className="text-accent-blue">.</span>
            </motion.div>

            <p className="mt-4 font-mono text-xs text-text-secondary tracking-[0.25em]">
              THE DEVELOPER DIMENSION
            </p>

            {/* Progress bar */}
            <div className="mt-8 w-64 mx-auto h-1 bg-bg-panel rounded-full overflow-hidden border border-border-subtle">
              <div
                className="h-full bg-gradient-to-r from-accent-blue to-accent-purple transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-3 w-64 mx-auto flex justify-between font-mono text-[10px] text-text-secondary">
              <span>
                {progress < 40
                  ? 'mounting workspace...'
                  : progress < 80
                  ? 'loading shaders...'
                  : 'compiling identity.ts'}
              </span>
              <span className="text-accent-green">{progress}%</span>
            </div>
          </div>

          <button
            onClick={() => setDone(true)}
            className="absolute bottom-8 font-mono text-[10px] text-text-secondary/60 hover:text-accent-blue"
          >
            [ CLICK TO SKIP ]
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
