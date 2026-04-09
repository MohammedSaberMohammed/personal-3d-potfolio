'use client';

/**
 * City ground plane with custom grid shader.
 * Neon cyan grid lines on void black surface.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { ShaderMaterial, DoubleSide, Color } from 'three';
import gridVertShader from '@/lib/shaders/grid.vert.glsl';
import gridFragShader from '@/lib/shaders/grid.frag.glsl';
import { COLORS } from '@/lib/constants';

export function CityGround() {
  const materialRef = useRef<ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new Color(COLORS.NEON_CYAN) },
      uFadeDistance: { value: 40.0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <planeGeometry args={[100, 100, 1, 1]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={gridVertShader}
        fragmentShader={gridFragShader}
        uniforms={uniforms}
        transparent
        side={DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}
