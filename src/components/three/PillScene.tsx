'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * 3D capsule used inside featured product cards. Cheap (one mesh + lights).
 */

const ACCENT_MAP = {
  cyan: { primary: '#1FCFFF', secondary: '#0F1A33', glow: '#66E0FF' },
  mint: { primary: '#3DE6B0', secondary: '#0F1A33', glow: '#7EF4CE' },
  navy: { primary: '#3B6EE0', secondary: '#0B1020', glow: '#66E0FF' },
} as const;

type Accent = keyof typeof ACCENT_MAP;

function Capsule({ accent }: { accent: Accent }) {
  const ref = useRef<THREE.Group>(null);
  const colors = ACCENT_MAP[accent];

  useFrame((state, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.6;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.6) * 0.15;
  });

  return (
    <group ref={ref} rotation={[0, 0, Math.PI / 5]}>
      {/* Top half */}
      <mesh position={[0, 0.55, 0]}>
        <capsuleGeometry args={[0.55, 0.55, 16, 24]} />
        <meshStandardMaterial
          color={colors.primary}
          emissive={colors.primary}
          emissiveIntensity={0.35}
          metalness={0.6}
          roughness={0.25}
        />
      </mesh>
      {/* Bottom half */}
      <mesh position={[0, -0.55, 0]}>
        <capsuleGeometry args={[0.55, 0.55, 16, 24]} />
        <meshStandardMaterial
          color={colors.secondary}
          emissive={colors.glow}
          emissiveIntensity={0.12}
          metalness={0.7}
          roughness={0.3}
        />
      </mesh>
      {/* Equator ring */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.02, 8, 48]} />
        <meshStandardMaterial
          color={colors.glow}
          emissive={colors.glow}
          emissiveIntensity={0.9}
        />
      </mesh>
    </group>
  );
}

export default function PillScene({ accent = 'cyan' }: { accent?: Accent }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.4} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#E6FBFF" />
      <pointLight position={[-3, -2, 3]} intensity={0.6} color="#3DE6B0" />
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <Capsule accent={accent} />
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}
