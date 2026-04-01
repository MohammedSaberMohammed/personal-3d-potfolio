'use client';

/**
 * Central glowing identity orb — "The Sun Core".
 * Represents Mohammed's identity at the center of The Code Universe.
 * Uses custom plasma shader (core.frag.glsl) animated via useFrame.
 * Per constitution Art IV §4.1, Art IV §4.5.
 */

import { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { createCoreMaterial } from '@/lib/materials';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * SunCore — the central glowing orb at the origin of the scene.
 * Animates the uTime uniform each frame for plasma motion.
 */
export default function SunCore() {
  const meshRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  // Create material inside component with useMemo so it can be properly disposed
  const coreMaterial = useMemo(() => createCoreMaterial(), []);

  // Dispose material on unmount to prevent memory leaks
  useEffect(
    () => () => {
      coreMaterial.dispose();
    },
    [coreMaterial]
  );

  useFrame(({ clock }, delta) => {
    if (coreMaterial.uniforms.uTime) {
      coreMaterial.uniforms.uTime.value = clock.getElapsedTime();
    }
    // Frame-rate-independent rotation; paused when reduced motion is preferred
    if (meshRef.current && !reducedMotion) {
      meshRef.current.rotation.y += 0.4 * delta;
      meshRef.current.rotation.x += 0.2 * delta;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Core sphere with plasma shader */}
      <Sphere ref={meshRef} args={[2.5, 64, 64]}>
        <primitive object={coreMaterial} attach="material" />
      </Sphere>

      {/* Outer glow halo */}
      <Sphere args={[3.2, 32, 32]}>
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Floating corona sparkles — give the sun life */}
      <Sparkles count={50} size={2.5} scale={10} speed={0.3} opacity={0.55} color="#00d4ff" />

      {/* Point light emanating from core */}
      <pointLight color="#00d4ff" intensity={3} distance={60} decay={2} />
      <pointLight color="#7c3aed" intensity={1.5} distance={40} decay={2} />
    </group>
  );
}
