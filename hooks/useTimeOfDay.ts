'use client';

/**
 * Night Shift easter egg — detects 12am-5am local time.
 * Awards discovery XP on first detection.
 */

import { useEffect, useRef } from 'react';
import { useGameStore } from '@/store/useGameStore';

export function useTimeOfDay() {
  const checkedRef = useRef(false);

  useEffect(() => {
    if (checkedRef.current) return;
    checkedRef.current = true;

    const hour = new Date().getHours();
    if (hour >= 0 && hour < 5) {
      const state = useGameStore.getState();
      if (!state.easterEggs.includes('night-shift')) {
        state.discoverEasterEgg('night-shift');
      }
    }
  }, []);

  const hour = new Date().getHours();
  return { isNightShift: hour >= 0 && hour < 5 };
}
