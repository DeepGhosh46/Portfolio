'use client';

import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useMediaQuery';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { damping: 28, stiffness: 380, mass: 0.5 });
  const ringY = useSpring(mouseY, { damping: 28, stiffness: 380, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-enabled');

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="button"], select')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, reducedMotion, visible]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[300] transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {/* Center dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        className="absolute -left-1 -top-1 w-2 h-2 rounded-full bg-accent-blue"
      />
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.7 : 1,
          backgroundColor: hovering ? 'rgba(108, 158, 255, 0.08)' : 'rgba(108, 158, 255, 0)',
        }}
        transition={{ duration: 0.2 }}
        className="absolute -left-4 -top-4 w-8 h-8 rounded-full border border-accent-blue/70"
      />
    </div>
  );
}
