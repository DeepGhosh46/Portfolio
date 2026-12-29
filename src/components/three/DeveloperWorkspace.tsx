'use client';

import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Icosahedron, Torus, Octahedron, Stars } from '@react-three/drei';
import * as THREE from 'three';
import FloatingMonitor from './FloatingMonitor';
import ParticleField from './ParticleField';
import FallbackWorkstation from './FallbackWorkstation';
import {
  EDITOR_TEXTURE_SIZE,
  TERMINAL_TEXTURE_SIZE,
  drawSymbolSprite,
  drawTerminalFrame,
  useCanvasTexture,
  useTerminalTyping,
} from './textureDraw';
import { isWebGLAvailable } from '@/lib/webgl';
import { useReducedMotion } from '@/hooks/useMediaQuery';

const SYMBOLS = [
  { text: '{ }', pos: [-3.3, 2.0, -0.5] as [number, number, number], color: '#6C9EFF' },
  { text: '< />', pos: [3.4, 2.2, -0.8] as [number, number, number], color: '#A78BFA' },
  { text: 'def', pos: [-3.6, -0.6, -0.6] as [number, number, number], color: '#7EE787' },
  { text: 'λ', pos: [3.2, 0.9, -1.5] as [number, number, number], color: '#67E8F9' },
  { text: '01', pos: [-2.4, 2.8, -2.0] as [number, number, number], color: '#A78BFA' },
  { text: 'async', pos: [2.0, 3.0, -2.0] as [number, number, number], color: '#6C9EFF' },
];

function SymbolSprite({ text, color }: { text: string; color: string }) {
  const texture = useCanvasTexture(
    256,
    96,
    (ctx, w, h) => drawSymbolSprite(ctx, w, h, text, color),
    [text, color]
  );
  return (
    <sprite scale={[1.12, 0.42, 1]}>
      <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </sprite>
  );
}

function FloatingSymbols({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {SYMBOLS.map((s, idx) => (
        <Float
          key={s.text}
          speed={reducedMotion ? 0 : 1.5 + idx * 0.2}
          rotationIntensity={0.2}
          floatIntensity={reducedMotion ? 0 : 0.8}
          position={s.pos}
        >
          <SymbolSprite text={s.text} color={s.color} />
        </Float>
      ))}
    </>
  );
}

function GeometricAccents({ reducedMotion }: { reducedMotion: boolean }) {
  const mesh1 = useRef<THREE.Mesh>(null);
  const mesh2 = useRef<THREE.Mesh>(null);
  const mesh3 = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.25;
      mesh1.current.rotation.y = t * 0.35;
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.2;
      mesh2.current.rotation.z = t * 0.2;
    }
    if (mesh3.current) {
      mesh3.current.rotation.y = -t * 0.3;
      mesh3.current.rotation.z = t * 0.2;
    }
  });

  return (
    <group>
      <Float speed={1.2} floatIntensity={0.8} position={[-3.5, 1.2, -1.6]}>
        <Icosahedron ref={mesh1} args={[0.42, 0]}>
          <meshStandardMaterial color="#6C9EFF" wireframe transparent opacity={0.55} />
        </Icosahedron>
      </Float>

      <Float speed={1.0} floatIntensity={0.7} position={[3.7, -1.6, -1.5]}>
        <Torus ref={mesh2} args={[0.48, 0.1, 16, 40]} rotation={[0.9, 0.3, 0]}>
          <meshStandardMaterial color="#A78BFA" metalness={0.7} roughness={0.25} transparent opacity={0.85} />
        </Torus>
      </Float>

      <Float speed={1.4} floatIntensity={0.9} position={[3.0, 2.6, -2.4]}>
        <Octahedron ref={mesh3} args={[0.32, 0]}>
          <meshStandardMaterial color="#67E8F9" wireframe transparent opacity={0.6} />
        </Octahedron>
      </Float>
    </group>
  );
}

