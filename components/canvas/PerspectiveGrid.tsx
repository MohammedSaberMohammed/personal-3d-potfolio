'use client';

/**
 * PerspectiveGrid — faint 3D perspective grid converging at a vanishing point.
 *
 * Two grid families:
 *   1. Radial lines: run from the near plane (z=0) toward the vanishing point
 *   2. Cross-lines: perpendicular segments at regular Z intervals, fading with depth
 *
 * Entrance animation: uEntranceProgress (0→1) reveals lines progressively from
 * the near plane outward toward the vanishing point.
 *
 * Per spec: "faint 1px hand-plotted 3D grid converging at a vanishing point;
 * fades with distance (opacity = 1/d²)".
 */

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PerspectiveGridProps {
  vanishingPointZ?: number;
  maxOpacity?: number;
  entranceProgress?: number;
}

const VERT = /* glsl */ `
  varying float vDepth;
  void main() {
    // Normalized depth 0 (near) → 1 (vanishing point)
    vDepth = clamp(abs(position.z) / 200.0, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FRAG = /* glsl */ `
  varying float vDepth;
  uniform float uEntranceProgress;
  uniform float uMaxOpacity;

  void main() {
    // Reveal from near plane outward as entrance progresses
    if (vDepth > uEntranceProgress) discard;

    // Opacity fades with depth squared (inverse-square law approximation)
    float fade = 1.0 - vDepth;
    float opacity = uMaxOpacity * fade * fade;
    gl_FragColor = vec4(0.08, 0.08, 0.16, opacity);
  }
`;

export default function PerspectiveGrid({
  vanishingPointZ = -200,
  maxOpacity = 0.25,
  entranceProgress = 1,
}: PerspectiveGridProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null!);

  // Build grid geometry once
  const geometry = useMemo(() => {
    const positions: number[] = [];
    const NEAR_Z = 0;
    const FAR_Z = vanishingPointZ;

    // ── Radial lines (along Z, fanning from centre) ──────────────────────────
    // Horizontal spread
    const SPREAD_X = 12;
    const SPREAD_Y = 7;
    const RADIAL_X = 10; // number of lines per axis
    const RADIAL_Y = 6;

    for (let i = 0; i <= RADIAL_X; i++) {
      const x = -SPREAD_X + (2 * SPREAD_X * i) / RADIAL_X;
      // Each radial line: near plane → vanishing point
      positions.push(x, 0, NEAR_Z, 0, 0, FAR_Z);
    }
    for (let i = 0; i <= RADIAL_Y; i++) {
      const y = -SPREAD_Y + (2 * SPREAD_Y * i) / RADIAL_Y;
      positions.push(0, y, NEAR_Z, 0, y, FAR_Z);
    }

    // ── Cross-lines (perpendicular to Z, at depth intervals) ─────────────────
    const CROSS_COUNT = 20;
    for (let i = 1; i <= CROSS_COUNT; i++) {
      const t = i / CROSS_COUNT; // 0=near, 1=far
      const z = FAR_Z * t;
      const w = SPREAD_X * (1 - t * 0.8); // width narrows toward vanishing point
      const h = SPREAD_Y * (1 - t * 0.8);
      // Horizontal cross-line
      positions.push(-w, 0, z, w, 0, z);
      // Vertical cross-line (on the wall)
      positions.push(0, -h, z, 0, h, z);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geo;
  }, [vanishingPointZ]);

  // Update entrance progress uniform each frame
  useFrame(() => {
    if (matRef.current) {
      matRef.current.uniforms.uEntranceProgress.value = entranceProgress;
    }
  });

  return (
    <lineSegments geometry={geometry}>
      <shaderMaterial
        ref={matRef}
        vertexShader={VERT}
        fragmentShader={FRAG}
        uniforms={{
          uEntranceProgress: { value: entranceProgress },
          uMaxOpacity: { value: maxOpacity },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  );
}
