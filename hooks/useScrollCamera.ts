/**
 * Binds GSAP ScrollTrigger to the camera spline path.
 * Writes scroll state atomically to the Zustand store in a single set() call.
 * Switches R3F frameloop to "demand" after idle to save GPU/battery.
 * Per research.md R1 — the definitive scroll-camera architecture.
 *
 * Pattern:
 * 1. Creates GSAP ScrollTrigger bound to page scroll
 * 2. onUpdate: calls updateScrollState (single atomic store update)
 * 3. Idle timeout: switches frameloop to "demand"
 * 4. CameraRig reads scrollProgress from store and applies via useFrame
 */
'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SECTION_NAMES, TIMING, type SectionName } from '@/lib/constants';
import { sampleCameraPath, SCROLL_LABELS } from '@/lib/cameraPath';
import { logger } from '@/lib/logger';

// Reusable vectors passed to sampleCameraPath — avoids allocations per scroll event
import * as THREE from 'three';
const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Maps scroll progress to the active scene section name.
 */
function progressToScene(progress: number): SectionName {
  if (progress < 0.125) return 'hero';
  if (progress < 0.375) return 'timeline';
  if (progress < 0.625) return 'projects';
  if (progress < 0.875) return 'skills';
  return 'contact';
}

export function useScrollCamera(): void {
  const updateScrollState = usePortfolioStore((s) => s.updateScrollState);
  const setFrameloop = usePortfolioStore((s) => s.setFrameloop);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    let idleTimer: ReturnType<typeof setTimeout>;

    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => {
        const progress = self.progress;

        // Re-activate render loop when scrolling begins again
        setFrameloop('always');

        // Sample path into reusable vectors (no allocations)
        sampleCameraPath(progress, _pos, _look);

        // Single atomic store update — invariant #4
        updateScrollState(progress, progressToScene(progress), {
          x: _pos.x,
          y: _pos.y,
          z: _pos.z,
        });

        // Switch to demand mode after idle — saves GPU/battery
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
          setFrameloop('demand');
          logger.debug('Scroll idle — switching to demand mode', 'useScrollCamera');
        }, TIMING.IDLE_TIMEOUT_MS);
      },
    });

    logger.info('ScrollTrigger initialized', 'useScrollCamera');

    return () => {
      clearTimeout(idleTimer);
      trigger.kill();
    };
  }, [updateScrollState, setFrameloop]);
}

// Re-export SCROLL_LABELS so CameraRig callers don't need a separate import
export { SCROLL_LABELS, SECTION_NAMES };
