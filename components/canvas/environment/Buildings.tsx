'use client';

import { useRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { THREE_COLORS } from '@/lib/constants';

const BUILDING_COUNT = 35;
const EDGE_COLOR = 0x0a0a1a;
const WIREFRAME_COLORS = [THREE_COLORS.NEON_CYAN, THREE_COLORS.NEON_CYAN];

interface BuildingData {
  position: THREE.Vector3;
  width: number;
  depth: number;
  height: number;
}

function randomEdgeCoord(): number {
  const band = Math.random() < 0.5 ? [-35, -28] : [28, 35];
  return THREE.MathUtils.randFloat(band[0], band[1]);
}

export default function Buildings() {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const buildings = useMemo<BuildingData[]>(() => {
    const arr: BuildingData[] = [];
    for (let i = 0; i < BUILDING_COUNT; i++) {
      const placeOnX = Math.random() < 0.5;
      const x = placeOnX ? randomEdgeCoord() : THREE.MathUtils.randFloat(-35, 35);
      const z = placeOnX ? THREE.MathUtils.randFloat(-35, 35) : randomEdgeCoord();
      const h = THREE.MathUtils.randFloat(3, 12);
      const w = THREE.MathUtils.randFloat(1, 3);
      const d = THREE.MathUtils.randFloat(1, 3);
      arr.push({ position: new THREE.Vector3(x, h / 2, z), width: w, depth: d, height: h });
    }
    return arr;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    buildings.forEach((b, i) => {
      dummy.position.copy(b.position);
      dummy.scale.set(b.width, b.height, b.depth);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [buildings]);

  const wireframeBuildings = useMemo(() => {
    return buildings.filter((_, i) => i % 5 === 0);
  }, [buildings]);

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, BUILDING_COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={EDGE_COLOR} roughness={0.9} />
      </instancedMesh>

      {wireframeBuildings.map((b, i) => (
        <lineSegments key={i} position={b.position}>
          <edgesGeometry args={[new THREE.BoxGeometry(b.width, b.height, b.depth)]} />
          <lineBasicMaterial
            color={WIREFRAME_COLORS[i % WIREFRAME_COLORS.length]}
            transparent
            opacity={0.25}
          />
        </lineSegments>
      ))}
    </group>
  );
}
