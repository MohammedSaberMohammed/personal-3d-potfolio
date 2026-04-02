'use client';

/**
 * WireframeSculpture — a wireframe geometry primitive with neon-line shader.
 *
 * Renders the wireframe (edges only) of a 3D primitive using a custom
 * ShaderMaterial with:
 * - 24fps quantized jitter (idle/hover states)
 * - Magnetic cursor pull via uCursorPos uniform
 * - Back-face edge dimming (0.2 opacity)
 * - Additive blending for neon glow in void
 *
 * Per T028, research.md Decision 1 (EdgesGeometry + ShaderMaterial).
 */

import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { ShapeType } from '@/data/types';
import { useWireframeState } from '@/hooks/useWireframeState';
import { WIREFRAME } from '@/lib/constants';

// Import shaders as raw strings
import vertSrc from '@/lib/shaders/wireframe.vert.glsl';
import fragSrc from '@/lib/shaders/wireframe.frag.glsl';

interface WireframeSculptureProps {
  shape: ShapeType;
  color: string;
  size: number;
  interactionMode?: 'idle' | 'hover' | 'clicked';
  onHoverChange?: (hovering: boolean) => void;
  onClick?: () => void;
  /** External glow override — GSAP can tween this ref for sculpture pulse effects */
  glowRef?: React.MutableRefObject<number>;
  /** When true, halves computed glow intensity for ghost-dim visited state */
  ghostMode?: boolean;
}

function createGeometry(shape: ShapeType, size: number): THREE.BufferGeometry {
  let geo: THREE.BufferGeometry;
  const s = size * 0.5;
  switch (shape) {
    case 'sphere':
      geo = new THREE.SphereGeometry(s, 8, 6);
      break;
    case 'tetrahedron':
      geo = new THREE.TetrahedronGeometry(s * 1.2);
      break;
    case 'torus':
      geo = new THREE.TorusGeometry(s * 0.8, s * 0.3, 6, 10);
      break;
    case 'octahedron':
      geo = new THREE.OctahedronGeometry(s * 1.1);
      break;
    case 'dodecahedron':
      geo = new THREE.DodecahedronGeometry(s);
      break;
    case 'icosahedron':
      geo = new THREE.IcosahedronGeometry(s * 1.1);
      break;
    case 'torusKnot':
      geo = new THREE.TorusKnotGeometry(s * 0.6, s * 0.2, 64, 8, 2, 3);
      break;
    case 'box':
    default:
      geo = new THREE.BoxGeometry(s * 2, s * 2, s * 2);
      break;
  }
  return new THREE.EdgesGeometry(geo);
}

function hexToRgbNorm(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) / 255, ((n >> 8) & 0xff) / 255, (n & 0xff) / 255];
}

export default function WireframeSculpture({
  shape,
  color,
  size,
  interactionMode,
  onHoverChange,
  onClick,
  glowRef,
  ghostMode,
}: WireframeSculptureProps) {
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const { mode, setMode } = useWireframeState();

  const edgesGeo = useMemo(() => createGeometry(shape, size), [shape, size]);
  const colorRgb = useMemo(() => hexToRgbNorm(color), [color]);

  // Sync uColor when color prop changes (uniforms object is created once at mount)
  useEffect(() => {
    if (matRef.current) {
      matRef.current.uniforms.uColor.value.set(...colorRgb);
    }
  }, [colorRgb]);

  useFrame(({ clock }) => {
    if (!matRef.current) return;
    const t = clock.getElapsedTime();
    matRef.current.uniforms.uTime.value = t;
    matRef.current.uniforms.uQuantizedTime.value =
      Math.floor(t * WIREFRAME.DRAFT_FPS) / WIREFRAME.DRAFT_FPS;

    const currentMode = interactionMode ?? mode;
    let computedGlow = 0.3;
    if (currentMode === 'idle') {
      matRef.current.uniforms.uJitterAmp.value = WIREFRAME.JITTER_AMP;
      matRef.current.uniforms.uJitterFreq.value = WIREFRAME.JITTER_IDLE_HZ;
      computedGlow = 0.3;
    } else if (currentMode === 'hover') {
      matRef.current.uniforms.uJitterAmp.value = WIREFRAME.JITTER_AMP * 2;
      matRef.current.uniforms.uJitterFreq.value = WIREFRAME.JITTER_HOVER_HZ;
      computedGlow = 0.8;
    } else {
      // clicked: straight lines
      matRef.current.uniforms.uJitterAmp.value = 0;
      matRef.current.uniforms.uJitterFreq.value = 0;
      computedGlow = 1.0;
    }

    // Ghost-dim: halve glow for visited specimens
    const effectiveGlow = ghostMode ? computedGlow * 0.5 : computedGlow;
    // External glowRef takes precedence (e.g., text hover pulse from ProjectDetailOrbit)
    matRef.current.uniforms.uGlowIntensity.value = glowRef ? glowRef.current : effectiveGlow;

    // Update cursor world position uniform
    const cursorPos = usePortfolioStore.getState().cursorWorldPosition;
    matRef.current.uniforms.uCursorPos.value.set(cursorPos.x, cursorPos.y, cursorPos.z);
  });

  return (
    <lineSegments
      geometry={edgesGeo}
      onPointerEnter={() => {
        onHoverChange?.(true);
        setMode('hover');
      }}
      onPointerLeave={() => {
        onHoverChange?.(false);
        setMode('idle');
      }}
      onClick={() => {
        setMode('clicked');
        onClick?.();
      }}
    >
      <shaderMaterial
        ref={matRef}
        vertexShader={vertSrc}
        fragmentShader={fragSrc}
        uniforms={{
          uTime: { value: 0 },
          uQuantizedTime: { value: 0 },
          uJitterAmp: { value: WIREFRAME.JITTER_AMP },
          uJitterFreq: { value: WIREFRAME.JITTER_IDLE_HZ },
          uGlowIntensity: { value: 0.3 },
          uCursorPos: { value: new THREE.Vector3() },
          uColor: { value: new THREE.Vector3(...colorRgb) },
          uRevealProgress: { value: 1.0 },
        }}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
      />
    </lineSegments>
  );
}
