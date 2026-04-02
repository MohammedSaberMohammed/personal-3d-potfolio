'use client';

/**
 * Universe.tsx — R3F Canvas root for the Wireframe Gallery.
 *
 * Scene architecture:
 *   Layer 1: Background (PerspectiveGrid + DataDust)
 *   Layer 2: Gallery (InfiniteConveyor → SpecimenBox → WireframeSculpture)
 *             or Detail (ProjectDetailOrbit) when isInDetailView
 *   Layer 3: Post-processing (PostFX)
 *
 * Canvas is FIXED in the background (z-index: 0).
 * All canvas components communicate with UI only via Zustand store.
 * Per constitution Art II §2.5, Art III §3.1.
 */

import { Suspense, lazy } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS, SCENE, THREE_COLORS } from '@/lib/constants';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// Lazy-loaded scene components (added phase by phase)
const PerspectiveGrid = lazy(() => import('./PerspectiveGrid'));
const DataDust = lazy(() => import('./DataDust'));
const InfiniteConveyor = lazy(() => import('./InfiniteConveyor'));
const ProjectDetailOrbit = lazy(() => import('./ProjectDetailOrbit'));
const PostFX = lazy(() => import('./PostFX'));
const DiveController = lazy(() => import('./DiveController'));

interface UniverseProps {
  /** 0–1 progress of entrance sequence (drives PerspectiveGrid draw-in) */
  entranceProgress?: number;
}

export default function Universe({ entranceProgress = 1 }: UniverseProps) {
  const setPostFXEnabled = usePortfolioStore((s) => s.setPostFXEnabled);
  const postFXEnabled = usePortfolioStore((s) => s.postFXEnabled);
  const isInDetailView = usePortfolioStore((s) => s.isInDetailView);

  return (
    <Canvas
      frameloop="demand"
      camera={{
        fov: SCENE.CAMERA_FOV,
        near: SCENE.CAMERA_NEAR,
        far: SCENE.CAMERA_FAR,
        position: [0, 0, 0],
      }}
      gl={{
        antialias: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ background: COLORS.BG_DEEP }}
    >
      {/* Depth fog — fades distant geometry into the void */}
      <fog attach="fog" args={[THREE_COLORS.BG_DEEP, 150, 400]} />

      {/* Minimal ambient lighting — wireframe edges glow via shaders, not lights */}
      <ambientLight color="#ffffff" intensity={0.12} />
      <directionalLight
        color="#ffffff"
        intensity={0.3}
        position={[10, 20, 10]}
        castShadow={false}
      />

      {/* ── Layer 1: Background ── */}
      <Suspense fallback={null}>
        <PerspectiveGrid entranceProgress={entranceProgress} />
      </Suspense>
      <Suspense fallback={null}>
        <DataDust count={200} scrollVelocity={0} />
      </Suspense>

      {/* ── Layer 2: Gallery or Detail ── */}
      {!isInDetailView && (
        <Suspense fallback={null}>
          <InfiniteConveyor />
        </Suspense>
      )}
      {isInDetailView && (
        <Suspense fallback={null}>
          <ProjectDetailOrbit />
        </Suspense>
      )}

      {/* ── Layer 3: Post-processing ── */}
      {postFXEnabled && (
        <Suspense fallback={null}>
          <PostFX />
        </Suspense>
      )}

      {/* ── Dive / Exit controller (reads pendingDiveIndex/pendingExit from store) ── */}
      <Suspense fallback={null}>
        <DiveController />
      </Suspense>

      {/* Performance monitor — auto-disables PostFX when fps < 30 */}
      <PerformanceMonitor
        onDecline={() => setPostFXEnabled(false)}
        onIncline={() => setPostFXEnabled(true)}
        flipflops={3}
        threshold={0.75}
      />
    </Canvas>
  );
}
