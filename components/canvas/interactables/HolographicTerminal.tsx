'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THREE_COLORS } from '@/lib/constants';
import type { InteractableConfig } from '@/data/types';

interface HolographicTerminalProps {
  config: InteractableConfig;
}

/**
 * Renders a glowing holographic terminal marker for project entries in The Forge.
 * A floating neon cyan box with a pedestal base and gentle hover animation.
 */
export default function HolographicTerminal({ config }: HolographicTerminalProps) {
  const groupRef = useRef<THREE.Group>(null!);
  const baseY = config.position[1];

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.position.y = baseY + Math.sin(t * 1.5) * 0.1;
  });

  const [x, , z] = config.position;

  return (
    <group position={[x, baseY, z]}>
      {/* Floating screen */}
      <group ref={groupRef}>
        <mesh position={[0, 1.2, 0]}>
          <boxGeometry args={[0.6, 0.8, 0.1]} />
          <meshStandardMaterial
            color={THREE_COLORS.NEON_CYAN}
            emissive={THREE_COLORS.NEON_CYAN}
            emissiveIntensity={0.8}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Base pedestal */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.2, 0.25, 0.3, 8]} />
        <meshStandardMaterial
          color={THREE_COLORS.SURFACE}
          emissive={THREE_COLORS.NEON_CYAN}
          emissiveIntensity={0.2}
        />
      </mesh>
    </group>
  );
}
