'use client';

/**
 * useScrollProgress — bridges DOM scroll events to the Zustand store.
 *
 * R3F's useFrame runs inside the canvas fiber and cannot read window.scrollY
 * directly. This hook listens to native scroll events, computes normalized
 * progress (0-1), and writes it to the store where ScrollCameraRig reads it.
 *
 * Uses passive scroll listener + RAF for throttling.
 */

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function useScrollProgress() {
  const setScrollProgress = usePortfolioStore((s) => s.setScrollProgress);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const updateProgress = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, scrollY / maxScroll) : 0;
      setScrollProgress(progress);
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initialize on mount
    updateProgress();

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setScrollProgress]);
}
