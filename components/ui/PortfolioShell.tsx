'use client';

/**
 * PortfolioShell.tsx — UI orchestration layer.
 *
 * Single source of truth for page-level state: WebGL detection, loading,
 * deep-link routing, and UI overlay composition.
 *
 * Imports both canvas (Universe) and UI components — this is the only file
 * allowed to cross that boundary because it IS the boundary: it renders them
 * side-by-side, never mixing their internals.
 *
 * Constitution: Art II §2.5 — canvas↔UI communicate only via Zustand store.
 *
 * Props:
 *   initialProjectSlug — optional deep-link slug to auto-open on mount
 */

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SCENE, TIMING } from '@/lib/constants';
import { logger } from '@/lib/logger';

import LoadingScreen from './LoadingScreen';
import HeroText from './HeroText';
import FallbackPortfolio from './FallbackPortfolio';
import { NavOverlay } from './NavOverlay';
import { ProjectModal } from './ProjectModal';
import { AudioToggle } from './AudioToggle';
import { ContactDock } from './ContactDock';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { CursorGlow } from './CursorGlow';
import { ScrollProgress } from './ScrollProgress';

// Canvas component — client-only (no SSR); loaded separately to keep
// the UI bundle free of Three.js on the server
const Universe = dynamic(() => import('@/components/canvas/Universe'), {
  ssr: false,
  loading: () => null,
});

interface PortfolioShellProps {
  initialProjectSlug?: string;
}

export default function PortfolioShell({ initialProjectSlug }: PortfolioShellProps) {
  const { isDetecting } = useWebGLSupport();
  const reducedMotion = useReducedMotion();

  const isLoading = usePortfolioStore((s) => s.isLoading);
  const is3DMode = usePortfolioStore((s) => s.is3DMode);
  const activeScene = usePortfolioStore((s) => s.activeScene);
  const setLoading = usePortfolioStore((s) => s.setLoading);
  const selectProject = usePortfolioStore((s) => s.selectProject);
  const set3DMode = usePortfolioStore((s) => s.set3DMode);

  // Dismiss loading screen after GPU detection + minimum display time
  useEffect(() => {
    if (!isDetecting) {
      const timer = setTimeout(() => {
        setLoading(false);
        logger.info(`Mode: ${is3DMode ? '3D' : '2D fallback'}`, 'PortfolioShell');
      }, TIMING.LOADING_MIN_MS);
      return () => clearTimeout(timer);
    }
  }, [isDetecting, setLoading]); // is3DMode intentionally excluded — log only, not a dep

  // Handle deep-link project navigation
  useEffect(() => {
    if (initialProjectSlug && !isLoading && is3DMode) {
      selectProject(initialProjectSlug);
    }
  }, [initialProjectSlug, isLoading, is3DMode, selectProject]);

  // Show 2D fallback if WebGL not supported
  if (!isDetecting && !is3DMode) {
    return <FallbackPortfolio />;
  }

  return (
    <div
      style={{ width: '100vw', position: 'relative' }}
      data-app-ready={!isLoading ? 'true' : undefined}
    >
      {/* Loading overlay */}
      <LoadingScreen isComplete={!isLoading} />

      {!isLoading && is3DMode && (
        <>
          {/* Scrollable container — scroll height provides distance for GSAP */}
          <main
            style={{ height: `${SCENE.SCROLL_HEIGHT_VH}vh`, position: 'relative' }}
            aria-label="3D Portfolio Experience"
          >
            {/* Fixed viewport wrapper — stays in view while page scrolls */}
            <div
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
              }}
            >
              {/* ── 3D Canvas (wrapped in error boundary) ────── */}
              <CanvasErrorBoundary onFallback={() => set3DMode(false)}>
                <Universe />
              </CanvasErrorBoundary>

              {/* ── Vignette overlay — frames the scene edges */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'radial-gradient(ellipse at center, transparent 40%, rgba(8,12,20,0.6) 100%)',
                  pointerEvents: 'none',
                  zIndex: 1,
                }}
              />

              {/* ── UI Overlays ───────────────────────────────── */}
              <HeroText />
              <NavOverlay />
              <ProjectModal />
              <AudioToggle />
              <ContactDock />
              <ScrollProgress />
              <CursorGlow />

              {/* aria-live region — announces section changes to screen readers */}
              <div
                role="status"
                aria-live="polite"
                aria-atomic="true"
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  padding: 0,
                  margin: '-1px',
                  overflow: 'hidden',
                  clip: 'rect(0,0,0,0)',
                  whiteSpace: 'nowrap',
                  border: 0,
                }}
              >
                {activeScene ? `Now viewing: ${activeScene} section` : ''}
              </div>
            </div>
          </main>
        </>
      )}
    </div>
  );
}
