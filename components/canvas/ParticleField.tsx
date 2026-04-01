'use client';

/**
 * Ambient floating particle field.
 * Creates atmospheric depth with gently drifting particles throughout the scene.
 * Per tasks.md T033.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { PARTICLES } from '@/lib/constants';

const AMBIENT_COUNT = PARTICLES.AMBIENT_COUNT;

/**
 * ParticleField — ambient floating particles with gentle drift animation.
 */
export default function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, speeds, phases } = useMemo(() => {
    const positions = new Float32Array(AMBIENT_COUNT * 3);
    const speeds = new Float32Array(AMBIENT_COUNT);
    const phases = new Float32Array(AMBIENT_COUNT);

    for (let i = 0; i < AMBIENT_COUNT; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 120;
      positions[i3 + 1] = (Math.random() - 0.5) * 60;
      positions[i3 + 2] = (Math.random() - 0.5) * 80;
      speeds[i] = Math.random() * 0.003 + 0.001;
      phases[i] = Math.random() * Math.PI * 2;
    }

    return { positions, speeds, phases };
  }, []);

  const sizes = useMemo(() => {
    const arr = new Float32Array(AMBIENT_COUNT);
    for (let i = 0; i < AMBIENT_COUNT; i++) arr[i] = Math.random() * 1.5 + 0.5;
    return arr;
  }, []);

  const initialPositions = useMemo(() => new Float32Array(positions), [positions]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const t = clock.getElapsedTime();

    for (let i = 0; i < AMBIENT_COUNT; i++) {
      const i3 = i * 3;
      posAttr.setY(i, initialPositions[i3 + 1] + Math.sin(t * speeds[i] * 20 + phases[i]) * 2);
      posAttr.setX(i, initialPositions[i3] + Math.cos(t * speeds[i] * 15 + phases[i]) * 1.5);
    }
    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.3}
        color="#00d4ff"
        transparent
        opacity={0.15}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
