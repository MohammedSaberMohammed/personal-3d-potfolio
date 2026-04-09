'use client';

/**
 * Konami code easter egg — listens for ↑↑↓↓←→←→ sequence.
 * Triggers Matrix rain effect and awards XP.
 */

import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '@/store/useGameStore';

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
];

export function useKonamiCode(onActivate?: () => void) {
  const indexRef = useRef(0);
  const activatedRef = useRef(false);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (activatedRef.current) return;

      if (e.key === KONAMI_SEQUENCE[indexRef.current]) {
        indexRef.current++;
        if (indexRef.current === KONAMI_SEQUENCE.length) {
          activatedRef.current = true;
          useGameStore.getState().discoverEasterEgg('konami');
          onActivate?.();
        }
      } else {
        indexRef.current = e.key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    },
    [onActivate]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
