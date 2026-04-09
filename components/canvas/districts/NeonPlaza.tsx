'use client';

import { THREE_COLORS } from '@/lib/constants';
import { districts } from '@/data/districts';
import * as THREE from 'three';

/**
 * NeonPlaza -- Central hub district.
 *
 * A large flat platform with a few tall emissive box buildings
 * accented in neon purple. Serves as the spawn area and connecting
 * point between all other districts.
 *
 * Placeholder geometry -- will be replaced with GLB models later.
 */
export function NeonPlaza() {
  const district = districts.find((d) => d.id === 'neon-plaza')!;
  const { bounds } = district;
  const centerX = (bounds.min[0] + bounds.max[0]) / 2;
  const centerZ = (bounds.min[1] + bounds.max[1]) / 2;
  const sizeX = bounds.max[0] - bounds.min[0];
  const sizeZ = bounds.max[1] - bounds.min[1];

  const purpleEmissive = new THREE.Color(THREE_COLORS.NEON_CYAN);
  const surfaceColor = new THREE.Color(THREE_COLORS.SURFACE);

  return (
    <group name="neon-plaza">
      {/* Ground platform */}
      <group>
        <mesh position={[centerX, -0.1, centerZ]} receiveShadow>
          <boxGeometry args={[sizeX, 0.2, sizeZ]} />
          <meshStandardMaterial color={surfaceColor} />
        </mesh>
      </group>

      {/* Central monument pillar */}
      <group>
        <mesh position={[0, 3, 0]}>
          <boxGeometry args={[2, 6, 2]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={purpleEmissive}
            emissiveIntensity={0.6}
          />
        </mesh>
      </group>

      {/* Building A -- northwest */}
      <group>
        <mesh position={[-5, 2, 5]}>
          <boxGeometry args={[3, 4, 2]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={purpleEmissive}
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Building B -- southeast */}
      <group>
        <mesh position={[5, 1.5, -5]}>
          <boxGeometry args={[2, 3, 3]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={purpleEmissive}
            emissiveIntensity={0.3}
          />
        </mesh>
      </group>

      {/* Building C -- northeast accent */}
      <group>
        <mesh position={[6, 2.5, 4]}>
          <boxGeometry args={[1.5, 5, 1.5]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={purpleEmissive}
            emissiveIntensity={0.5}
          />
        </mesh>
      </group>

      {/* Purple accent point light */}
      <pointLight
        position={[0, 6, 0]}
        color={THREE_COLORS.NEON_CYAN}
        intensity={8}
        distance={20}
        decay={2}
      />
    </group>
  );
}
