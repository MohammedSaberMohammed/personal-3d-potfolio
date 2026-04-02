'use client';

/**
 * Universe.tsx — R3F Canvas root (background-only canvas layer).
 *
 * Active Theory scroll-driven architecture:
 * - This canvas is FIXED in the background (z-index: 0)
 * - HTML content sections scroll on top
 * - Contains ONLY: ScrollCameraRig, AbstractEnvironment, HeroOrb, PostFX
 * - NO content geometry (no orbit rings, project nodes, skill graphs, etc.)
 *
 * Constitution: Art II §2.5 — canvas↔UI communicate only via Zustand store.
 */

import { lazy, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { SCENE, COLORS } from '@/lib/constants';
import { usePortfolioStore } from '@/store/usePortfolioStore';

import ScrollCameraRig from './ScrollCameraRig';
import HeroOrb from './HeroOrb';
import PostFX from './PostFX';

const AbstractEnvironment = lazy(() => import('./AbstractEnvironment'));

export default function Universe() {
  const setPostFXEnabled = usePortfolioStore((s) => s.setPostFXEnabled);

  return (
    <Canvas
      frameloop="always"
      camera={{
        fov: SCENE.CAMERA_FOV,
        near: SCENE.CAMERA_NEAR,
        far: SCENE.CAMERA_FAR,
        position: [0, 2, 14],
      }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ background: COLORS.BG_DEEP }}
    >
      {/* Far fog — fades distant geometry into black */}
      <fog attach="fog" args={[COLORS.BG_DEEP, 150, 400]} />

      {/* Minimal white lighting */}
      <ambientLight color="#ffffff" intensity={0.12} />
      <directionalLight
        color="#ffffff"
        intensity={0.3}
        position={[10, 20, 10]}
        castShadow={false}
      />

      {/* ── Abstract Background (lazy) ── */}
      <Suspense fallback={null}>
        <AbstractEnvironment />
      </Suspense>

      {/* ── Hero Orb — fades as user scrolls away ── */}
      <HeroOrb />

      {/* ── Post-processing effects ── */}
      <PostFX />

      {/* PerformanceMonitor — auto-disables PostFX when FPS < 30 */}
      <PerformanceMonitor
        onDecline={() => setPostFXEnabled(false)}
        onIncline={() => setPostFXEnabled(true)}
        flipflops={3}
        threshold={0.75}
      />

      {/* ── Scroll-driven camera ── */}
      <ScrollCameraRig />
    </Canvas>
  );
}
