'use client';

/**
 * HeroOrb.tsx — Active Theory-style hero geometry.
 *
 * Renders:
 * 1. IcosahedronGeometry(2.5, 1) as edge lines — white, opacity 0.5
 * 2. Inner dark fill — IcosahedronGeometry(2.3, 1), opacity 0.06
 * 3. Single subtle white point light
 *
 * Scroll-driven: fully visible at scrollProgress=0, fades to 0 by 0.15.
 * This creates the effect of "leaving the orb behind" as the user scrolls.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function HeroOrb() {
  const edgesRef = useRef<THREE.LineSegments>(null);
  const fillRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);

  const outerEdges = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(2.5, 1);
    return new THREE.EdgesGeometry(geo);
  }, []);

  const outerMat = useMemo(
    () =>
      new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.5,
      }),
    []
  );

  const fillGeo = useMemo(() => new THREE.IcosahedronGeometry(2.3, 1), []);
  const fillMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: '#000000',
        transparent: true,
        opacity: 0.06,
        side: THREE.FrontSide,
        depthWrite: false,
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scrollProgress = usePortfolioStore.getState().scrollProgress;

    // Fade out as scroll increases — gone by t=0.15
    const visibility = Math.max(0, 1 - scrollProgress / 0.15);

    if (edgesRef.current) {
      edgesRef.current.rotation.y = t * 0.12;
      edgesRef.current.rotation.x = t * 0.07;
      const s = 1.0 + Math.sin(t * 0.5) * 0.03;
      edgesRef.current.scale.setScalar(s);
      (edgesRef.current.material as THREE.LineBasicMaterial).opacity = 0.5 * visibility;
    }

    if (fillRef.current) {
      fillRef.current.rotation.y = t * 0.12;
      fillRef.current.rotation.x = t * 0.07;
      const s = 1.0 + Math.sin(t * 0.5) * 0.03;
      fillRef.current.scale.setScalar(s);
    }

    if (groupRef.current) {
      groupRef.current.visible = visibility > 0.01;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Wireframe edge outline */}
      <lineSegments ref={edgesRef} geometry={outerEdges} material={outerMat} />

      {/* Dark fill to add depth */}
      <mesh ref={fillRef} geometry={fillGeo} material={fillMat} />

      {/* Subtle white key light */}
      <pointLight color="#ffffff" intensity={0.6} distance={25} />
    </group>
  );
}
