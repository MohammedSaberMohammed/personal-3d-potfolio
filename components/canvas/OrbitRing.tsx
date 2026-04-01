/**
 * OrbitRing.tsx
 *
 * Renders a single torus ring representing a work experience orbit lane.
 * The torus itself rotates slowly; labels remain stationary in world space.
 *
 * Props:
 *   experience: WorkExperience — the work experience data to visualise
 *
 * Constitution reference: Art III §3.1 (canvas/UI separation via Zustand),
 * Art IV §4.2 (orbit geometry constants), Art VI §6.4 (named constants).
 */

'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import type { WorkExperience } from '@/data/types';
import { ORBIT_RADII, ORBIT_SPEEDS, COLORS } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── Prominence Maps ──────────────────────────────────────────────────────────

const TUBE_RADIUS: Record<WorkExperience['prominence'], number> = {
  featured: 0.14,
  high: 0.1,
  medium: 0.08,
  low: 0.06,
};

const RING_COLOR: Record<WorkExperience['prominence'], string> = {
  featured: COLORS.ACCENT_CYAN,
  high: '#3b82f6',
  medium: '#2a4a7f',
  low: '#1e3a5f',
};

const EMISSIVE_INTENSITY: Record<WorkExperience['prominence'], number> = {
  featured: 1.0,
  high: 0.5,
  medium: 0.25,
  low: 0.1,
};

// ─── Component ───────────────────────────────────────────────────────────────

interface OrbitRingProps {
  experience: WorkExperience;
}

export default function OrbitRing({ experience }: OrbitRingProps) {
  const ringGroupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const { orbitIndex, prominence, organization, period } = experience;

  const radius = ORBIT_RADII[orbitIndex];
  const speed = ORBIT_SPEEDS[orbitIndex];
  const tubeRadius = TUBE_RADIUS[prominence];
  const ringColor = RING_COLOR[prominence];
  const emissiveIntensity = EMISSIVE_INTENSITY[prominence];

  const isFeatured = prominence === 'featured';
  const labelFontSize = isFeatured ? 0.55 : 0.4;
  const labelColor = isFeatured ? COLORS.ACCENT_CYAN : COLORS.TEXT_MUTED;

  const periodStr =
    period.end === 'present' ? `${period.start} – Present` : `${period.start} – ${period.end}`;

  // Rotate only the torus group, not the outer group that holds labels.
  // Paused when prefers-reduced-motion is active.
  useFrame((_state, delta) => {
    if (ringGroupRef.current && !reducedMotion) {
      ringGroupRef.current.rotation.y += speed * delta;
    }
  });

  return (
    <group>
      {/* Rotating torus */}
      <group ref={ringGroupRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, tubeRadius, 16, 120]} />
          <meshStandardMaterial
            color={ringColor}
            emissive={ringColor}
            emissiveIntensity={emissiveIntensity}
            roughness={0.4}
            metalness={0.6}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Soft glow corona — additive halo around featured/high rings */}
        {(prominence === 'featured' || prominence === 'high') && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[radius, tubeRadius * 3.5, 8, 120]} />
            <meshBasicMaterial
              color={ringColor}
              transparent
              opacity={prominence === 'featured' ? 0.08 : 0.04}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}
      </group>

      {/* Stationary labels — outside the rotating group */}
      <Text
        position={[radius + 2, 1.0, 0]}
        fontSize={labelFontSize}
        color={labelColor}
        anchorX="left"
        anchorY="middle"
      >
        {organization}
      </Text>

      <Text
        position={[radius + 2, 0.4, 0]}
        fontSize={0.3}
        color={COLORS.TEXT_MUTED}
        anchorX="left"
        anchorY="middle"
      >
        {periodStr}
      </Text>
    </group>
  );
}
