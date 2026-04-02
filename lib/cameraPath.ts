/**
 * Continuous scroll-driven camera path.
 *
 * Defines a CatmullRomCurve3 spline through 5 keyframes — one per section.
 * getCameraAtProgress(t) returns the interpolated {position, lookAt} at any
 * scroll progress t ∈ [0, 1].
 *
 * Active Theory architecture: camera follows scroll rather than snapping to
 * discrete section positions.
 */

import * as THREE from 'three';

// ─── Keyframes ────────────────────────────────────────────────────────────────

/**
 * Camera keyframes at t = 0, 0.25, 0.5, 0.75, 1.0
 * Positions and lookAt targets for each scroll waypoint.
 */
const POSITION_KEYFRAMES: [number, number, number][] = [
  [0, 2, 14], // t=0.00 — Hero: close to orb, eye level
  [8, 6, 20], // t=0.25 — Experience: pulled back and up
  [-6, 3, 18], // t=0.50 — Work: slight left swing
  [4, 8, 22], // t=0.75 — Skills: elevated viewpoint
  [0, 4, 16], // t=1.00 — Contact: center, medium depth
];

const LOOKAT_KEYFRAMES: [number, number, number][] = [
  [0, 0, 0], // Hero: looking at orb center
  [0, 0, 0], // Experience: still centered
  [-2, 0, 0], // Work: slight left offset
  [0, 2, 0], // Skills: looking slightly up
  [0, -2, 0], // Contact: looking slightly down
];

// ─── Splines ─────────────────────────────────────────────────────────────────

const positionSpline = new THREE.CatmullRomCurve3(
  POSITION_KEYFRAMES.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  'catmullrom',
  0.5
);

const lookAtSpline = new THREE.CatmullRomCurve3(
  LOOKAT_KEYFRAMES.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
  false,
  'catmullrom',
  0.5
);

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Get interpolated camera position and lookAt for a given scroll progress.
 * @param t — scroll progress in [0, 1]
 */
export function getCameraAtProgress(t: number): {
  position: THREE.Vector3;
  lookAt: THREE.Vector3;
} {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    position: positionSpline.getPoint(clamped),
    lookAt: lookAtSpline.getPoint(clamped),
  };
}
