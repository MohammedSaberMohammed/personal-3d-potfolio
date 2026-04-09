'use client';

import { THREE_COLORS } from '@/lib/constants';
import { districts } from '@/data/districts';
import * as THREE from 'three';

/**
 * TheSignalTower -- Communication tower district (south, z = -10 to -28).
 *
 * A tall tower structure built from stacked boxes with a glowing
 * amber beacon at the top. Contains contact and CV download terminals.
 *
 * Placeholder geometry -- will be replaced with GLB models later.
 */
export function TheSignalTower() {
  const district = districts.find((d) => d.id === 'the-signal-tower')!;
  const { bounds, interactables } = district;
  const centerX = (bounds.min[0] + bounds.max[0]) / 2;
  const centerZ = (bounds.min[1] + bounds.max[1]) / 2;
  const sizeX = bounds.max[0] - bounds.min[0];
  const sizeZ = bounds.max[1] - bounds.min[1];

  const amberEmissive = new THREE.Color(THREE_COLORS.NEON_AMBER);
  const surfaceColor = new THREE.Color(THREE_COLORS.SURFACE);

  /** Tower segments: [width, height, depth, yOffset] stacked upward */
  const towerSegments: [number, number, number, number][] = [
    [4, 3, 4, 1.5], // base
    [3, 3, 3, 4.5], // mid-lower
    [2, 3, 2, 7.5], // mid-upper
    [1, 2, 1, 10], // spire
  ];

  return (
    <group name="the-signal-tower">
      {/* Ground platform */}
      <group>
        <mesh position={[centerX, -0.1, centerZ]} receiveShadow>
          <boxGeometry args={[sizeX, 0.2, sizeZ]} />
          <meshStandardMaterial color={surfaceColor} />
        </mesh>
      </group>

      {/* Tower -- stacked box segments */}
      <group>
        {towerSegments.map(([w, h, d, y], i) => (
          <mesh key={`seg-${i}`} position={[0, y, -19]}>
            <boxGeometry args={[w, h, d]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={amberEmissive}
              emissiveIntensity={0.15 + i * 0.15}
            />
          </mesh>
        ))}
      </group>

      {/* Glowing amber beacon at top */}
      <mesh position={[0, 12, -19]}>
        <sphereGeometry args={[0.6, 16, 16]} />
        <meshStandardMaterial
          color={amberEmissive}
          emissive={amberEmissive}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>

      {/* Terminal markers at interactable positions */}
      {interactables.map((item) => (
        <group key={item.id} position={item.position}>
          <mesh position={[0, 0.5, 0]}>
            <boxGeometry args={[0.8, 1, 0.8]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={amberEmissive}
              emissiveIntensity={0.8}
            />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.6, 0.6, 0.1, 8]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={amberEmissive}
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Amber beacon point light */}
      <pointLight
        position={[0, 13, -19]}
        color={THREE_COLORS.NEON_AMBER}
        intensity={12}
        distance={30}
        decay={2}
      />
    </group>
  );
}
