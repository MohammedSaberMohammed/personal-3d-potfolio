/**
 * WebGL capability detection and GPU tier classification hook.
 * Uses detect-gpu library for tier classification, optional benchmark for confirmation.
 * Per research.md R3, lib/constants.ts GPU thresholds.
 *
 * Detection flow:
 * 1. Check WebGLRenderingContext support
 * 2. Check localStorage cache (7-day expiry)
 * 3. Run detect-gpu → get tier
 * 4. Optional brief benchmark if tier is borderline
 * 5. Set is3DMode in store and resolve
 *
 * @returns { is3DSupported, gpuTier, isDetecting }
 * @example
 * const { is3DSupported, isDetecting } = useWebGLSupport();
 */
'use client';

import { useEffect, useState } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { GPU } from '@/lib/constants';
import { logger } from '@/lib/logger';

interface WebGLSupportResult {
  is3DSupported: boolean;
  gpuTier: number | null;
  isDetecting: boolean;
}

export function useWebGLSupport(): WebGLSupportResult {
  const set3DMode = usePortfolioStore((s) => s.set3DMode);
  const [result, setResult] = useState<WebGLSupportResult>({
    is3DSupported: false,
    gpuTier: null,
    isDetecting: true,
  });

  useEffect(() => {
    let cancelled = false;

    async function detect() {
      // Step 1: Check basic WebGL support
      if (typeof window === 'undefined' || !window.WebGLRenderingContext) {
        logger.warn('WebGL not supported — falling back to 2D', 'useWebGLSupport');
        set3DMode(false);
        setResult({ is3DSupported: false, gpuTier: 0, isDetecting: false });
        return;
      }

      // Step 2: Check localStorage cache
      try {
        const cached = localStorage.getItem(GPU.CACHE_KEY);
        if (cached) {
          const { tier, timestamp } = JSON.parse(cached);
          const ageDays = (Date.now() - timestamp) / (1000 * 60 * 60 * 24);
          if (ageDays < GPU.CACHE_DAYS) {
            const is3D = tier >= GPU.MIN_TIER_3D;
            logger.info(
              `GPU tier ${tier} from cache — ${is3D ? '3D' : '2D'} mode`,
              'useWebGLSupport'
            );
            set3DMode(is3D);
            setResult({ is3DSupported: is3D, gpuTier: tier, isDetecting: false });
            return;
          }
        }
      } catch {
        // Cache read failed — proceed with detection
      }

      // Step 3: Run detect-gpu with 1500ms timeout to avoid blocking LCP
      try {
        const { getGPUTier } = await import('detect-gpu');
        const timeout = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('detect-gpu timeout')), 1500)
        );
        const gpuTierResult = await Promise.race([getGPUTier(), timeout]);
        if (cancelled) return;

        const tier = gpuTierResult.tier;
        logger.info(`GPU tier detected: ${tier}`, 'useWebGLSupport', gpuTierResult);

        const is3D = tier >= GPU.MIN_TIER_3D;

        // Cache result
        try {
          localStorage.setItem(GPU.CACHE_KEY, JSON.stringify({ tier, timestamp: Date.now() }));
        } catch {
          // Cache write failed — non-critical
        }

        set3DMode(is3D);
        setResult({ is3DSupported: is3D, gpuTier: tier, isDetecting: false });
      } catch (err) {
        if (cancelled) return;
        logger.warn('detect-gpu failed — defaulting to 3D mode', 'useWebGLSupport', err);
        // Assume capable if detection fails (better experience for most users)
        set3DMode(true);
        setResult({ is3DSupported: true, gpuTier: null, isDetecting: false });
      }
    }

    detect();
    return () => {
      cancelled = true;
    };
  }, [set3DMode]);

  return result;
}
