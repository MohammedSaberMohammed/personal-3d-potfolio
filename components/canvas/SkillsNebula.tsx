'use client';

/**
 * SkillsNebula.tsx
 *
 * Renders the skills section as a floating nebula cluster in 3D space.
 * Each SkillGroup forms its own sub-cluster with a label, individual skill names,
 * and a particle cloud rendered as a single InstancedMesh (1 draw call per cluster).
 *
 * Performance improvement over the previous implementation (98 individual meshes):
 * each ParticleCloud is now a single InstancedMesh regardless of particle count.
 *
 * Props:
 *   skills: SkillGroup[] — all skill group data from the portfolio
 *
 * Constitution reference: Art III §3.1 (canvas layer, display-only),
 * Art IV §4.2 (nebula zone at [-15, 12, 40]), Art VI §6.4 (named constants).
 */

import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { Float, Text } from '@react-three/drei';
import type { SkillGroup } from '@/data/types';

// ─── Constants ────────────────────────────────────────────────────────────────

/** World-space anchor for the entire nebula (from camera path spec) */
const NEBULA_ORIGIN: [number, number, number] = [-15, 12, 40];

/** Radial spread between group clusters */
const CLUSTER_SPREAD = 6;

/** Max skills rendered per group for GPU performance */
const MAX_SKILLS_PER_GROUP = 5;

// ─── Prominence Helpers ───────────────────────────────────────────────────────

type NebulaPosition = SkillGroup['nebulaPosition'];

const PROMINENCE_SCALE: Record<NebulaPosition, number> = {
  near: 1.0,
  mid: 0.8,
  far: 0.6,
};

const PROMINENCE_PARTICLE_COUNT: Record<NebulaPosition, number> = {
  near: 14,
  mid: 11,
  far: 8,
};

const PROMINENCE_CLUSTER_RADIUS: Record<NebulaPosition, number> = {
  near: 2.5,
  mid: 4.5,
  far: 7.0,
};

// ─── Deterministic Pseudo-Random ─────────────────────────────────────────────

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) & 0xffffffff;
    return (s >>> 0) / 0xffffffff;
  };
}

// ─── Particle Cloud (InstancedMesh) ──────────────────────────────────────────

interface ParticleCloudProps {
  color: string;
  count: number;
  spread: number;
  seed: number;
}

function ParticleCloud({ color, count, spread, seed }: ParticleCloudProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const geometry = useMemo(() => new THREE.SphereGeometry(0.08, 4, 4), []);
  useEffect(
    () => () => {
      geometry.dispose();
    },
    [geometry]
  );

  const positions = useMemo<[number, number, number][]>(() => {
    const r = seededRandom(seed);
    return Array.from({ length: count }, () => [
      (r() - 0.5) * spread * 2,
      (r() - 0.5) * spread * 2,
      (r() - 0.5) * spread * 2,
    ]);
  }, [count, spread, seed]);

  // Set instance transforms once on mount
  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();
    positions.forEach(([x, y, z], i) => {
      dummy.position.set(x, y, z);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <instancedMesh ref={meshRef} args={[geometry, undefined, count]}>
      <meshBasicMaterial color={color} transparent opacity={0.22} depthWrite={false} />
    </instancedMesh>
  );
}

// ─── Skill Group Cluster ──────────────────────────────────────────────────────

interface SkillGroupClusterProps {
  group: SkillGroup;
  clusterPosition: [number, number, number];
  index: number;
}

function SkillGroupCluster({ group, clusterPosition, index }: SkillGroupClusterProps) {
  const prominenceScale = PROMINENCE_SCALE[group.nebulaPosition];
  const particleCount = PROMINENCE_PARTICLE_COUNT[group.nebulaPosition];
  const particleSpread = PROMINENCE_CLUSTER_RADIUS[group.nebulaPosition];

  const labelFontSize = 0.6 * prominenceScale;
  const skillFontSize = 0.28 * prominenceScale;
  const visibleSkills = group.skills.slice(0, MAX_SKILLS_PER_GROUP);

  return (
    <group position={clusterPosition}>
      <Float speed={0.8} rotationIntensity={0} floatIntensity={0.4}>
        <Text
          fontSize={labelFontSize}
          color={group.color}
          fontWeight="bold"
          anchorX="center"
          anchorY="middle"
        >
          {group.name}
        </Text>

        {visibleSkills.map((skill, si) => {
          const angle = (si / visibleSkills.length) * Math.PI * 2;
          const coneRadius = 0.6 + si * 0.15;
          const yOffset = -0.7 - si * 0.4;
          const xOffset = Math.sin(angle) * coneRadius * 0.5;
          const zOffset = Math.cos(angle) * coneRadius * 0.3;

          return (
            <Text
              key={skill.name}
              position={[xOffset, yOffset, zOffset]}
              fontSize={skillFontSize}
              color={group.color}
              anchorX="center"
              anchorY="middle"
              fillOpacity={0.75}
            >
              {skill.name}
            </Text>
          );
        })}
      </Float>

      {/* Single InstancedMesh — 1 draw call for all particles in this cluster */}
      <ParticleCloud
        color={group.color}
        count={particleCount}
        spread={particleSpread}
        seed={index * 997 + 13}
      />
    </group>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

interface SkillsNebulaProps {
  skills: SkillGroup[];
}

export default function SkillsNebula({ skills }: SkillsNebulaProps) {
  const clusterPositions = useMemo<[number, number, number][]>(() => {
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    return skills.map((group, i) => {
      const t = i / Math.max(skills.length - 1, 1);
      const clusterRadius =
        group.nebulaPosition === 'near'
          ? CLUSTER_SPREAD * 0.6
          : group.nebulaPosition === 'mid'
            ? CLUSTER_SPREAD
            : CLUSTER_SPREAD * 1.4;

      const phi = Math.acos(1 - 2 * (t + 0.5 / skills.length));
      const theta = goldenAngle * i;

      return [
        clusterRadius * Math.sin(phi) * Math.cos(theta),
        clusterRadius * Math.cos(phi),
        clusterRadius * Math.sin(phi) * Math.sin(theta),
      ];
    });
  }, [skills]);

  return (
    <group position={NEBULA_ORIGIN}>
      {skills.map((group, i) => (
        <SkillGroupCluster
          key={group.id}
          group={group}
          clusterPosition={clusterPositions[i]}
          index={i}
        />
      ))}
    </group>
  );
}
