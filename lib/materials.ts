/**
 * Simple Three.js material factories for the Active Theory wireframe aesthetic.
 * No custom shaders — uses built-in Three.js materials only.
 * Per plan.md Phase 1.
 */

import * as THREE from 'three';

// ─── Wireframe Material ──────────────────────────────────────────────────────

/**
 * Wireframe mesh material (renders triangles as lines).
 * Use for solid geometry rendered in wireframe mode.
 */
export function createWireframeMaterial(
  color: string | number = '#ffffff',
  opacity = 1
): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    wireframe: true,
    transparent: opacity < 1,
    opacity,
  });
}

// ─── Edge Material ───────────────────────────────────────────────────────────

/**
 * Line material for EdgesGeometry outlines.
 * Use with <lineSegments> + EdgesGeometry for clean edge rendering.
 */
export function createEdgeMaterial(
  color: string | number = '#ffffff',
  opacity = 1
): THREE.LineBasicMaterial {
  return new THREE.LineBasicMaterial({
    color,
    transparent: opacity < 1,
    opacity,
  });
}

// ─── Glass (Dark Fill) Material ──────────────────────────────────────────────

/**
 * Semi-transparent dark fill material.
 * Use as inner fill for wireframe geometry to add depth without occluding edges.
 */
export function createGlassMaterial(
  color: string | number = '#000000',
  opacity = 0.08
): THREE.MeshBasicMaterial {
  return new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.FrontSide,
    depthWrite: false,
  });
}
