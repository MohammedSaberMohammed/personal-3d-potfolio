'use client';

/**
 * useMouseParallax — bridges mousemove events to the Zustand store.
 *
 * Normalizes mouse position to -1..1 range for each axis.
 * Disabled on touch devices (pointer: coarse) to avoid jitter.
 * RAF-throttled to avoid flooding the store.
 */

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function useMouseParallax() {
  const setMousePosition = usePortfolioStore((s) => s.setMousePosition);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    // Skip on touch-primary devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMouseMove = (e: MouseEvent) => {
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        const y = -((e.clientY / window.innerHeight) * 2 - 1);
        setMousePosition(x, y);
        rafRef.current = null;
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setMousePosition]);
}
