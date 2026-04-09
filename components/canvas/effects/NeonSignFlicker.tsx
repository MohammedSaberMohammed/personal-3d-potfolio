'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THREE_COLORS } from '@/lib/constants';

const NEON_PALETTE = [
  THREE_COLORS.NEON_CYAN,
  THREE_COLORS.NEON_MAGENTA,
  THREE_COLORS.NEON_CYAN,
  THREE_COLORS.NEON_AMBER,
];

const SIGN_COUNT = 7;

interface SignData {
  position: [number, number, number];
  color: number;
  phase: number;
  speed: number;
}

export default function NeonSignFlicker() {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  const signs = useMemo<SignData[]>(() => {
    return Array.from({ length: SIGN_COUNT }, () => ({
      position: [
        THREE.MathUtils.randFloat(-25, 25),
        THREE.MathUtils.randFloat(2, 5),
        THREE.MathUtils.randFloat(-25, 25),
      ] as [number, number, number],
      color: NEON_PALETTE[Math.floor(Math.random() * NEON_PALETTE.length)],
      phase: Math.random() * Math.PI * 2,
      speed: THREE.MathUtils.randFloat(2, 6),
    }));
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const s = signs[i];
      const flicker =
        Math.sin(t * s.speed + s.phase) * 0.4 +
        Math.sin(t * s.speed * 2.7 + s.phase * 1.3) * 0.3 +
        0.6;
      const intensity = Math.max(0.1, flicker);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = intensity * 2;
    });
  });

  return (
    <group>
      {signs.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
          position={s.position}
          scale={[THREE.MathUtils.randFloat(0.4, 1.2), 0.15, 0.05]}
        >
          <boxGeometry />
          <meshStandardMaterial
            color={s.color}
            emissive={s.color}
            emissiveIntensity={1}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}
