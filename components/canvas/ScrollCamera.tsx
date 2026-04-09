'use client';

/**
 * Scroll-synced perspective camera for the cyberpunk portfolio.
 *
 * Reads `scrollProgress` from useUIStore every frame and interpolates
 * camera position + lookAt target along a CatmullRomCurve3.
 */

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { useUIStore } from '@/store/useUIStore';

/** Waypoint positions the camera passes through. */
const CAMERA_POSITIONS: [number, number, number][] = [
  [0, 8, 15], // 0.0 — hero overview
  [-12, 6, 8], // 0.2 — forge
  [0, 6, 18], // 0.5 — archive
  [12, 6, 8], // 0.7 — mainframe
  [0, 10, -8], // 1.0 — signal tower
];

/** Corresponding lookAt targets for each waypoint. */
const LOOK_AT_TARGETS: [number, number, number][] = [
  [0, 0, 0], // hero
  [-18, 0, 0], // forge
  [0, 0, 20], // archive
  [18, 0, 0], // mainframe
  [0, 5, -18], // signal tower
];

/** Normalized t values that correspond to each waypoint. */
const WAYPOINT_T = [0.0, 0.2, 0.5, 0.7, 1.0];

/**
 * Build a CatmullRomCurve3 from an array of [x,y,z] tuples.
 * The curve is *not* closed and uses centripetal parameterization
 * for natural pacing.
 */
function buildCurve(points: [number, number, number][]): THREE.CatmullRomCurve3 {
  return new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
    false,
    'centripetal',
    0.5
  );
}

/**
 * Re-parameterize a set of unevenly-spaced waypoints so we can sample
 * both curves (position and lookAt) using a single 0-1 `progress` value
 * that honours the original WAYPOINT_T spacing.
 *
 * We do this by finding which segment the current progress falls into,
 * computing a local t, then mapping it to arc-length t on the full curve.
 */
function remapProgress(progress: number): number {
  // Clamp to valid range
  const p = THREE.MathUtils.clamp(progress, 0, 1);

  // Find the segment
  for (let i = 0; i < WAYPOINT_T.length - 1; i++) {
    const t0 = WAYPOINT_T[i];
    const t1 = WAYPOINT_T[i + 1];
    if (p >= t0 && p <= t1) {
      const localT = (p - t0) / (t1 - t0);
      // Map to even spacing across points (each segment spans 1/(n-1))
      const segmentSize = 1 / (WAYPOINT_T.length - 1);
      return i * segmentSize + localT * segmentSize;
    }
  }
  return 1;
}

export function ScrollCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);

  const positionCurve = useMemo(() => buildCurve(CAMERA_POSITIONS), []);
  const lookAtCurve = useMemo(() => buildCurve(LOOK_AT_TARGETS), []);

  // Reusable vectors to avoid per-frame allocations.
  const _pos = useMemo(() => new THREE.Vector3(), []);
  const _target = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera) return;

    const progress = useUIStore.getState().scrollProgress;
    const t = remapProgress(progress);

    positionCurve.getPointAt(THREE.MathUtils.clamp(t, 0, 1), _pos);
    lookAtCurve.getPointAt(THREE.MathUtils.clamp(t, 0, 1), _target);

    camera.position.copy(_pos);
    camera.lookAt(_target);
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      fov={60}
      near={0.1}
      far={500}
      position={CAMERA_POSITIONS[0]}
    />
  );
}
