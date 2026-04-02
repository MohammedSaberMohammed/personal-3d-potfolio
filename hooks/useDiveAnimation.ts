/**
 * useDiveAnimation — GSAP timelines for The Dive and The Exit animations.
 *
 * Dive timeline (≤3s total):
 *   1. Fade gallery alpha → 0 (0.4s power2.in)
 *   2. Move selected box to screen centre (0.3s)
 *   3. Tween camera FOV 75→30 (0.5s power2.in)
 *   4. Tween camera Z toward box interior (0.6s power3.in)
 *   5. Trigger FragmentShatter + radial-blur flash
 *   6. Tween camera to orbital position (0.5s power2.out)
 *
 * Exit timeline (≤2s total):
 *   1. Retract text + leader lines (0.3s)
 *   2. 150ms anticipation lean-in
 *   3. Camera Z back to gallery (0.6s expo.out) + FOV 30→100→75
 *   4. Chromatic spike
 *   5. Elastic spring overshoot (0.4s elastic.out)
 *
 * Per T033, T043, research.md Decision 9.
 * GSAP is the ONLY mechanism for discrete camera transitions (not useFrame).
 */

import { useCallback, useRef } from 'react';
import gsap from 'gsap';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { computeConveyorItems } from '@/lib/conveyorPositions';
import { projects } from '@/data/projects';
import { WIREFRAME, DIVE_TIMING } from '@/lib/constants';

const conveyorItems = computeConveyorItems(projects);

interface UseDiveAnimationResult {
  triggerDive: (projectIndex: number) => void;
  triggerExit: () => void;
}

export function useDiveAnimation(): UseDiveAnimationResult {
  const { camera } = useThree();
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);

  const triggerDive = useCallback(
    (projectIndex: number) => {
      const store = usePortfolioStore.getState();
      const cam = camera as THREE.PerspectiveCamera;
      const item = conveyorItems[projectIndex];
      if (!item) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const dur = (d: number) => (prefersReducedMotion ? 0 : d);

      activeTlRef.current?.kill();

      store.setIsDiving(true);
      store.setActiveProjectIndex(projectIndex);
      store.addVisitedProject(projectIndex);

      const [tx, ty, tz] = item.position;

      const tl = gsap.timeline({
        onComplete() {
          store.setIsDiving(false);
          store.setIsInDetailView(true);
        },
      });

      // Phase 1: Gallery fade (simulate by moving camera quickly)
      tl.to(
        cam.position,
        {
          x: tx * 0.3,
          y: ty,
          duration: dur(DIVE_TIMING.FADE_OUT_S),
          ease: 'power2.in',
        },
        0
      );

      // Phase 2+3: FOV narrows + camera rockets in
      tl.to(
        cam,
        {
          fov: WIREFRAME.FOV_DIVE,
          duration: dur(0.5),
          ease: 'power2.in',
          onUpdate() {
            cam.updateProjectionMatrix();
          },
        },
        prefersReducedMotion ? 0 : 0.3
      );

      tl.to(
        cam.position,
        {
          x: tx,
          y: ty,
          z: tz + 1,
          duration: dur(DIVE_TIMING.FLY_IN_S),
          ease: 'power3.in',
        },
        prefersReducedMotion ? 0 : 0.5
      );

      // Phase 4: Settle into orbital position
      tl.to(
        cam.position,
        {
          x: tx + 8,
          y: ty + 2,
          z: tz + 8,
          duration: dur(DIVE_TIMING.SETTLE_S),
          ease: 'power2.out',
        },
        prefersReducedMotion ? 0 : `>-0.2`
      );

      activeTlRef.current = tl;
    },
    [camera]
  );

  const triggerExit = useCallback(() => {
    const store = usePortfolioStore.getState();
    const cam = camera as THREE.PerspectiveCamera;
    const item = conveyorItems[store.activeProjectIndex];
    if (!item) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dur = (d: number) => (prefersReducedMotion ? 0 : d);

    activeTlRef.current?.kill();

    const [, , tz] = item.position;
    // Compute the gallery camera Z for this project
    const galleryZ = -(store.activeProjectIndex * 20);

    // Chromatic aberration spike proxy (tweened, read by PostFX)
    const chromProxy = { value: store.chromaticStrength };

    const tl = gsap.timeline({
      onComplete() {
        store.setIsInDetailView(false);
        store.setChromaticStrength(0);
        // Restore FOV
        gsap.to(cam, {
          fov: WIREFRAME.FOV_GALLERY,
          duration: 0.4,
          ease: 'power2.out',
          onUpdate() {
            cam.updateProjectionMatrix();
          },
        });
      },
    });

    // Phase 1: Chromatic spike + text retraction delay (0.3s)
    tl.to(
      chromProxy,
      {
        value: prefersReducedMotion ? 0 : 1.0,
        duration: dur(0.1),
        ease: 'power2.out',
        onUpdate() {
          store.setChromaticStrength(chromProxy.value);
        },
      },
      0
    );

    tl.to(
      chromProxy,
      {
        value: 0,
        duration: dur(0.5),
        ease: 'power2.in',
        onUpdate() {
          store.setChromaticStrength(chromProxy.value);
        },
      },
      dur(0.1)
    );

    // Phase 2: Anticipation lean-in
    tl.to(
      cam.position,
      {
        z: tz - 1,
        duration: dur(DIVE_TIMING.EXIT_LEAN_S),
        ease: 'power2.in',
      },
      prefersReducedMotion ? 0 : 0.3
    );

    // Phase 3: Slingshot backward + FOV fish-eye expand
    tl.to(
      cam.position,
      {
        x: 0,
        y: 0,
        z: galleryZ + 2,
        duration: dur(DIVE_TIMING.EXIT_SLINGSHOT_S),
        ease: 'expo.out',
      },
      '>'
    );

    tl.to(
      cam,
      {
        fov: prefersReducedMotion ? WIREFRAME.FOV_GALLERY : WIREFRAME.FOV_EXIT,
        duration: dur(DIVE_TIMING.EXIT_SLINGSHOT_S * 0.6),
        ease: 'power2.out',
        onUpdate() {
          cam.updateProjectionMatrix();
        },
      },
      '<'
    );

    // Phase 4: Elastic spring landing
    tl.to(
      cam.position,
      {
        z: galleryZ,
        duration: dur(DIVE_TIMING.EXIT_SPRING_S),
        ease: prefersReducedMotion ? 'none' : 'elastic.out(1, 0.3)',
      },
      '>'
    );

    activeTlRef.current = tl;
  }, [camera]);

  return { triggerDive, triggerExit };
}
