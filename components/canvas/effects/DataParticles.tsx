'use client';

/**
 * Floating dust/data particles — ambient atmosphere.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { Points as PointsType } from 'three';
import { THREE_COLORS, PARTICLES } from '@/lib/constants';

export function DataParticles() {
  const pointsRef = useRef<PointsType>(null);
  const count = PARTICLES.DATA_DUST;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = Math.random() * 6 + 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 50;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.elapsedTime;
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      const baseY = ((i * 1234.5678) % 6) + 0.5;
      posArray[i * 3 + 1] = baseY + Math.sin(t * 0.3 + i * 0.5) * 0.3;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={THREE_COLORS.NEON_CYAN}
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        opacity={0.3}
      />
    </Points>
  );
}
