'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Float, Stars, Line } from '@react-three/drei';
import * as THREE from 'three';
import { workspaceNodes, type WorkspaceNode } from '@/data/workspace';
import { isWebGLAvailable } from '@/lib/webgl';

interface NodeVisualProps {
  node: WorkspaceNode;
  index: number;
  selected: boolean;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}

function StationBase({ color, selected }: { color: string; selected: boolean }) {
  return (
    <group>
      <RoundedBox args={[1.7, 0.12, 1.7]} radius={0.03} smoothness={3} position={[0, -0.55, 0]}>
        <meshStandardMaterial
          color={selected ? '#1E2638' : '#151821'}
          metalness={0.6}
          roughness={0.35}
        />
      </RoundedBox>
      {/* Glowing perimeter frame */}
      <mesh position={[0, -0.485, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.05, 1.12, 4]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={selected ? 0.85 : 0.25}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function EditorModel({ color }: { color: string }) {
  return (
    <group position={[0, 0.05, 0]} rotation={[0, 0.3, 0]}>
      <RoundedBox args={[1.3, 0.85, 0.08]} radius={0.02} position={[0, 0.1, 0]}>
        <meshStandardMaterial color="#0E1118" emissive={color} emissiveIntensity={0.15} metalness={0.5} />
      </RoundedBox>
      {[0.25, 0.08, -0.09, -0.26].map((y, i) => (
        <mesh key={i} position={[-0.22 + (i % 2) * 0.08, y, 0.045]}>
          <planeGeometry args={[0.65 - i * 0.08, 0.06]} />
          <meshBasicMaterial color={i % 2 === 0 ? color : '#F2F4F8'} />
        </mesh>
      ))}
      {/* Terminal mini slab */}
      <RoundedBox args={[0.9, 0.4, 0.06]} radius={0.02} position={[0.2, -0.2, 0.3]} rotation={[-0.4, -0.3, 0]}>
        <meshStandardMaterial color="#151821" emissive="#7EE787" emissiveIntensity={0.15} />
      </RoundedBox>
    </group>
  );
}

function AIModel({ color, selected }: { color: string; selected: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.6;
      coreRef.current.rotation.x = t * 0.4;
    }
    if (ringRef.current) ringRef.current.rotation.y = t * (selected ? 1.2 : 0.5);
  });
  return (
    <group position={[0, 0.15, 0]}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.42, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} metalness={0.7} roughness={0.2} />
      </mesh>
      <group ref={ringRef}>
        {[0, 1, 2, 3].map((i) => {
          const angle = (i / 4) * Math.PI * 2;
          return (
            <mesh key={i} position={[Math.cos(angle) * 0.78, Math.sin(i * 2) * 0.12, Math.sin(angle) * 0.78]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshBasicMaterial color="#F2F4F8" />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

function DatabaseModel({ color }: { color: string }) {
  return (
    <group position={[0, 0.05, 0]}>
      {[0, 1, 2].map((level) => (
        <mesh key={level} position={[0, -0.25 + level * 0.26, 0]}>
          <cylinderGeometry args={[0.48, 0.48, 0.2, 32]} />
          <meshStandardMaterial
            color="#151821"
            emissive={color}
            emissiveIntensity={0.18}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>
      ))}
      {/* Floating embedding vectors */}
      {[-0.25, 0, 0.25].map((x, i) => (
        <mesh key={i} position={[x, 0.7, 0]}>
          <boxGeometry args={[0.1, 0.28, 0.1]} />
          <meshBasicMaterial color={color} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function APIModel({ color }: { color: string }) {
  return (
    <group position={[0, 0.12, 0]} rotation={[0.2, 0.5, 0]}>
      <mesh>
        <boxGeometry args={[0.55, 0.55, 0.55]} />
        <meshStandardMaterial color="#151821" emissive={color} emissiveIntensity={0.3} metalness={0.6} wireframe={false} />
      </mesh>
      <mesh>
        <boxGeometry args={[0.72, 0.72, 0.72]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.6} />
      </mesh>
    </group>
  );
}

function GitModel({ color }: { color: string }) {
  const nodes: [number, number, number][] = [
    [0, -0.25, 0],
    [0, 0.12, 0],
    [-0.38, 0.38, 0],
    [0.38, 0.38, 0],
    [0, 0.62, 0],
  ];
  return (
    <group position={[0, 0.1, 0]} rotation={[0, -0.3, 0]}>
      <Line points={[[0, -0.25, 0], [0, 0.12, 0], [0, 0.62, 0]]} color={color} lineWidth={2} />
      <Line points={[[0, 0.12, 0], [-0.38, 0.38, 0]]} color="#6C9EFF" lineWidth={2} />
      <Line points={[[0, 0.12, 0], [0.38, 0.38, 0]]} color="#A78BFA" lineWidth={2} />
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshBasicMaterial color={i === 2 ? '#6C9EFF' : i === 3 ? '#A78BFA' : color} />
        </mesh>
      ))}
    </group>
  );
}

function InteractiveNode({ node, index, selected, onSelect, reducedMotion }: NodeVisualProps) {
  const [hovered, setHovered] = useState(false);
  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (!groupRef.current) return;
    const targetY = selected ? 0.2 : hovered ? 0.12 : 0;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.12);
  });

  // Spread positions in a 3D workbench layout
  const positions: [number, number, number][] = [
    [-2.5, 0.5, 0.8],
    [2.5, 0.5, 0.8],
    [-2.7, -1.1, -1.2],
    [2.7, -1.1, -1.2],
    [0, -1.4, -2.2],
  ];
  const pos = positions[index] || node.position;

  return (
    <group position={pos}>
      <Float speed={reducedMotion ? 0 : 1.3} floatIntensity={reducedMotion ? 0 : 0.25}>
        <group ref={groupRef}>
          <group
            onClick={(e) => {
              e.stopPropagation();
              onSelect(node.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = 'auto';
            }}
          >
            <StationBase color={node.color} selected={selected || hovered} />
            {node.id === 'editor' && <EditorModel color={node.color} />}
            {node.id === 'ai' && <AIModel color={node.color} selected={selected} />}
            {node.id === 'database' && <DatabaseModel color={node.color} />}
            {node.id === 'api' && <APIModel color={node.color} />}
            {node.id === 'git' && <GitModel color={node.color} />}
          </group>

          {/* Label plate */}
          <mesh position={[0, -0.72, 0.6]} rotation={[-0.25, 0, 0]}>
            <planeGeometry args={[1.5, 0.28]} />
            <meshBasicMaterial color={selected ? node.color : '#151821'} transparent opacity={0.9} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

function ArchitectureConnections() {
  // Lines connecting stations to API hub in the center
  const hub: [number, number, number] = [0, -0.2, -0.3];
  const targets: [number, number, number][] = [
    [-2.5, 0.5, 0.8],
    [2.5, 0.5, 0.8],
    [-2.7, -1.1, -1.2],
    [2.7, -1.1, -1.2],
    [0, -1.4, -2.2],
  ];
  return (
    <group>
      {targets.map((t, i) => (
        <Line
          key={i}
          points={[t, hub]}
          color={workspaceNodes[i]?.color || '#6C9EFF'}
          transparent
          opacity={0.25}
          lineWidth={1}
          dashed
          dashSize={0.15}
          gapSize={0.12}
        />
      ))}
      {/* Central orchestration hub */}
      <mesh position={hub}>
        <sphereGeometry args={[0.14, 16, 16]} />
        <meshBasicMaterial color="#6C9EFF" />
      </mesh>
    </group>
  );
}

interface InteractiveWorkspace3DProps {
  selectedId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}

export default function InteractiveWorkspace3D({
  selectedId,
  onSelect,
  reducedMotion,
}: InteractiveWorkspace3DProps) {
  if (!isWebGLAvailable()) return null;

  return (
    <div className="w-full h-[380px] sm:h-[440px] rounded-t-2xl bg-[#08090D] relative">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 3.4, 8.6], fov: 42 }}
        onPointerMissed={() => {}}
        gl={{ antialias: true, alpha: false }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[0, 5, 4]} intensity={12} color="#6C9EFF" />
        <pointLight position={[-5, 2, 2]} intensity={8} color="#A78BFA" />
        <Stars radius={40} depth={20} count={700} factor={2} saturation={0} fade speed={0.3} />
        <ArchitectureConnections />
        {workspaceNodes.map((node, i) => (
          <InteractiveNode
            key={node.id}
            node={node}
            index={i}
            selected={selectedId === node.id}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        ))}
      </Canvas>
      <div className="absolute bottom-3 left-4 font-mono text-[10px] text-text-secondary pointer-events-none">
        Click a 3D station or select below to inspect workflow
      </div>
    </div>
  );
}
