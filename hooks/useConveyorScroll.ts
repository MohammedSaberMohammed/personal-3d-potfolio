/**
 * useConveyorScroll — maps wheel / touch / drag input to gallery targetProgress.
 *
 * Per plan.md Phase 1 Decision 9: virtual scroll → Zustand targetProgress.
 * Includes GSAP snap-to-nearest on scroll stop (T020).
 *
 * Writes: targetProgress, isScrolling, isSnapping
 * Reads:  galleryProgress (for snap target calculation)
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { CONVEYOR } from '@/lib/constants';

/** How much each wheel tick advances progress (tuned for film-dolly feel). */
const WHEEL_SENSITIVITY = 0.0015;
/** How much a touch/drag pixel advances progress. */
const DRAG_SENSITIVITY = 0.002;

export function useConveyorScroll(projectCount: number): void {
  const setTargetProgress = usePortfolioStore((s) => s.setTargetProgress);
  const setIsScrolling = usePortfolioStore((s) => s.setIsScrolling);
  const setIsSnapping = usePortfolioStore((s) => s.setIsSnapping);

  // Stable ref to current progress values without causing re-renders
  const progressRef = useRef(0);
  const scrollingRef = useRef(false);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapTweenRef = useRef<gsap.core.Tween | null>(null);

  // Keep progressRef in sync with store
  useEffect(() => {
    return usePortfolioStore.subscribe((state) => {
      progressRef.current = state.targetProgress;
    });
  }, []);

  useEffect(() => {
    if (projectCount < 2) return;

    function snapToNearest() {
      // Derive nearest project from CURRENT galleryProgress (the lerped value)
      const currentProgress = usePortfolioStore.getState().galleryProgress;
      const nearestIndex = Math.round(currentProgress * (projectCount - 1));
      const snapTarget = nearestIndex / (projectCount - 1);

      // Kill any existing snap tween
      snapTweenRef.current?.kill();

      setIsSnapping(true);

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Use a plain object tween so we can write to the store imperatively
      const obj = { p: progressRef.current };
      snapTweenRef.current = gsap.to(obj, {
        p: snapTarget,
        duration: prefersReducedMotion ? 0 : CONVEYOR.SNAP_DURATION_S,
        ease: CONVEYOR.SNAP_EASE,
        onUpdate() {
          progressRef.current = obj.p;
          setTargetProgress(obj.p);
        },
        onComplete() {
          setIsSnapping(false);
          snapTweenRef.current = null;
        },
      });
    }

    function markScrolling() {
      if (!scrollingRef.current) {
        scrollingRef.current = true;
        setIsScrolling(true);
        // Kill any ongoing snap when user starts scrolling again
        snapTweenRef.current?.kill();
        snapTweenRef.current = null;
      }
      if (snapTimerRef.current !== null) clearTimeout(snapTimerRef.current);
      snapTimerRef.current = setTimeout(() => {
        scrollingRef.current = false;
        setIsScrolling(false);
        snapToNearest();
      }, CONVEYOR.SNAP_DEBOUNCE_MS);
    }

    function applyDelta(delta: number) {
      const next = Math.max(0, Math.min(1, progressRef.current + delta));
      progressRef.current = next;
      setTargetProgress(next);
      markScrolling();
    }

    // ── Wheel ────────────────────────────────────────────────────────────────
    function onWheel(e: WheelEvent) {
      e.preventDefault();
      applyDelta(e.deltaY * WHEEL_SENSITIVITY);
    }

    // ── Touch ────────────────────────────────────────────────────────────────
    let touchStartY = 0;
    let touchLastProgress = 0;

    function onTouchStart(e: TouchEvent) {
      touchStartY = e.touches[0].clientY;
      touchLastProgress = progressRef.current;
    }

    function onTouchMove(e: TouchEvent) {
      e.preventDefault();
      const dy = touchStartY - e.touches[0].clientY;
      const next = Math.max(0, Math.min(1, touchLastProgress + dy * DRAG_SENSITIVITY));
      progressRef.current = next;
      setTargetProgress(next);
      markScrolling();
    }

    // ── Mouse drag ───────────────────────────────────────────────────────────
    let isDragging = false;
    let dragStartY = 0;
    let dragStartProgress = 0;

    function onMouseDown(e: MouseEvent) {
      isDragging = true;
      dragStartY = e.clientY;
      dragStartProgress = progressRef.current;
    }

    function onMouseMove(e: MouseEvent) {
      if (!isDragging) return;
      const dy = dragStartY - e.clientY;
      const next = Math.max(0, Math.min(1, dragStartProgress + dy * DRAG_SENSITIVITY));
      progressRef.current = next;
      setTargetProgress(next);
      markScrolling();
    }

    function onMouseUp() {
      isDragging = false;
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (snapTimerRef.current !== null) clearTimeout(snapTimerRef.current);
      snapTweenRef.current?.kill();
    };
  }, [projectCount, setTargetProgress, setIsScrolling, setIsSnapping]);
}
