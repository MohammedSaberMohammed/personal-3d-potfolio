'use client';

/**
 * WebGL capability detection and GPU tier classification.
 * Uses detect-gpu for tier classification, maps to performance tiers 1-4.
 * Per research.md R3.
 */

import { useEffect, useState } from 'react';
import { useSettingsStore } from '@/store/useSettingsStore';
import { GPU } from '@/lib/constants';
import { logger } from '@/lib/logger';

interface WebGLSupportResult {
  is3DSupported: boolean;
  gpuTier: number | null;
  isDetecting: boolean;
}

export function useWebGLSupport(): WebGLSupportResult {
  const setPerformanceTier = useSettingsStore((s) => s.setPerformanceTier);
  const [result, setResult] = useState<WebGLSupportResult>({
    is3DSupported: false,
    gpuTier: null,
    isDetecting: true,
  });

  useEffect(() => {
    let cancelled = false;

    async function detect() {
      if (typeof window === 'undefined' || !window.WebGLRenderingContext) {
        logger.warn('WebGL not supported — Tier 4 fallback', 'useWebGLSupport');
        setPerformanceTier(4);
        setResult({ is3DSupported: false, gpuTier: 0, isDetecting: false });
        return;
      }

      // Check localStorage cache
      try {
        const cached = localStorage.getItem(GPU.CACHE_KEY);
        if (cached) {
          const { tier, timestamp } = JSON.parse(cached);
          const ageDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
          if (ageDays < GPU.CACHE_DAYS) {
            const is3D = tier >= GPU.MIN_TIER_3D;
            const perfTier = tier >= 3 ? 1 : tier >= 2 ? 2 : is3D ? 3 : 4;
            logger.info(`GPU tier ${tier} from cache — perf tier ${perfTier}`, 'useWebGLSupport');
            setPerformanceTier(perfTier as 1 | 2 | 3 | 4);
            setResult({ is3DSupported: is3D, gpuTier: tier, isDetecting: false });
            return;
          }
        }
      } catch {
        // Cache read failed
      }

      // Run detect-gpu
      try {
        const { getGPUTier } = await import('detect-gpu');
        const timeout = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('detect-gpu timeout')), 1500)
        );
        const gpuTierResult = await Promise.race([getGPUTier(), timeout]);
        if (cancelled) return;

        const tier = gpuTierResult.tier;
        logger.info(`GPU tier detected: ${tier}`, 'useWebGLSupport');

        const is3D = tier >= GPU.MIN_TIER_3D;
        const perfTier = tier >= 3 ? 1 : tier >= 2 ? 2 : is3D ? 3 : 4;

        try {
          localStorage.setItem(GPU.CACHE_KEY, JSON.stringify({ tier, timestamp: Date.now() }));
        } catch {
          // Cache write failed
        }

        setPerformanceTier(perfTier as 1 | 2 | 3 | 4);
        setResult({ is3DSupported: is3D, gpuTier: tier, isDetecting: false });
      } catch {
        if (cancelled) return;
        logger.warn('detect-gpu failed — defaulting to Tier 1', 'useWebGLSupport');
        setPerformanceTier(1);
        setResult({ is3DSupported: true, gpuTier: null, isDetecting: false });
      }
    }

    detect();
    return () => {
      cancelled = true;
    };
  }, [setPerformanceTier]);

  return result;
}
