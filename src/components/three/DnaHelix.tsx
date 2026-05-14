'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Hero 3D scene for ASD International.
 * - A double-helix DNA strand (cyan + mint base pairs)
 * - An orbiting molecule cluster
 * - Floating particles (drug molecules in suspension)
 *
 * Designed to be lightweight, GPU-friendly, and respect prefers-reduced-motion
 * (Canvas pauses animation via the parent CSS rules).
 */

const HELIX_HEIGHT = 6;
const HELIX_TURNS = 3;
const HELIX_RADIUS = 0.9;
const RUNGS = 36;

function Helix() {
  const group = useRef<THREE.Group>(null);

  useFrame((_, dt) => {
    if (group.current) {
      group.current.rotation.y += dt * 0.25;
    }
  });

  const rungs = useMemo(() => {
    const items = [] as Array<{
      a: [number, number, number];
      b: [number, number, number];
      mid: [number, number, number];
      key: number;
    }>;
    for (let i = 0; i < RUNGS; i++) {
      const t = i / (RUNGS - 1);
      const y = (t - 0.5) * HELIX_HEIGHT;
      const angle = t * Math.PI * 2 * HELIX_TURNS;
      const ax = Math.cos(angle) * HELIX_RADIUS;
      const az = Math.sin(angle) * HELIX_RADIUS;
      const bx = Math.cos(angle + Math.PI) * HELIX_RADIUS;
      const bz = Math.sin(angle + Math.PI) * HELIX_RADIUS;
      items.push({
        a: [ax, y, az],
        b: [bx, y, bz],
        mid: [(ax + bx) / 2, y, (az + bz) / 2],
        key: i,
      });
    }
    return items;
  }, []);

  return (
    <group ref={group} position={[0, 0, 0]}>
      {rungs.map((r, i) => {
        const len = Math.hypot(r.a[0] - r.b[0], r.a[2] - r.b[2]);
        const angleY = Math.atan2(r.b[2] - r.a[2], r.b[0] - r.a[0]);
        const isOdd = i % 2 === 0;
        return (
          <group key={r.key}>
            {/* Strand A node */}
            <mesh position={r.a}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial
                color="#1FCFFF"
                emissive="#1FCFFF"
                emissiveIntensity={0.6}
                roughness={0.2}
                metalness={0.5}
              />
            </mesh>
            {/* Strand B node */}
            <mesh position={r.b}>
              <sphereGeometry args={[0.09, 16, 16]} />
              <meshStandardMaterial
                color="#3DE6B0"
                emissive="#3DE6B0"
                emissiveIntensity={0.6}
                roughness={0.2}
                metalness={0.5}
              />
            </mesh>
            {/* Rung between them */}
            <mesh
              position={r.mid}
              rotation={[0, -angleY, Math.PI / 2]}
            >
              <cylinderGeometry args={[0.025, 0.025, len, 8]} />
              <meshStandardMaterial
                color={isOdd ? '#7EF4CE' : '#66E0FF'}
                emissive={isOdd ? '#3DE6B0' : '#1FCFFF'}
                emissiveIntensity={0.35}
                roughness={0.4}
                metalness={0.3}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Molecule({
  position,
  color,
  scale = 1,
}: {
  position: [number, number, number];
  color: string;
  scale?: number;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.3;
    ref.current.rotation.y = state.clock.elapsedTime * 0.5;
  });

  // Tetrahedral arrangement of atoms
  const atoms: [number, number, number][] = [
    [0, 0, 0],
    [0.6, 0.6, 0.6],
    [-0.6, -0.6, 0.6],
    [0.6, -0.6, -0.6],
    [-0.6, 0.6, -0.6],
  ];

  return (
    <group ref={ref} position={position} scale={scale}>
      {atoms.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[i === 0 ? 0.32 : 0.2, 24, 24]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.45}
            roughness={0.25}
            metalness={0.6}
          />
        </mesh>
      ))}
      {atoms.slice(1).map((p, i) => {
        const len = Math.hypot(p[0], p[1], p[2]);
        const dir = new THREE.Vector3(...p).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(0, 1, 0),
          dir
        );
        const mid: [number, number, number] = [p[0] / 2, p[1] / 2, p[2] / 2];
        return (
          <mesh key={`b-${i}`} position={mid} quaternion={q}>
            <cylinderGeometry args={[0.03, 0.03, len, 8]} />
            <meshStandardMaterial
              color="#B7FBE5"
              emissive="#7EF4CE"
              emissiveIntensity={0.2}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function Particles({ count = 80 }: { count?: number }) {
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  const ref = useRef<THREE.Points>(null);

  useFrame((_, dt) => {
    if (!ref.current) return;
    ref.current.rotation.y += dt * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#7EF4CE"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function DnaHelix() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7.5], fov: 45 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 4, 5]} intensity={1.0} color="#B3F0FF" />
      <pointLight position={[-4, -2, 4]} intensity={0.6} color="#3DE6B0" />
      <pointLight position={[4, 2, -4]} intensity={0.5} color="#1E4FCF" />

      <Float speed={1.2} rotationIntensity={0.4} floatIntensity={0.6}>
        <Helix />
      </Float>

      <Float speed={1.5} rotationIntensity={0.6} floatIntensity={1}>
        <Molecule position={[3.2, 1.6, -1]} color="#1FCFFF" scale={0.7} />
      </Float>

      <Float speed={1.8} rotationIntensity={0.6} floatIntensity={1.2}>
        <Molecule position={[-3.4, -1.4, -0.5]} color="#3DE6B0" scale={0.55} />
      </Float>

      <Particles count={70} />

      <Environment preset="night" />
    </Canvas>
  );
}
