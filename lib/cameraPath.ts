/**
 * CatmullRomCurve3 spline defining the camera's path through all 5 scene sections.
 * The curve has keyframe positions and lookAt targets for each section.
 * Per research.md R1 — GSAP ScrollTrigger reads scrollProgress and samples this curve.
 *
 * Scene layout (approximate coordinates):
 * - Hero:     Camera close to center, looking at sun core
 * - Timeline: Camera pulls back, looking at orbital rings
 * - Projects: Camera moves to project orbit plane
 * - Skills:   Camera moves to nebula zone
 * - Contact:  Camera descends to docking station
 */

import * as THREE from 'three';
import { SECTION_SCROLL_POSITIONS } from '@/lib/constants';

/** Camera positions at each scene section */
const CAMERA_POSITIONS: THREE.Vector3[] = [
  new THREE.Vector3(0, 2, 18), // Hero — close to sun core
  new THREE.Vector3(10, 8, 35), // Timeline — pulled back to see orbital rings
  new THREE.Vector3(20, 4, 28), // Projects — planet orbit plane
  new THREE.Vector3(-15, 12, 40), // Skills — nebula zone
  new THREE.Vector3(0, -5, 22), // Contact — docking station below
];

/** Camera lookAt targets at each scene section */
const LOOK_AT_TARGETS: THREE.Vector3[] = [
  new THREE.Vector3(0, 0, 0), // Hero — looking at sun core
  new THREE.Vector3(0, 0, 0), // Timeline — looking at orbital system center
  new THREE.Vector3(15, 0, 0), // Projects — looking at project orbit zone
  new THREE.Vector3(-10, 5, 10), // Skills — looking into nebula
  new THREE.Vector3(0, -8, 0), // Contact — looking at docking station
];

/** Camera spline path through all sections */
export const cameraPath = new THREE.CatmullRomCurve3(CAMERA_POSITIONS, false, 'catmullrom', 0.5);

/** LookAt spline — camera orientation follows this path */
export const lookAtPath = new THREE.CatmullRomCurve3(LOOK_AT_TARGETS, false, 'catmullrom', 0.5);

/**
 * Sample camera position and lookAt for a given scroll progress [0, 1].
 * Accepts optional pre-allocated target vectors to avoid per-call allocations.
 *
 * @param progress       - Scroll progress clamped to [0, 1]
 * @param positionTarget - Reusable Vector3 to receive position (allocated if omitted)
 * @param lookAtTarget   - Reusable Vector3 to receive lookAt  (allocated if omitted)
 * @returns The same target vectors, filled with new values
 */
export function sampleCameraPath(
  progress: number,
  positionTarget: THREE.Vector3 = new THREE.Vector3(),
  lookAtTarget: THREE.Vector3 = new THREE.Vector3()
): { position: THREE.Vector3; lookAt: THREE.Vector3 } {
  const t = Math.max(0, Math.min(1, progress));
  cameraPath.getPoint(t, positionTarget);
  lookAtPath.getPoint(t, lookAtTarget);
  return { position: positionTarget, lookAt: lookAtTarget };
}

/**
 * Scroll progress values for GSAP ScrollTrigger timeline labels.
 * Each value corresponds to when the camera should be "at" that section.
 */
export const SCROLL_LABELS = SECTION_SCROLL_POSITIONS;
