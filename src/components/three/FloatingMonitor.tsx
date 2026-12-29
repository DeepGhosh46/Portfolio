'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import {
  EDITOR_TEXTURE_SIZE,
  drawEditorFrame,
  useCanvasTexture,
  useEditorTyping,
} from './textureDraw';

function createKeyboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#11141D';
  ctx.fillRect(0, 0, 1024, 640);

  const rows = 5;
  const cols = 14;
  const padX = 38;
  const padY = 34;
  const gap = 9;
  const keyW = (1024 - padX * 2 - gap * (cols - 1)) / cols;
  const keyH = (410 - padY - gap * (rows - 1)) / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = padX + c * (keyW + gap);
      const y = padY + r * (keyH + gap);
      ctx.fillStyle = '#1C2130';
      ctx.beginPath();
      ctx.roundRect(x, y, keyW, keyH, 6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(108,158,255,0.14)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  ctx.fillStyle = '#1C2130';
  ctx.beginPath();
  ctx.roundRect(260, 520, 504, 62, 6);
  ctx.fill();
  ctx.strokeStyle = 'rgba(108,158,255,0.14)';
  ctx.stroke();

  ctx.strokeStyle = 'rgba(146,153,168,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(340, 590, 344, 44, 6);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

interface FloatingMonitorProps {
  reducedMotion?: boolean;
}

export default function FloatingMonitor({ reducedMotion = false }: FloatingMonitorProps) {
  const groupRef = useRef<THREE.Group>(null);
  const screenGlowRef = useRef<THREE.MeshBasicMaterial>(null);
  const keyboardTexture = useMemo(() => createKeyboardTexture(), []);
  const { charCount, activeFile, setActiveFile } = useEditorTyping();

  const editorTexture = useCanvasTexture(
    EDITOR_TEXTURE_SIZE.width,
    EDITOR_TEXTURE_SIZE.height,
    (ctx, w, h) => drawEditorFrame(ctx, w, h, { charCount, activeFile }),
    [charCount, activeFile]
  );

  useFrame(({ clock, mouse }) => {
    if (screenGlowRef.current && !reducedMotion) {
      screenGlowRef.current.opacity = 0.14 + Math.sin(clock.getElapsedTime() * 1.4) * 0.05;
    }
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.9) * 0.12;
      groupRef.current.rotation.z = Math.sin(t * 0.6) * 0.025;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        -0.18 + mouse.x * 0.28,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.12 - mouse.y * 0.15,
        0.05
      );
    }
  });

  return (
    <group position={[0, 0.35, 0]} rotation={[0.12, -0.18, 0]}>
      <group ref={groupRef} position={[0, -0.1, 0]}>
        {/* Laptop Base Chassis */}
        <RoundedBox
          args={[4.8, 0.14, 3.1]}
          radius={0.04}
          smoothness={4}
          position={[0, -1.2, 0.3]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#1A1F2C" metalness={0.75} roughness={0.28} />
        </RoundedBox>

        {/* Keyboard deck texture plane */}
        <mesh position={[0, -1.126, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.45, 2.8]} />
          <meshStandardMaterial
            map={keyboardTexture}
            metalness={0.4}
            roughness={0.5}
            emissive="#6C9EFF"
            emissiveMap={keyboardTexture}
            emissiveIntensity={0.12}
          />
        </mesh>

        {/* Glowing front edge strip */}
        <mesh position={[0, -1.2, 1.85]}>
          <boxGeometry args={[1.8, 0.02, 0.01]} />
          <meshBasicMaterial color="#6C9EFF" transparent opacity={0.5} />
        </mesh>

        {/* Screen Lid Hinge Group */}
        <group position={[0, -1.13, -1.22]} rotation={[-0.26, 0, 0]}>
          {/* Outer bezel / chassis */}
          <RoundedBox args={[4.8, 3.08, 0.11]} radius={0.04} smoothness={4} position={[0, 1.54, 0]} castShadow>
            <meshStandardMaterial color="#141822" metalness={0.8} roughness={0.25} />
          </RoundedBox>

          {/* Inner screen dark backdrop */}
          <mesh position={[0, 1.5, 0.058]}>
            <planeGeometry args={[4.42, 2.8]} />
            <meshStandardMaterial color="#0B0D14" roughness={0.2} />
          </mesh>

          {/* Animated code editor rendered as a live CanvasTexture on the 3D screen */}
          <mesh
            position={[0, 1.5, 0.064]}
            onClick={(e) => {
              e.stopPropagation();
              setActiveFile((f) => (f + 1) % 3);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <planeGeometry args={[4.42, 2.8]} />
            <meshBasicMaterial map={editorTexture} toneMapped={false} />
          </mesh>

          {/* Screen ambient glow spill */}
          <mesh position={[0, 1.5, 0.062]}>
            <planeGeometry args={[4.8, 3.1]} />
            <meshBasicMaterial ref={screenGlowRef} color="#6C9EFF" transparent opacity={0.14} depthWrite={false} />
          </mesh>

          {/* Webcam dot */}
          <mesh position={[0, 3.0, 0.06]}>
            <circleGeometry args={[0.022, 16]} />
            <meshBasicMaterial color="#252A36" />
          </mesh>
        </group>
      </group>
    </group>
  );
}
