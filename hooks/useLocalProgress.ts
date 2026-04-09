'use client';

/**
 * Local progress restoration — rehydrates game store session start time on mount.
 * Handles migration between localStorage schema versions.
 */

import { useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';

export function useLocalProgress() {
  useEffect(() => {
    const state = useGameStore.getState();

    // If no session start time (fresh or stale persist), set it
    if (!state.sessionStartTime || state.sessionStartTime === 0) {
      useGameStore.setState({ sessionStartTime: Date.now() });
    }

    // Periodic check for "Rain Walker" achievement (3+ minutes)
    const interval = setInterval(() => {
      useGameStore.getState().checkAchievements();
    }, 30_000); // Check every 30 seconds

    return () => clearInterval(interval);
  }, []);
}
