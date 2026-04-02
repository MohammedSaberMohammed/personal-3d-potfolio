'use client';

/**
 * DiveController — canvas-side bridge for dive and exit animations.
 *
 * Lives inside the R3F Canvas so it can call useDiveAnimation (which uses useThree).
 * Watches store for pendingDiveIndex / pendingExit signals from the UI layer.
 * Consumes the signal (sets to null/false) then drives the GSAP timeline.
 *
 * Per T036 and the layer boundary rule: canvas reads store, UI writes store.
 */

import { useEffect } from 'react';
import { useDiveAnimation } from '@/hooks/useDiveAnimation';
import { usePortfolioStore } from '@/store/usePortfolioStore';

export default function DiveController() {
  const { triggerDive, triggerExit } = useDiveAnimation();

  useEffect(() => {
    return usePortfolioStore.subscribe((state) => {
      // Handle pending dive
      if (state.pendingDiveIndex !== null) {
        const index = state.pendingDiveIndex;
        state.setPendingDiveIndex(null);
        triggerDive(index);
      }

      // Handle pending exit
      if (state.pendingExit) {
        state.setPendingExit(false);
        triggerExit();
      }
    });
  }, [triggerDive, triggerExit]);

  return null;
}
