'use client';

/**
 * Universe.tsx — R3F Canvas root (canvas layer only).
 *
 * Contains ONLY the <Canvas> and its 3D scene children.
 * No UI imports, no Tailwind, no Framer Motion — per constitution Art II §2.5 / Art III §3.1.
 *
 * UI orchestration (loading screen, modals, overlays) lives in
 * components/ui/PortfolioShell.tsx which wraps this component.
 *
 * FrameloopController (inside Canvas) watches scrollProgress and calls
 * invalidate() when frameloop is "demand" so scroll-driven animations
 * still render correctly while saving GPU/battery when idle.
 */

import { useMemo, lazy, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE, ORBIT_RADII } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// Data
import { experience } from '@/data/experience';
import { projects } from '@/data/projects';
import { skillGroups } from '@/data/skills';
import { achievements } from '@/data/achievements';

// Always-loaded canvas components (visible in hero + throughout scroll)
import Galaxy from './Galaxy';
import SunCore from './SunCore';
import HeroParticles from './HeroParticles';
import CameraRig from './CameraRig';
import OrbitRing from './OrbitRing';
import PlanetNode from './PlanetNode';

// Lazily loaded canvas components — only needed when those sections scroll into view
const AchievementMarker = lazy(() => import('./AchievementMarker'));
const SkillsNebula = lazy(() => import('./SkillsNebula'));
const ContactScene = lazy(() => import('./ContactScene'));

/**
 * Compute world-space [x, y, z] positions for each project planet.
 * Projects on the same orbital ring are distributed at equal angular intervals.
 */
function computePlanetPositions(
  expList: typeof experience,
  projList: typeof projects
): Map<string, [number, number, number]> {
  const eraToOrbit = new Map<string, 0 | 1 | 2 | 3>();
  for (const exp of expList) {
    eraToOrbit.set(exp.id, exp.orbitIndex);
  }

  const byEra = new Map<string, typeof projects>();
  for (const proj of projList) {
    if (!byEra.has(proj.eraId)) byEra.set(proj.eraId, []);
    byEra.get(proj.eraId)!.push(proj);
  }

  const positions = new Map<string, [number, number, number]>();
  for (const [eraId, eraProjects] of Array.from(byEra)) {
    const orbitIndex = eraToOrbit.get(eraId) ?? 0;
    const radius = ORBIT_RADII[orbitIndex];
    eraProjects.forEach((proj, idx) => {
      const angle = (idx / eraProjects.length) * Math.PI * 2 + Math.PI / 6;
      positions.set(proj.slug, [radius * Math.cos(angle), 0, radius * Math.sin(angle)]);
    });
  }
  return positions;
}

/** Fixed world-space positions for the 6 achievement markers */
const ACHIEVEMENT_POSITIONS: [number, number, number][] = [
  [28, 6, 4],
  [22, 9, -12],
  [16, 11, 18],
  [-24, 5, 16],
  [-16, 8, -20],
  [10, 13, -28],
];

export default function Universe() {
  const reducedMotion = useReducedMotion();

  const planetPositions = useMemo(() => computePlanetPositions(experience, projects), []);

  return (
    <Canvas
      frameloop="always"
      camera={{
        fov: SCENE.CAMERA_FOV,
        near: SCENE.CAMERA_NEAR,
        far: SCENE.CAMERA_FAR,
        position: [0, 2, 18],
      }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.4,
        outputColorSpace: THREE.SRGBColorSpace,
      }}
      style={{ background: '#080c14' }}
    >
      {/* Atmospheric depth fog — near objects crisp, distant stars fade naturally */}
      <fog attach="fog" args={['#080c14', 60, 240]} />

      {/* Three-point lighting setup per constitution Art IV §4.5 */}
      <ambientLight color="#0a1628" intensity={0.5} />
      <directionalLight
        color="#fff5e0"
        intensity={1.5}
        position={[10, 20, 10]}
        castShadow={false}
      />
      <pointLight color="#00d4ff" intensity={2} position={[-10, 5, 10]} />

      {/* ── Hero Section ──────────────────────────────────── */}
      <Galaxy />
      <SunCore />
      <HeroParticles isActive skipAnimation={reducedMotion} />

      {/* ── Timeline Section — 4 orbital rings ───────────── */}
      {experience.map((exp) => (
        <OrbitRing key={exp.id} experience={exp} />
      ))}

      {/* ── Projects Section — 6 planet nodes ───────────── */}
      {projects.map((proj) => {
        const pos = planetPositions.get(proj.slug) ?? [0, 0, 0];
        return <PlanetNode key={proj.slug} project={proj} position={pos} />;
      })}

      {/* ── Achievement Markers (lazy — mid-scene) ───────── */}
      <Suspense fallback={null}>
        {achievements.map((ach, idx) => (
          <AchievementMarker
            key={ach.id}
            achievement={ach}
            position={ACHIEVEMENT_POSITIONS[idx] ?? [0, 5, 0]}
          />
        ))}
      </Suspense>

      {/* ── Skills Nebula (lazy — loaded when skills section nears) */}
      <Suspense fallback={null}>
        <SkillsNebula skills={skillGroups} />
      </Suspense>

      {/* ── Contact Section (lazy — loaded when contact section nears) */}
      <Suspense fallback={null}>
        <ContactScene />
      </Suspense>

      <CameraRig />
    </Canvas>
  );
}
