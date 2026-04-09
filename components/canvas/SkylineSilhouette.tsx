'use client';

/**
 * Distant cyberpunk skyline silhouette.
 *
 * A procedural row of low-poly emissive boxes positioned far from the
 * camera. They sit in the background plane providing parallax depth
 * without obscuring the scrollable HTML content overlay.
 *
 * Implemented as a single InstancedMesh sharing one material so we can
 * crossfade emissive color toward the active section's hue in one place.
 *
 * Reads useUIStore directly inside useFrame so the canvas layer stays
 * isolated from React renders per Constitution Art III §3.1.
 */

import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useUIStore } from '@/store/useUIStore';
import { SECTION_COLORS_3D } from '@/lib/constants';

const BUILDING_COUNT = 32;

interface BuildingSpec {
  x: number;
  y: number;
  z: number;
  width: number;
  height: number;
  depth: number;
}

function generateBuildings(): BuildingSpec[] {
  const out: BuildingSpec[] = [];
  for (let i = 0; i < BUILDING_COUNT; i++) {
    const isFarRow = i % 2 === 0;
    const z = isFarRow ? -55 - Math.random() * 12 : -38 - Math.random() * 8;
    const x = -36 + (i / BUILDING_COUNT) * 72 + (Math.random() - 0.5) * 3;
    const height = 4 + Math.random() * (isFarRow ? 16 : 11);
    const width = 1.2 + Math.random() * 2.8;
    const depth = 1.2 + Math.random() * 1.8;
    out.push({ x, y: height / 2 - 1, z, width, height, depth });
  }
  return out;
}

const TARGET_COLOR = new THREE.Color();
const CURRENT_COLOR = new THREE.Color(SECTION_COLORS_3D[0]);
const TMP_MATRIX = new THREE.Matrix4();
const TMP_QUAT = new THREE.Quaternion();
const TMP_POS = new THREE.Vector3();
const TMP_SCALE = new THREE.Vector3();

export default function SkylineSilhouette() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const buildings = useMemo(() => generateBuildings(), []);

  // Seed instance matrices once
  useEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    buildings.forEach((b, i) => {
      TMP_POS.set(b.x, b.y, b.z);
      TMP_SCALE.set(b.width, b.height, b.depth);
      TMP_MATRIX.compose(TMP_POS, TMP_QUAT, TMP_SCALE);
      mesh.setMatrixAt(i, TMP_MATRIX);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [buildings]);

  useFrame((state) => {
    const activeSection = useUIStore.getState().activeSection;
    const target = SECTION_COLORS_3D[activeSection] ?? SECTION_COLORS_3D[0];
    TARGET_COLOR.set(target);
    CURRENT_COLOR.lerp(TARGET_COLOR, 0.025);

    const mesh = meshRef.current;
    if (mesh) {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissive.copy(CURRENT_COLOR);
    }

    if (groupRef.current) {
      const progress = useUIStore.getState().scrollProgress;
      groupRef.current.position.x = -progress * 6;
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
  });

  return (
    <group ref={groupRef} name="skyline-silhouette">
      <instancedMesh ref={meshRef} args={[undefined, undefined, BUILDING_COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={0x05050d}
          emissive={SECTION_COLORS_3D[0]}
          emissiveIntensity={0.45}
          roughness={0.9}
          metalness={0.4}
        />
      </instancedMesh>
    </group>
  );
}
