'use client';

/**
 * PortfolioShell.tsx — UI orchestration layer for the Wireframe Gallery.
 *
 * Architecture:
 *   - Fixed 3D canvas at z-index:0 (background)
 *   - GalleryHUD + EntranceOverlay + RingCursor fixed overlays (z-index:50+)
 *   - No scrollable HTML content — navigation is virtual (Zustand progress)
 *
 * Layer rules (Art III §3.1):
 *   - Canvas reads store only
 *   - UI writes store only
 *   - No cross-layer imports
 *
 * Hooks mounted here write to the store; canvas components read from it.
 */

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useConveyorScroll } from '@/hooks/useConveyorScroll';
import { useMousePosition } from '@/hooks/useMousePosition';
import { projects } from '@/data/projects';
import { TIMING } from '@/lib/constants';

import LoadingScreen from './LoadingScreen';
import FallbackPortfolio from './FallbackPortfolio';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import RingCursor from './RingCursor';
import GalleryHUD from './GalleryHUD';
import EntranceOverlay from './EntranceOverlay';
import DetailBackButton from './DetailBackButton';

const Universe = dynamic(() => import('@/components/canvas/Universe'), {
  ssr: false,
  loading: () => null,
});

interface PortfolioShellProps {
  /** Project slug from deep-link route /projects/[slug] */
  initialProjectSlug?: string;
}

export default function PortfolioShell({ initialProjectSlug }: PortfolioShellProps) {
  const { isDetecting } = useWebGLSupport();
  useReducedMotion();

  const isLoading = usePortfolioStore((s) => s.isLoading);
  const is3DMode = usePortfolioStore((s) => s.is3DMode);
  const isDiving = usePortfolioStore((s) => s.isDiving);
  const isInDetailView = usePortfolioStore((s) => s.isInDetailView);
  const isEntranceComplete = usePortfolioStore((s) => s.isEntranceComplete);
  const setLoading = usePortfolioStore((s) => s.setLoading);
  const set3DMode = usePortfolioStore((s) => s.set3DMode);
  const setEntranceComplete = usePortfolioStore((s) => s.setEntranceComplete);
  const setTargetProgress = usePortfolioStore((s) => s.setTargetProgress);

  // Entrance animation progress passed down to PerspectiveGrid via Universe (0–1)
  const [entranceProgress, setEntranceProgress] = useState(0);
  const entranceRafRef = useRef<number | null>(null);
  const entranceStartRef = useRef<number | null>(null);
  const GRID_DURATION_MS = 1500; // matches EntranceOverlay PHASE_DURATIONS.grid

  // Virtual scroll and mouse position — write to store
  useConveyorScroll(projects.length);
  useMousePosition();

  // Dismiss loading screen after GPU detection + minimum display time
  useEffect(() => {
    if (!isDetecting) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, TIMING.LOADING_MIN_MS);
      return () => clearTimeout(timer);
    }
  }, [isDetecting, setLoading]);

  // Deep-link: position gallery at the matching project on first load
  useEffect(() => {
    if (!initialProjectSlug || isLoading) return;
    const index = projects.findIndex((p) => p.slug === initialProjectSlug);
    if (index >= 0) {
      const progress = index / (projects.length - 1);
      setTargetProgress(progress);
    }
  }, [initialProjectSlug, isLoading, setTargetProgress]);

  // 2D fallback — render before 3D is confirmed
  if (!isDetecting && !is3DMode) {
    return <FallbackPortfolio />;
  }

  // HUD visible: entrance done, not diving, not in detail
  const hudVisible = isEntranceComplete && !isDiving && !isInDetailView;

  return (
    <div data-app-ready={!isLoading ? 'true' : undefined}>
      {/* Loading overlay */}
      <LoadingScreen isComplete={!isLoading} />

      {!isLoading && is3DMode && (
        <>
          {/* ── Fixed 3D background canvas ── */}
          <div aria-hidden="true" style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
            <CanvasErrorBoundary onFallback={() => set3DMode(false)}>
              <Universe entranceProgress={entranceProgress} />
            </CanvasErrorBoundary>
          </div>

          {/* ── Entrance sequence controller ── */}
          {!isEntranceComplete && (
            <EntranceOverlay
              onComplete={() => {
                setEntranceComplete();
                setEntranceProgress(1);
                if (entranceRafRef.current !== null) {
                  cancelAnimationFrame(entranceRafRef.current);
                }
              }}
              onPhaseChange={(phase) => {
                // When grid phase starts, animate entranceProgress 0→1 over GRID_DURATION_MS
                if (phase === 'grid') {
                  entranceStartRef.current = performance.now();
                  const animateGrid = (now: number) => {
                    const elapsed = now - (entranceStartRef.current ?? now);
                    const p = Math.min(1, elapsed / GRID_DURATION_MS);
                    setEntranceProgress(p);
                    if (p < 1) {
                      entranceRafRef.current = requestAnimationFrame(animateGrid);
                    }
                  };
                  entranceRafRef.current = requestAnimationFrame(animateGrid);
                }
              }}
              skipAnimation={false}
            />
          )}

          {/* ── Fixed HUD overlay ── */}
          <GalleryHUD visible={hudVisible} projects={projects} />

          {/* ── Custom ring cursor ── */}
          <RingCursor />

          {/* ── Back button (detail view only) ── */}
          <DetailBackButton />
        </>
      )}
    </div>
  );
}
