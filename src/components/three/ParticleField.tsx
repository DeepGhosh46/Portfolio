'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticleFieldProps {
  count?: number;
  radius?: number;
}

export default function ParticleField({ count = 70, radius = 7 }: ParticleFieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);

  const { positions, basePositions, linePositions, lineColors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const maxLines = count * 6;
    const lPos = new Float32Array(maxLines * 6);
    const lCol = new Float32Array(maxLines * 6);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * radius * 2.4;
      const y = (Math.random() - 0.5) * radius * 1.5;
      const z = (Math.random() - 0.5) * radius * 1.6 - 2;
      pos[i * 3] = base[i * 3] = x;
      pos[i * 3 + 1] = base[i * 3 + 1] = y;
      pos[i * 3 + 2] = base[i * 3 + 2] = z;
    }

    return { positions: pos, basePositions: base, linePositions: lPos, lineColors: lCol };
  }, [count, radius]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * 0.3;
    const posAttr = pointsRef.current?.geometry.getAttribute('position') as THREE.BufferAttribute;
    if (!posAttr) return;

    for (let i = 0; i < count; i++) {
      posAttr.setXYZ(
        i,
        basePositions[i * 3] + Math.sin(t + i) * 0.2,
        basePositions[i * 3 + 1] + Math.cos(t * 1.2 + i * 0.7) * 0.25,
        basePositions[i * 3 + 2] + Math.sin(t * 0.8 + i * 1.3) * 0.2
      );
    }
    posAttr.needsUpdate = true;

    // Update connecting lines between nearby particles
    const lineAttr = linesRef.current?.geometry.getAttribute('position') as THREE.BufferAttribute;
    if (!lineAttr) return;

    let ptr = 0;
    const maxDistSq = 2.2 * 2.2;
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = posAttr.getX(i) - posAttr.getX(j);
        const dy = posAttr.getY(i) - posAttr.getY(j);
        const dz = posAttr.getZ(i) - posAttr.getZ(j);
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < maxDistSq && ptr < linePositions.length - 6) {
          linePositions[ptr++] = posAttr.getX(i);
          linePositions[ptr++] = posAttr.getY(i);
          linePositions[ptr++] = posAttr.getZ(i);
          linePositions[ptr++] = posAttr.getX(j);
          linePositions[ptr++] = posAttr.getY(j);
          linePositions[ptr++] = posAttr.getZ(j);
        }
      }
    }
    // Clear remaining slots
    for (let k = ptr; k < linePositions.length; k++) {
      linePositions[k] = 0;
    }
    lineAttr.needsUpdate = true;
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#6C9EFF" size={0.055} transparent opacity={0.75} sizeAttenuation />
      </points>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#6C9EFF" transparent opacity={0.12} />
      </lineSegments>
    </group>
  );
}
