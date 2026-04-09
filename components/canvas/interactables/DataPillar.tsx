'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { InteractableConfig } from '@/data/types';

interface DataPillarProps {
  config: InteractableConfig;
  color: string;
}

/**
 * Renders a glowing data pillar marker for experience entries in The Archive.
 * A tall emissive cylinder with a flat disc base and subtle pulse animation.
 */
export default function DataPillar({ config, color }: DataPillarProps) {
  const matRef = useRef<THREE.MeshStandardMaterial>(null!);
  const parsedColor = new THREE.Color(color);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const t = clock.getElapsedTime();
    matRef.current.emissiveIntensity = 0.5 + Math.sin(t * 2) * 0.3;
  });

  const [x, y, z] = config.position;

  return (
    <group position={[x, y, z]}>
      {/* Tall pillar */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.15, 0.15, 3, 12]} />
        <meshStandardMaterial
          ref={matRef}
          color={parsedColor}
          emissive={parsedColor}
          emissiveIntensity={0.5}
          toneMapped={false}
        />
      </mesh>

      {/* Base disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <circleGeometry args={[0.4, 24]} />
        <meshStandardMaterial color={parsedColor} emissive={parsedColor} emissiveIntensity={0.3} />
      </mesh>
    </group>
  );
}
