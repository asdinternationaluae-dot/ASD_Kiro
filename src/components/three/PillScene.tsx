'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

const ACCENT_MAP = {
  brand: { primary: '#0054A8', secondary: '#EFF6FF', glow: '#3F87E0' },
  leaf: { primary: '#24783C', secondary: '#EEF8F1', glow: '#3DA45E' },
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
      <mesh position={[0, 0.55, 0]}>
        <capsuleGeometry args={[0.55, 0.55, 16, 24]} />
        <meshStandardMaterial
          color={colors.primary}
          emissive={colors.primary}
          emissiveIntensity={0.18}
          metalness={0.55}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0, -0.55, 0]}>
        <capsuleGeometry args={[0.55, 0.55, 16, 24]} />
        <meshStandardMaterial
          color={colors.secondary}
          emissive="#FFFFFF"
          emissiveIntensity={0.05}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.02, 8, 48]} />
        <meshStandardMaterial
          color={colors.glow}
          emissive={colors.glow}
          emissiveIntensity={0.7}
        />
      </mesh>
    </group>
  );
}

export default function PillScene({ accent = 'brand' }: { accent?: Accent }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.2], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.1} color="#FFFFFF" />
      <pointLight position={[-3, -2, 3]} intensity={0.55} color="#3DA45E" />
      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.8}>
        <Capsule accent={accent} />
      </Float>
      <Environment preset="city" />
    </Canvas>
  );
}
