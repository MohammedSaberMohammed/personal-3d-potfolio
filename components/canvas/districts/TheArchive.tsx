'use client';

import { THREE_COLORS } from '@/lib/constants';
import { districts } from '@/data/districts';
import * as THREE from 'three';

/**
 * TheArchive -- Data corridor district (north, z = 10 to 30).
 *
 * A corridor of 4 tall thin glowing pillars placed at the
 * interactable positions from the archive district data, flanked
 * by low wall-like structures to create a corridor feel.
 *
 * Placeholder geometry -- will be replaced with GLB models later.
 */
export function TheArchive() {
  const district = districts.find((d) => d.id === 'the-archive')!;
  const { bounds, interactables } = district;
  const centerX = (bounds.min[0] + bounds.max[0]) / 2;
  const centerZ = (bounds.min[1] + bounds.max[1]) / 2;
  const sizeX = bounds.max[0] - bounds.min[0];
  const sizeZ = bounds.max[1] - bounds.min[1];

  const cyanEmissive = new THREE.Color(THREE_COLORS.NEON_CYAN);
  const surfaceColor = new THREE.Color(THREE_COLORS.SURFACE);

  return (
    <group name="the-archive">
      {/* Ground platform */}
      <group>
        <mesh position={[centerX, -0.1, centerZ]} receiveShadow>
          <boxGeometry args={[sizeX, 0.2, sizeZ]} />
          <meshStandardMaterial color={surfaceColor} />
        </mesh>
      </group>

      {/* Left corridor wall */}
      <group>
        <mesh position={[-7, 1, centerZ]}>
          <boxGeometry args={[1, 2, sizeZ]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={cyanEmissive}
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Right corridor wall */}
      <group>
        <mesh position={[7, 1, centerZ]}>
          <boxGeometry args={[1, 2, sizeZ]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={cyanEmissive}
            emissiveIntensity={0.1}
          />
        </mesh>
      </group>

      {/* Data pillars at interactable positions */}
      {interactables.map((item) => (
        <group key={item.id}>
          {/* Tall glowing pillar */}
          <group>
            <mesh position={[item.position[0], 4, item.position[2]]}>
              <boxGeometry args={[0.8, 8, 0.8]} />
              <meshStandardMaterial
                color={cyanEmissive}
                emissive={cyanEmissive}
                emissiveIntensity={1.2}
                toneMapped={false}
              />
            </mesh>
          </group>

          {/* Base ring */}
          <mesh position={[item.position[0], 0.05, item.position[2]]}>
            <cylinderGeometry args={[0.8, 0.8, 0.1, 16]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={cyanEmissive}
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      ))}

      {/* Corridor accent light */}
      <pointLight
        position={[centerX, 6, centerZ]}
        color={THREE_COLORS.NEON_CYAN}
        intensity={6}
        distance={25}
        decay={2}
      />
    </group>
  );
}
