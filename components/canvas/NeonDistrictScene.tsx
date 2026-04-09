'use client';

/**
 * Simplified 3D background — clean grid + subtle particles + fog.
 * Not distracting. Complements scroll content.
 */

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { CityGround } from './CityGround';
import { DataParticles } from './effects/DataParticles';
import { PostFX } from './effects/PostFX';
import { THREE_COLORS } from '@/lib/constants';

function SceneContent() {
  return (
    <>
      {/* Soft ambient lighting */}
      <ambientLight color={0x0a1628} intensity={0.5} />
      <pointLight
        color={THREE_COLORS.NEON_CYAN}
        intensity={0.4}
        distance={60}
        position={[0, 10, 0]}
      />

      {/* Clean grid ground */}
      <CityGround />

      {/* Subtle floating particles */}
      <DataParticles />

      {/* Post-processing (bloom for glow) */}
      <PostFX />

      {/* Fog for depth fade */}
      <fog attach="fog" args={[THREE_COLORS.VOID, 20, 60]} />
    </>
  );
}

export function NeonDistrictScene() {
  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 8, 15], fov: 60, near: 0.1, far: 200 }}
      gl={{
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
      }}
      onCreated={(state) => {
        state.gl.setClearColor(THREE_COLORS.VOID);
      }}
    >
      <Suspense fallback={null}>
        <SceneContent />
      </Suspense>
    </Canvas>
  );
}
