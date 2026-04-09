'use client';

/**
 * Performance tier detection hook — runs on mount, sets tier in settings store.
 * Combines detect-gpu results with heuristic fallback.
 */

import { useEffect } from 'react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { detectPerformanceTier } from '@/lib/performanceDetector';
import { GPU } from '@/lib/constants';

export function usePerformanceTier() {
  const setPerformanceTier = useSettingsStore((s) => s.setPerformanceTier);
  const currentTier = useSettingsStore((s) => s.performanceTier);

  useEffect(() => {
    // Check cache first
    try {
      const cached = localStorage.getItem(GPU.CACHE_KEY);
      if (cached) {
        const { perfTier, timestamp } = JSON.parse(cached);
        const ageDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
        if (ageDays < GPU.CACHE_DAYS && perfTier >= 1 && perfTier <= 4) {
          setPerformanceTier(perfTier);
          return;
        }
      }
    } catch {
      // Cache read failed
    }

    // Run detection
    const tier = detectPerformanceTier();
    setPerformanceTier(tier);

    // Cache result
    try {
      localStorage.setItem(
        GPU.CACHE_KEY,
        JSON.stringify({ perfTier: tier, timestamp: Date.now() })
      );
    } catch {
      // Cache write failed
    }
  }, [setPerformanceTier]);

  return currentTier;
}
