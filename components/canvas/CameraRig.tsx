'use client';

/**
 * Camera rig that applies scroll-driven position and lookAt.
 * Reads cameraTarget from Zustand store and lerps camera to it via useFrame.
 * Per research.md R1, tasks.md T036.
 *
 * Performance: pre-allocated Vector3 refs are passed to sampleCameraPath so
 * getPoint() fills them in-place — zero allocations per frame.
 */

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useScrollCamera } from '@/hooks/useScrollCamera';
import { sampleCameraPath } from '@/lib/cameraPath';

const LERP_FACTOR = 0.05; // Smooth camera following

/**
 * CameraRig — must be rendered inside <Canvas>.
 * Sets up scroll-camera binding and smoothly follows cameraTarget.
 */
export default function CameraRig() {
  const { camera } = useThree();
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress);

  // Pre-allocated vectors — reused every frame, zero GC pressure
  const posTarget = useRef(new THREE.Vector3());
  const lookAtTarget = useRef(new THREE.Vector3());
  const smoothLookAt = useRef(new THREE.Vector3(0, 0, 0));

  // Initialize scroll camera binding
  useScrollCamera();

  useFrame(() => {
    // Fill pre-allocated vectors in-place — no new allocations
    sampleCameraPath(scrollProgress, posTarget.current, lookAtTarget.current);

    // Lerp camera position toward the path sample
    camera.position.lerp(posTarget.current, LERP_FACTOR);

    // Lerp lookAt target and apply
    smoothLookAt.current.lerp(lookAtTarget.current, LERP_FACTOR);
    camera.lookAt(smoothLookAt.current);
  });

  return null;
}