function TerminalPanel3D({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const { history, currentCmd } = useTerminalTyping();

  const terminalTexture = useCanvasTexture(
    TERMINAL_TEXTURE_SIZE.width,
    TERMINAL_TEXTURE_SIZE.height,
    (ctx, w, h) => drawTerminalFrame(ctx, w, h, { history, currentCmd }),
    [history, currentCmd]
  );

  useFrame(({ mouse }) => {
    if (!ref.current || reducedMotion) return;
    ref.current.rotation.y = THREE.MathUtils.lerp(
      ref.current.rotation.y,
      -0.42 + mouse.x * 0.15,
      0.05
    );
  });

  return (
    <group ref={ref} position={[2.85, -1.35, 1.1]} rotation={[0.12, -0.42, 0.04]}>
      <Float speed={1.6} floatIntensity={0.4} rotationIntensity={0.1}>
        <RoundedBox args={[2.62, 1.98, 0.06]} radius={0.05} smoothness={4}>
          <meshStandardMaterial color="#0B0E16" metalness={0.6} roughness={0.3} transparent opacity={0.92} />
        </RoundedBox>
        <mesh position={[0, 0, 0.036]}>
          <planeGeometry args={[2.52, 1.89]} />
          <meshBasicMaterial map={terminalTexture} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContent({ reducedMotion, isMobile }: { reducedMotion: boolean; isMobile: boolean }) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame(({ clock, mouse }) => {
    if (!rigRef.current || reducedMotion) return;
    const t = clock.getElapsedTime();
    rigRef.current.rotation.y = THREE.MathUtils.lerp(
      rigRef.current.rotation.y,
      Math.sin(t * 0.2) * 0.12 + mouse.x * 0.1,
      0.03
    );
    rigRef.current.rotation.x = THREE.MathUtils.lerp(
      rigRef.current.rotation.x,
      -mouse.y * 0.06,
      0.03
    );
  });

  return (
    <>
      <color attach="background" args={['#08090D']} />
      <fog attach="fog" args={['#08090D', 11, 24]} />

      <ambientLight intensity={0.65} color="#A0B4FF" />
      <directionalLight position={[5, 8, 6]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-5, 3, 3]} intensity={14} distance={14} color="#6C9EFF" />
      <pointLight position={[5, -1, 3]} intensity={12} distance={14} color="#A78BFA" />
      <pointLight position={[0, 1, 4]} intensity={5} distance={10} color="#67E8F9" />

      <Stars radius={50} depth={30} count={isMobile ? 800 : 1800} factor={3} saturation={0} fade speed={0.4} />
      <ParticleField count={isMobile ? 32 : 75} />

      <group ref={rigRef}>
        <FloatingMonitor reducedMotion={reducedMotion} />
        <TerminalPanel3D reducedMotion={reducedMotion} />
        <FloatingSymbols reducedMotion={reducedMotion} />
        <GeometricAccents reducedMotion={reducedMotion} />
      </group>

      {/* Subtle glowing floor ring */}
      <mesh position={[0, -2.35, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.6, 3.63, 80]} />
        <meshBasicMaterial color="#6C9EFF" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -2.35, -0.5]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.3, 4.32, 80]} />
        <meshBasicMaterial color="#A78BFA" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </>
  );
}

export default function DeveloperWorkspace() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Mobile gets optimized non-3D composition (also better battery / FPS)
  if (webglSupported === false || isMobile) {
    return (
      <div className="w-full h-full">
        <FallbackWorkstation />
      </div>
    );
  }

  if (webglSupported === null) {
    return <FallbackWorkstation />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[440px] sm:h-[520px] lg:h-[580px] rounded-2xl overflow-hidden"
    >
      <div className="absolute inset-0 bg-hero-glow pointer-events-none z-0" />
      <Canvas
        dpr={[1, 1.25]}
        camera={{ position: [0, 0.8, 9.5], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        onCreated={({ gl }) => {
          gl.setClearColor('#08090D', 0);
        }}
        className="!z-10"
      >
        <Suspense fallback={null}>
          <SceneContent reducedMotion={reducedMotion} isMobile={isMobile} />
        </Suspense>
      </Canvas>

      {/* Subtle HUD overlays */}
      <div className="pointer-events-none absolute top-3 left-4 font-mono text-[10px] text-text-secondary flex items-center gap-2 z-20">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-blue animate-pulse" />
        SCENE: WORKSPACE_V1
      </div>
      <div className="pointer-events-none absolute bottom-3 right-4 font-mono text-[10px] text-text-secondary z-20 hidden sm:block">
        R3F // REALTIME_RENDER
      </div>
    </div>
  );
}
