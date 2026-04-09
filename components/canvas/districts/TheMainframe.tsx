'use client';

import { THREE_COLORS } from '@/lib/constants';
import { districts } from '@/data/districts';
import * as THREE from 'three';

/**
 * TheMainframe -- Server room district (east, x = 10 to 28).
 *
 * A grid of box "server rack" shapes with 7 floating sphere nodes
 * placed at the skill-node interactable positions from the mainframe
 * district data.
 *
 * Placeholder geometry -- will be replaced with GLB models later.
 */
export function TheMainframe() {
  const district = districts.find((d) => d.id === 'the-mainframe')!;
  const { bounds, interactables } = district;
  const centerX = (bounds.min[0] + bounds.max[0]) / 2;
  const centerZ = (bounds.min[1] + bounds.max[1]) / 2;
  const sizeX = bounds.max[0] - bounds.min[0];
  const sizeZ = bounds.max[1] - bounds.min[1];

  const purpleEmissive = new THREE.Color(THREE_COLORS.NEON_CYAN);
  const surfaceColor = new THREE.Color(THREE_COLORS.SURFACE);

  /** Server rack grid positions: 3x2 grid of tall thin boxes */
  const rackPositions: [number, number, number][] = [
    [12, 1.5, -5],
    [12, 1.5, 5],
    [18, 1.5, -5],
    [18, 1.5, 5],
    [24, 1.5, -5],
    [24, 1.5, 5],
  ];

  return (
    <group name="the-mainframe">
      {/* Ground platform */}
      <group>
        <mesh position={[centerX, -0.1, centerZ]} receiveShadow>
          <boxGeometry args={[sizeX, 0.2, sizeZ]} />
          <meshStandardMaterial color={surfaceColor} />
        </mesh>
      </group>

      {/* Server racks */}
      {rackPositions.map((pos, i) => (
        <group key={`rack-${i}`}>
          <mesh position={pos}>
            <boxGeometry args={[1, 3, 1.6]} />
            <meshStandardMaterial
              color={surfaceColor}
              emissive={purpleEmissive}
              emissiveIntensity={0.2}
            />
          </mesh>
        </group>
      ))}

      {/* Floating skill-node spheres at interactable positions */}
      {interactables.map((item) => (
        <group key={item.id} position={item.position}>
          {/* Glowing sphere */}
          <mesh>
            <sphereGeometry args={[0.4, 16, 16]} />
            <meshStandardMaterial
              color={purpleEmissive}
              emissive={purpleEmissive}
              emissiveIntensity={2}
              toneMapped={false}
            />
          </mesh>
          {/* Orbit ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.7, 0.03, 8, 32]} />
            <meshStandardMaterial
              color={purpleEmissive}
              emissive={purpleEmissive}
              emissiveIntensity={1}
              toneMapped={false}
            />
          </mesh>
        </group>
      ))}

      {/* Purple accent light */}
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
