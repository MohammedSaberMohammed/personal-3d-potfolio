/**
 * Shared Three.js ShaderMaterials for the 3D scene.
 * Loads GLSL shader files and exposes factory functions for each material.
 * Per plan.md and research.md R6.
 *
 * Note: GLSL files are imported as raw strings via raw-loader (configured in next.config.mjs).
 */

import * as THREE from 'three';
import coreFrag from './shaders/core.frag.glsl';
import planetVert from './shaders/planet.vert.glsl';
import planetFrag from './shaders/planet.frag.glsl';
import { THREE_COLORS } from '@/lib/constants';

// ─── Sun Core Material ───────────────────────────────────────────────────────

/**
 * Creates the animated plasma ShaderMaterial for the sun core.
 * Uniforms are updated each frame via useFrame in SunCore.tsx.
 */
export function createCoreMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        vUv = uv;
        vNormal = normalize(normalMatrix * normal);
        vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: coreFrag,
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: new THREE.Color(THREE_COLORS.ACCENT_CYAN) },
      uColor2: { value: new THREE.Color(THREE_COLORS.ACCENT_VIOLET) },
      uIntensity: { value: 1.2 },
    },
    transparent: false,
    side: THREE.FrontSide,
  });
}

// ─── Planet Material ─────────────────────────────────────────────────────────

/**
 * Creates the rim-glow ShaderMaterial for a planet node.
 * uHovered is animated by GSAP on hover state changes.
 *
 * @param baseColor - Planet's unique base color (hex string)
 */
export function createPlanetMaterial(baseColor: string): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    vertexShader: planetVert,
    fragmentShader: planetFrag,
    uniforms: {
      uBaseColor: { value: new THREE.Color(baseColor) },
      uRimColor: { value: new THREE.Color(THREE_COLORS.ACCENT_CYAN) },
      uRimPower: { value: 2.5 },
      uHovered: { value: 0 },
    },
    transparent: false,
    side: THREE.FrontSide,
  });
}
