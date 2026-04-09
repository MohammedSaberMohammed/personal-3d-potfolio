'use client';

import { THREE_COLORS } from '@/lib/constants';
import { districts } from '@/data/districts';
import * as THREE from 'three';

/**
 * TheForge -- Workshop district (west, x = -10 to -28).
 *
 * Several box buildings representing workshops plus 6 small glowing
 * terminal markers placed at the interactable positions from the
 * forge district data.
 *
 * Placeholder geometry -- will be replaced with GLB models later.
 */
export function TheForge() {
  const district = districts.find((d) => d.id === 'the-forge')!;
  const { bounds, interactables } = district;
  const centerX = (bounds.min[0] + bounds.max[0]) / 2;
  const centerZ = (bounds.min[1] + bounds.max[1]) / 2;
  const sizeX = bounds.max[0] - bounds.min[0];
  const sizeZ = bounds.max[1] - bounds.min[1];

  const cyanEmissive = new THREE.Color(THREE_COLORS.NEON_CYAN);
  const surfaceColor = new THREE.Color(THREE_COLORS.SURFACE);

  return (
    <group name="the-forge">
      {/* Ground platform */}
      <group>
        <mesh position={[centerX, -0.1, centerZ]} receiveShadow>
          <boxGeometry args={[sizeX, 0.2, sizeZ]} />
          <meshStandardMaterial color={surfaceColor} />
        </mesh>
      </group>

      {/* Workshop building A */}
      <group>
        <mesh position={[-14, 1.5, 0]}>
          <boxGeometry args={[4, 3, 3]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={cyanEmissive}
            emissiveIntensity={0.15}
          />
        </mesh>
      </group>

      {/* Workshop building B */}
      <group>
        <mesh position={[-22, 2, 0]}>
          <boxGeometry args={[3, 4, 4]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={cyanEmissive}
            emissiveIntensity={0.15}
          />
        </mesh>
      </group>

      {/* Workshop building C */}
      <group>
        <mesh position={[-18, 1, -6]}>
          <boxGeometry args={[2, 2, 2]} />
          <meshStandardMaterial
            color={surfaceColor}
            emissive={cyanEmissive}
            emissiveIntensity={0.2}
          />
        </mesh>
      </group>

      {/* Terminal markers at interactable positions */}
      {interactables.map((item) => (
        <group key={item.id} position={item.position}>
          {/* Glowing terminal box */}
          <mesh position={[0, 0.4, 0]}>
            <boxGeometry args={[0.6, 0.8, 0.6]} />
            <meshStandardMaterial
              color={cyanEmissive}
              emissive={cyanEmissive}
              emissiveIntensity={1.5}
              toneMapped={false}
            />
          </mesh>
          {/* Base pad */}
          <mesh position={[0, 0.05, 0]}>
            <cylinderGeometry args={[0.5, 0.5, 0.1, 8]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={cyanEmissive}
              emissiveIntensity={0.4}
            />
          </mesh>
        </group>
      ))}

      {/* Cyan accent point light */}
      <pointLight
        position={[centerX, 5, centerZ]}
        color={THREE_COLORS.NEON_CYAN}
        intensity={6}
        distance={25}
        decay={2}
      />
    </group>
  );
}
