'use client';

/**
 * ScrollCameraRig — scroll-driven camera (replaces CameraRig.tsx).
 *
 * Reads scrollProgress and mousePosition from the store each frame via
 * useFrame. Interpolates along the CatmullRomCurve3 spline defined in
 * lib/cameraPath.ts. Adds subtle mouse-based parallax offset.
 *
 * No GSAP — pure per-frame lerp for smooth, cinematic movement.
 * Reduced motion: disables mouse parallax only (scroll still drives camera).
 */

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { getCameraAtProgress } from '@/lib/cameraPath';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _currentPos = new THREE.Vector3();

const LERP_SPEED = 0.06; // lower = smoother/slower camera
const PARALLAX_STRENGTH = 0.3; // mouse parallax amount in world units

export default function ScrollCameraRig() {
  const { camera } = useThree();
  const reducedMotion = useReducedMotion();

  // Track smoothed lookAt as a ref (not in state — updated every frame)
  const smoothLookAt = useRef(new THREE.Vector3(0, 0, 0));

  useFrame(() => {
    const { scrollProgress, mousePosition } = usePortfolioStore.getState();

    const { position, lookAt } = getCameraAtProgress(scrollProgress);

    // Apply mouse parallax offset (disabled for reduced motion)
    if (!reducedMotion) {
      _targetPos
        .copy(position)
        .add(
          new THREE.Vector3(
            mousePosition.x * PARALLAX_STRENGTH,
            mousePosition.y * PARALLAX_STRENGTH * 0.5,
            0
          )
        );
    } else {
      _targetPos.copy(position);
    }

    _targetLook.copy(lookAt);

    // Lerp camera position
    _currentPos.copy(camera.position);
    _currentPos.lerp(_targetPos, LERP_SPEED);
    camera.position.copy(_currentPos);

    // Lerp lookAt
    smoothLookAt.current.lerp(_targetLook, LERP_SPEED);
    camera.lookAt(smoothLookAt.current);
  });

  return null;
}
