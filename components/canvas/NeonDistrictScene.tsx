'use client';

/**
 * Neon District 3D background scene.
 *
 * Composed of:
 *   - Distant procedural skyline (parallax depth, color-tinted per section)
 *   - Particle rain
 *   - Floating data dust
 *   - Per-section fog color/density animation (driven by useUIStore)
 *   - Subtle ambient + key light that re-tint per active section
 *   - PostFX pipeline (bloom, vignette, chromatic aberration)
 *
 * Per V4 spec: each section has its own atmospheric mood. Rather than
 * mounting/unmounting district modules, we keep one unified scene and
 * crossfade colors via useFrame.
 *
 * Constitution Art III §3.1 — canvas reads from Zustand only via
 * useFrame; no React component hooks inside the canvas tree.
 */

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CityGround } from './CityGround';
import { DataParticles } from './effects/DataParticles';
import { RainSystem } from './effects/RainSystem';
import { PostFX } from './effects/PostFX';
import SkylineSilhouette from './SkylineSilhouette';
import { THREE_COLORS, SECTION_COLORS_3D } from '@/lib/constants';
import { useUIStore } from '@/store/useUIStore';

/** Per-section fog ranges (near, far). Sharp/clear sections have larger far. */
const SECTION_FOG: { near: number; far: number }[] = [
  { near: 18, far: 60 }, // Plaza — light low
  { near: 14, far: 48 }, // Forge — denser warm
  { near: 12, far: 42 }, // Archive — deep purple
  { near: 30, far: 90 }, // Mainframe — clear technical
  { near: 40, far: 120 }, // Signal Tower — expansive
];

const TMP_FOG_TARGET = new THREE.Color();
const TMP_LIGHT_TARGET = new THREE.Color();

/**
 * Drives fog + light color/intensity per active section.
 * Lives inside <Canvas> so it can use useFrame.
 */
function SceneAtmosphereDriver() {
  const fogColorRef = useRef(new THREE.Color(THREE_COLORS.VOID));
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const keyLightRef = useRef<THREE.PointLight>(null);
  const fogNearRef = useRef(SECTION_FOG[0].near);
  const fogFarRef = useRef(SECTION_FOG[0].far);

  useFrame(({ scene }) => {
    const activeSection = useUIStore.getState().activeSection;
    const targetColor = SECTION_COLORS_3D[activeSection] ?? SECTION_COLORS_3D[0];
    const fogSpec = SECTION_FOG[activeSection] ?? SECTION_FOG[0];

    // Lerp fog color toward a darkened version of section color
    TMP_FOG_TARGET.set(targetColor).multiplyScalar(0.06);
    TMP_FOG_TARGET.r += 0.01;
    TMP_FOG_TARGET.g += 0.01;
    TMP_FOG_TARGET.b += 0.04;
    fogColorRef.current.lerp(TMP_FOG_TARGET, 0.02);

    // Lerp fog ranges
    fogNearRef.current += (fogSpec.near - fogNearRef.current) * 0.03;
    fogFarRef.current += (fogSpec.far - fogFarRef.current) * 0.03;

    if (scene.fog && scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(fogColorRef.current);
      scene.fog.near = fogNearRef.current;
      scene.fog.far = fogFarRef.current;
    }

    // Tint key light toward section color
    if (keyLightRef.current) {
      TMP_LIGHT_TARGET.set(targetColor);
      keyLightRef.current.color.lerp(TMP_LIGHT_TARGET, 0.03);
    }
    if (ambientRef.current) {
      TMP_LIGHT_TARGET.set(targetColor).multiplyScalar(0.15);
      ambientRef.current.color.lerp(TMP_LIGHT_TARGET, 0.02);
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef} color={0x0a1628} intensity={0.55} />
      <pointLight
        ref={keyLightRef}
        color={THREE_COLORS.NEON_CYAN}
        intensity={0.6}
        distance={70}
        position={[0, 12, 0]}
      />
    </>
  );
}

function SceneContent() {
  return (
    <>
      <SceneAtmosphereDriver />

      {/* Distant skyline silhouette — parallax depth */}
      <SkylineSilhouette />

      {/* Ground grid */}
      <CityGround />

      {/* Atmospherics */}
      <DataParticles />
      <RainSystem />

      {/* Post-processing */}
      <PostFX />

      {/* Initial fog — driver above will animate it */}
      <fog attach="fog" args={[THREE_COLORS.VOID, 18, 60]} />
    </>
  );
}

export function NeonDistrictScene() {
  return (
    <Canvas
      frameloop="always"
      camera={{ position: [0, 8, 18], fov: 60, near: 0.1, far: 200 }}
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
