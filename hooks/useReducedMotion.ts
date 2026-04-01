/**
 * Detects user's prefers-reduced-motion preference.
 * Per constitution Art IV §4.4 — all non-essential animations
 * must be disabled when this flag is true.
 *
 * @returns true if user prefers reduced motion, false otherwise
 * @example
 * const prefersReducedMotion = useReducedMotion();
 * if (!prefersReducedMotion) gsap.to(camera, { duration: 1.5, ... });
 */
'use client';

import { useEffect, useState } from 'react';

export function useReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    // Safe SSR default — assume no reduced motion preference
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}
