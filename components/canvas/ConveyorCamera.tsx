'use client';

/**
 * ConveyorCamera — drives the R3F camera along the Z-spine conveyor.
 *
 * Per frame:
 *   1. Lerp galleryProgress toward targetProgress (factor LERP_FACTOR=0.06)
 *   2. Derive camera Z from galleryProgress
 *   3. Apply a gentle look-at tilt toward the nearest specimen box (lerp 0.05)
 *   4. Add low-frequency organic noise rotation (0.002 rad, 0.3 Hz)
 *   5. When isInDetailView=true, pause the gallery lerp; switch to orbital
 *
 * GSAP is NOT used for continuous motion — only for discrete transitions.
 * Per research.md Decision 9.
 */

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { CONVEYOR, WIREFRAME } from '@/lib/constants';
import { computeConveyorItems } from '@/lib/conveyorPositions';
import { projects } from '@/data/projects';

const _targetPos = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

const conveyorItems = computeConveyorItems(projects);

/** Orbital mode: slow Y-axis rotation around the active project */
const ORBITAL_SPEED = 0.003; // radians per frame

export default function ConveyorCamera() {
  const { camera } = useThree();
  const orbitalAngleRef = useRef(0);

  useFrame(() => {
    const store = usePortfolioStore.getState();

    if (store.isInDetailView) {
      // ── Orbital mode ─────────────────────────────────────────────────────
      const item = conveyorItems[store.activeProjectIndex];
      if (!item) return;

      orbitalAngleRef.current += ORBITAL_SPEED;
      const radius = 8;
      const [ix, iy, iz] = item.position;

      _targetPos.set(
        ix + Math.sin(orbitalAngleRef.current) * radius,
        iy + 2,
        iz + Math.cos(orbitalAngleRef.current) * radius
      );
      camera.position.lerp(_targetPos, 0.04);
      _lookTarget.set(ix, iy, iz);
      camera.lookAt(_lookTarget);
      return;
    }

    // ── Gallery mode ──────────────────────────────────────────────────────

    // 1. Lerp galleryProgress toward targetProgress
    const newProgress = THREE.MathUtils.lerp(
      store.galleryProgress,
      store.targetProgress,
      CONVEYOR.LERP_FACTOR
    );
    store.setGalleryProgress(newProgress);

    // 2. Update activeProjectIndex
    const newActiveIndex = Math.round(newProgress * (projects.length - 1));
    if (newActiveIndex !== store.activeProjectIndex) {
      store.setActiveProjectIndex(newActiveIndex);
    }

    // 3. Move camera along Z-spine
    const cameraZ = -(newProgress * (projects.length - 1) * CONVEYOR.SPACING);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, cameraZ, 0.12);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.05);

    // 4. Gentle look-at tilt toward nearest specimen box
    const nearestItem = conveyorItems[newActiveIndex];
    if (nearestItem) {
      const [nx] = nearestItem.position;
      // Tilt: lerp look-at target from straight ahead toward the box X
      _lookTarget.set(
        THREE.MathUtils.lerp(_lookTarget.x, nx * 0.3, 0.04),
        0,
        cameraZ - 10 // always look forward
      );
    }

    // 5. Low-frequency organic noise (0.3 Hz, 0.002 rad amplitude)
    const t = performance.now() / 1000;
    const noiseX = Math.sin(t * 0.3 * Math.PI * 2) * 0.002;
    const noiseY = Math.cos(t * 0.23 * Math.PI * 2) * 0.002;

    // Apply look-at with noise
    _lookTarget.x += noiseX;
    _lookTarget.y += noiseY;
    camera.lookAt(_lookTarget);

    // Restore FOV if returning from dive
    if (!store.isDiving) {
      (camera as THREE.PerspectiveCamera).fov = THREE.MathUtils.lerp(
        (camera as THREE.PerspectiveCamera).fov,
        WIREFRAME.FOV_GALLERY,
        0.05
      );
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    }
  });

  return null;
}
