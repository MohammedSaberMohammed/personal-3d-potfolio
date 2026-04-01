/**
 * PlanetNode.tsx
 *
 * Interactive 3D planet mesh representing a portfolio project.
 * Uses a custom ShaderMaterial (createPlanetMaterial) for rim-glow on hover.
 * GSAP tweens the uHovered uniform for a smooth transition.
 * Clicking opens the project modal via the Zustand store.
 *
 * LOD: swaps to low-poly (8 seg) sphere when camera distance > 20 units.
 * Both meshes share the same material instance, assigned imperatively via useLayoutEffect
 * to avoid R3F reconciler errors caused by attaching the same <primitive> twice.
 *
 * Keyboard: visually-hidden Html button for screen-reader / keyboard access (T065/T066).
 *
 * Props:
 *   project: Project — the project data to visualise
 *   position: [number, number, number] — world-space placement
 *
 * Constitution reference: Art II §2.5 (canvas↔UI via Zustand only),
 * Art III §3.1 (no direct DOM manipulation except cursor), Art IV §4.2.
 */

'use client';

import { useRef, useState, useMemo, useEffect, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, Html } from '@react-three/drei';
import gsap from 'gsap';
import type { ThreeEvent } from '@react-three/fiber';
import type { Project } from '@/data/types';
import { createPlanetMaterial } from '@/lib/materials';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// LOD distance threshold in world units (squared for perf)
const LOD_DISTANCE_SQ = 400; // 20 units

// ─── Component ───────────────────────────────────────────────────────────────

interface PlanetNodeProps {
  project: Project;
  position: [number, number, number];
}

export default function PlanetNode({ project, position }: PlanetNodeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const highPolyRef = useRef<THREE.Mesh>(null);
  const lowPolyRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { camera } = useThree();

  const selectProject = usePortfolioStore((s) => s.selectProject);

  // Create material once — never recreated on re-render
  const material = useMemo(() => createPlanetMaterial(project.planetColor), [project.planetColor]);

  // Assign the shared material to both meshes imperatively.
  // Using <primitive object={material}> in TWO places simultaneously causes
  // an R3F reconciler error — the same primitive cannot have two owners.
  useLayoutEffect(() => {
    if (highPolyRef.current) highPolyRef.current.material = material;
    if (lowPolyRef.current) lowPolyRef.current.material = material;
  }, [material]);

  // Dispose material on unmount
  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  // Precompute world position vector for distance checks
  const worldPos = useMemo(
    () => new THREE.Vector3(...position),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [position[0], position[1], position[2]]
  );

  // Self-rotation + LOD swap each frame
  useFrame((_state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.003 * delta;
    }
    // LOD: high-poly when close, low-poly when far
    const distSq = camera.position.distanceToSquared(worldPos);
    const isNear = distSq < LOD_DISTANCE_SQ;
    if (highPolyRef.current) highPolyRef.current.visible = isNear;
    if (lowPolyRef.current) lowPolyRef.current.visible = !isNear;
  });

  function handlePointerOver(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    setHovered(true);
    // Signal cursor interactivity — CursorGlow reads this; fallback for non-custom-cursor devices
    if (document.body.style.cursor !== 'none') document.body.style.cursor = 'pointer';
    document.body.dataset.planetHovered = 'true';
    gsap.to(material.uniforms['uHovered'], { value: 1.0, duration: 0.25, ease: 'power2.out' });
    if (groupRef.current) {
      gsap.to(groupRef.current.scale, {
        x: 1.15,
        y: 1.15,
        z: 1.15,
        duration: 0.3,
        ease: 'back.out(1.5)',
      });
    }
  }

  function handlePointerOut(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    setHovered(false);
    if (document.body.style.cursor !== 'none') document.body.style.cursor = 'default';
    delete document.body.dataset.planetHovered;
    gsap.to(material.uniforms['uHovered'], { value: 0.0, duration: 0.25, ease: 'power2.out' });
    if (groupRef.current) {
      gsap.to(groupRef.current.scale, {
        x: 1.0,
        y: 1.0,
        z: 1.0,
        duration: 0.25,
        ease: 'power2.out',
      });
    }
  }

  function handleClick(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    selectProject(project.slug);
  }

  return (
    <group position={position}>
      {/* Rotation group — both LOD meshes rotate together */}
      <group ref={groupRef}>
        {/* High-poly sphere — shown when camera is close */}
        <mesh
          ref={highPolyRef}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[project.planetScale, 32, 32]} />
        </mesh>

        {/* Low-poly sphere — shown when camera is far (LOD) */}
        <mesh
          ref={lowPolyRef}
          visible={false}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[project.planetScale, 8, 8]} />
        </mesh>
      </group>

      {/* Visually-hidden keyboard-accessible button (T065, T066) */}
      <Html position={[0, 0, 0]}>
        <button
          type="button"
          aria-label={`Open project: ${project.name} — ${project.tagline}`}
          tabIndex={0}
          onClick={() => selectProject(project.slug)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              selectProject(project.slug);
            }
          }}
          style={{
            position: 'absolute',
            width: '1px',
            height: '1px',
            padding: 0,
            margin: '-1px',
            overflow: 'hidden',
            clip: 'rect(0,0,0,0)',
            whiteSpace: 'nowrap',
            border: 0,
            background: 'none',
            cursor: 'default',
          }}
        />
      </Html>

      {/* Hover label */}
      {hovered && (
        <Text
          position={[0, project.planetScale + 0.8, 0]}
          fontSize={0.5}
          color="#e2e8f0"
          anchorX="center"
          anchorY="bottom"
        >
          {project.name}
        </Text>
      )}
    </group>
  );
}
