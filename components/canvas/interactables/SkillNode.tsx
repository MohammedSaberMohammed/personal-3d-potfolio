'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { THREE_COLORS } from '@/lib/constants';
import type { InteractableConfig } from '@/data/types';

interface SkillNodeProps {
  config: InteractableConfig;
  proficiency: number;
}

/**
 * Renders a floating skill sphere marker for skill groups in The Mainframe.
 * Sphere size and glow intensity scale with proficiency. An orbiting wireframe ring
 * provides visual motion.
 */
export default function SkillNode({ config, proficiency }: SkillNodeProps) {
  const ringRef = useRef<THREE.Mesh>(null!);
  const radius = 0.2 + proficiency * 0.05;
  const intensity = 0.2 + proficiency * 0.06;

  useFrame(({ clock }) => {
    if (!ringRef.current) return;
    const t = clock.getElapsedTime();
    ringRef.current.rotation.x = t * 0.8;
    ringRef.current.rotation.z = t * 0.5;
  });

  const [x, y, z] = config.position;

  return (
    <group position={[x, y, z]}>
      {/* Core sphere */}
      <mesh>
        <sphereGeometry args={[radius, 24, 24]} />
        <meshStandardMaterial
          color={THREE_COLORS.NEON_CYAN}
          emissive={THREE_COLORS.NEON_CYAN}
          emissiveIntensity={intensity}
          toneMapped={false}
        />
      </mesh>

      {/* Orbiting wireframe ring */}
      <mesh ref={ringRef}>
        <torusGeometry args={[radius + 0.2, 0.02, 8, 32]} />
        <meshBasicMaterial color={THREE_COLORS.NEON_CYAN} wireframe />
      </mesh>
    </group>
  );
}
