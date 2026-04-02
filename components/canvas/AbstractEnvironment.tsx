'use client';

/**
 * AbstractEnvironment.tsx — Active Theory-style atmospheric 3D background.
 *
 * Renders multiple low-opacity wireframe shapes at different depths:
 * 1. Large icosahedron — background structure
 * 2. Mid-distance dodecahedron — secondary layer
 * 3. Small torus — subtle foreground accent
 * 4. 200 ambient particles (80 on mobile) — slow sinusoidal drift
 *
 * Scroll-reactive: rotation speed shifts subtly with scrollProgress.
 * All geometry is ultra-low opacity (0.03-0.08) — purely atmospheric.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const IS_TOUCH = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
const PARTICLE_COUNT = IS_TOUCH ? 80 : 200;

export default function AbstractEnvironment() {
  const icoRef = useRef<THREE.LineSegments>(null);
  const dodecRef = useRef<THREE.LineSegments>(null);
  const torusRef = useRef<THREE.LineSegments>(null);
  const particlesRef = useRef<THREE.Points>(null);

  // Background icosahedron edges
  const icoEdges = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(80, 1);
    return new THREE.EdgesGeometry(geo);
  }, []);

  const icoMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.06 }),
    []
  );

  // Mid-distance dodecahedron
  const dodecEdges = useMemo(() => {
    const geo = new THREE.DodecahedronGeometry(35, 0);
    return new THREE.EdgesGeometry(geo);
  }, []);

  const dodecMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.04 }),
    []
  );

  // Foreground torus accent
  const torusEdges = useMemo(() => {
    const geo = new THREE.TorusGeometry(12, 0.05, 6, 60);
    return new THREE.EdgesGeometry(geo);
  }, []);

  const torusMat = useMemo(
    () => new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.03 }),
    []
  );

  // Ambient particles
  const { positions, phases } = useMemo(() => {
    const pos = new Float32Array(PARTICLE_COUNT * 3);
    const ph = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 140;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 80;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 140;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, phases: ph };
  }, []);

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions.slice(), 3));
    return geo;
  }, [positions]);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: '#ffffff',
        size: 0.15,
        transparent: true,
        opacity: 0.05,
        sizeAttenuation: true,
      }),
    []
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    const scrollProgress = usePortfolioStore.getState().scrollProgress;

    // Scroll shifts rotation speed for each layer — subtle parallax feel
    const speedMod = 1 + scrollProgress * 0.5;

    if (icoRef.current) {
      icoRef.current.rotation.x = t * 0.012 * speedMod;
      icoRef.current.rotation.y = t * 0.008 * speedMod;
    }

    if (dodecRef.current) {
      dodecRef.current.rotation.y = t * 0.006 * speedMod;
      dodecRef.current.rotation.z = t * 0.004 * speedMod;
    }

    if (torusRef.current) {
      torusRef.current.rotation.x = Math.PI / 3 + t * 0.009 * speedMod;
      torusRef.current.rotation.y = t * 0.005 * speedMod;
    }

    // Particle drift
    if (particlesRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        posAttr.setY(i, positions[i * 3 + 1] + Math.sin(t * 0.3 + phases[i]) * 1.5);
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group>
      {/* Far background icosahedron */}
      <lineSegments ref={icoRef} geometry={icoEdges} material={icoMat} position={[0, -20, -60]} />

      {/* Mid-distance dodecahedron */}
      <lineSegments
        ref={dodecRef}
        geometry={dodecEdges}
        material={dodecMat}
        position={[30, 10, -40]}
      />

      {/* Torus accent — tilted for visual interest */}
      <lineSegments
        ref={torusRef}
        geometry={torusEdges}
        material={torusMat}
        position={[-20, -5, -20]}
      />

      {/* Ambient floating particles */}
      <points ref={particlesRef} geometry={particleGeo} material={particleMat} />
    </group>
  );
}
