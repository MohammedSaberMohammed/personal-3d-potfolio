/**
 * ContactScene.tsx
 *
 * Renders the "docking station" geometry for the contact section of the portfolio.
 * Composed of a hexagonal platform, a central glowing column, a landing pad ring,
 * and three cyan point lights evenly distributed around the perimeter.
 * The entire group rotates slowly to suggest an active, welcoming station.
 *
 * Props: none
 *
 * Constitution reference: Art III §3.1 (canvas layer, display-only),
 * Art IV §4.2 (scene geometry, contact section at [0, -8, 0]),
 * Art VI §6.4 (named constants for colors).
 */

'use client';

import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

// ─── Constants ────────────────────────────────────────────────────────────────

/** World-space position of the docking station (from camera path spec) */
const STATION_POSITION: [number, number, number] = [0, -8, 0];

/** Corner light radius from station centre */
const LIGHT_RING_RADIUS = 6;

/** Height of corner lights above the platform */
const LIGHT_HEIGHT = 2;

/** Three corner lights at 120° intervals */
const CORNER_LIGHT_ANGLES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3] as const;

// ─── Component ───────────────────────────────────────────────────────────────

export default function ContactScene() {
  const stationGroupRef = useRef<THREE.Group>(null);

  // Slow constant rotation of the entire docking station
  useFrame((_state, delta) => {
    if (stationGroupRef.current) {
      stationGroupRef.current.rotation.y += 0.001 * delta;
    }
  });

  return (
    <group position={STATION_POSITION}>
      <group ref={stationGroupRef}>
        {/* Hexagonal platform */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[8, 8, 0.3, 6]} />
          <meshStandardMaterial color="#0d1420" roughness={0.8} metalness={0.2} />
        </mesh>

        {/* Central glowing column */}
        <mesh position={[0, 2, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 4, 8]} />
          <meshStandardMaterial
            color="#1a2a3a"
            emissive="#00d4ff"
            emissiveIntensity={0.4}
            roughness={0.3}
            metalness={0.7}
          />
        </mesh>

        {/* Landing pad ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]}>
          <torusGeometry args={[3, 0.1, 8, 32]} />
          <meshStandardMaterial
            color="#00d4ff"
            emissive="#00d4ff"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Corner point lights — 120° intervals around radius 6, height 2 */}
        {CORNER_LIGHT_ANGLES.map((angle, i) => (
          <pointLight
            key={i}
            position={[
              Math.sin(angle) * LIGHT_RING_RADIUS,
              LIGHT_HEIGHT,
              Math.cos(angle) * LIGHT_RING_RADIUS,
            ]}
            color="#00d4ff"
            intensity={2}
            distance={20}
            decay={2}
          />
        ))}
      </group>
    </group>
  );
}
