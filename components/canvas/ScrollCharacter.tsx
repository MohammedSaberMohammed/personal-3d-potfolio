'use client';

/**
 * Scroll-driven character that walks along a spline through the districts.
 *
 * Reads `scrollProgress` from useUIStore each frame and positions a simple
 * placeholder mesh (cyan body/head + magenta direction indicator) on a
 * CatmullRomCurve3.  Replaces the physics-based CharacterController for
 * the scroll-driven variant of the portfolio.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useUIStore } from '@/store/useUIStore';
import { THREE_COLORS } from '@/lib/constants';

/** Spline control points — one per district. */
const PATH_POINTS: [number, number, number][] = [
  [0, 0, 0], // neon-plaza
  [-15, 0, 0], // the-forge
  [0, 0, 15], // the-archive
  [15, 0, 0], // the-mainframe
  [0, 0, -15], // the-signal-tower
];

export function ScrollCharacter() {
  const groupRef = useRef<THREE.Group>(null);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        PATH_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        'centripetal',
        0.5
      ),
    []
  );

  // Pre-allocated vectors to avoid GC pressure in the render loop.
  const _position = useMemo(() => new THREE.Vector3(), []);
  const _tangent = useMemo(() => new THREE.Vector3(), []);
  const _lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;

    const progress = useUIStore.getState().scrollProgress;
    const t = THREE.MathUtils.clamp(progress, 0, 1);

    // Position on the curve
    curve.getPointAt(t, _position);
    group.position.copy(_position);
    // Lift slightly above ground
    group.position.y += 0.8;

    // Face forward along the tangent
    curve.getTangentAt(t, _tangent);
    _lookTarget.copy(group.position).add(_tangent);
    group.lookAt(_lookTarget);
  });

  return (
    <group ref={groupRef}>
      {/* Body — cyan box */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.6, 1.2, 0.4]} />
        <meshStandardMaterial
          color={THREE_COLORS.NEON_CYAN}
          emissive={THREE_COLORS.NEON_CYAN}
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Head — cyan box */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.4, 0.4, 0.4]} />
        <meshStandardMaterial
          color={THREE_COLORS.NEON_CYAN}
          emissive={THREE_COLORS.NEON_CYAN}
          emissiveIntensity={0.4}
        />
      </mesh>

      {/* Direction indicator — magenta wedge in front */}
      <mesh position={[0, 0, -0.35]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.15, 0.3, 4]} />
        <meshStandardMaterial
          color={THREE_COLORS.NEON_MAGENTA}
          emissive={THREE_COLORS.NEON_MAGENTA}
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}
