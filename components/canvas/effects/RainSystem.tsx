'use client';

/**
 * Particle rain system — GPU-driven instanced points.
 * Particle count scales by performance tier.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import { Points as PointsType } from 'three';
import { useSettingsStore } from '@/store/useSettingsStore';
import { TIER_CONFIGS, THREE_COLORS } from '@/lib/constants';

export function RainSystem() {
  const tier = useSettingsStore((s) => s.performanceTier);
  const config = TIER_CONFIGS[tier];
  const count = config.rainParticles;
  const pointsRef = useRef<PointsType>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = Math.random() * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return pos;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current || count === 0) return;
    const posArray = pointsRef.current.geometry.attributes.position.array as Float32Array;

    for (let i = 0; i < count; i++) {
      // Fall speed with slight wind drift
      posArray[i * 3] += Math.sin(posArray[i * 3 + 1] * 0.1) * delta * 0.3;
      posArray[i * 3 + 1] -= delta * 12;

      // Reset to top when below ground
      if (posArray[i * 3 + 1] < -1) {
        posArray[i * 3] = (Math.random() - 0.5) * 60;
        posArray[i * 3 + 1] = 25 + Math.random() * 5;
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 60;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  if (count === 0) return null;

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={THREE_COLORS.NEON_CYAN}
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.4}
      />
    </Points>
  );
}
