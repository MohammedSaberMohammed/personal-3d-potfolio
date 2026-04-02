/**
 * useMousePosition — maps mousemove to normalized (-1..1) mousePosition in store.
 *
 * Simplified from useMouseParallax: no parallax offset calculation, just
 * stores the raw normalized position for shader uniforms and cursor rendering.
 *
 * Disabled on touch devices (pointer: coarse) to avoid false reads.
 * RAF-throttled: only calls setMousePosition once per animation frame.
 */

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export function useMousePosition(): void {
  const setMousePosition = usePortfolioStore((s) => s.setMousePosition);
  const rafRef = useRef<number | null>(null);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    // Disable on coarse-pointer (touch) devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    function flush() {
      rafRef.current = null;
      if (pendingRef.current) {
        setMousePosition(pendingRef.current.x, pendingRef.current.y);
        pendingRef.current = null;
      }
    }

    function onMouseMove(e: MouseEvent) {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -((e.clientY / window.innerHeight) * 2 - 1);
      pendingRef.current = { x, y };
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(flush);
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [setMousePosition]);
}
