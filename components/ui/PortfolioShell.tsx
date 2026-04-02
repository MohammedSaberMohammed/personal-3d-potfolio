'use client';

/**
 * PortfolioShell.tsx — UI orchestration layer.
 *
 * Active Theory scroll-driven architecture:
 * - Fixed 3D canvas as background (z-index: 0)
 * - Scrollable HTML content on top (z-index: 1)
 * - useScrollProgress writes to store; ScrollCameraRig reads from store
 *
 * Constitution: Art II §2.5 — canvas↔UI communicate only via Zustand store.
 */

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useWebGLSupport } from '@/hooks/useWebGLSupport';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useMouseParallax } from '@/hooks/useMouseParallax';
import { useSectionObserver } from '@/hooks/useSectionObserver';
import { TIMING } from '@/lib/constants';
import { projects } from '@/data/projects';
import { logger } from '@/lib/logger';

import LoadingScreen from './LoadingScreen';
import FallbackPortfolio from './FallbackPortfolio';
import { CanvasErrorBoundary } from './CanvasErrorBoundary';
import { CursorGlow } from './CursorGlow';
import { HeaderNav } from './HeaderNav';
import { MobileNav } from './MobileNav';
import { HeroSection } from './sections/HeroSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { SkillsSection } from './sections/SkillsSection';
import { ContactSection } from './sections/ContactSection';
import { Footer } from './Footer';

const Universe = dynamic(() => import('@/components/canvas/Universe'), {
  ssr: false,
  loading: () => null,
});

interface PortfolioShellProps {
  initialProjectSlug?: string;
}

export default function PortfolioShell({ initialProjectSlug }: PortfolioShellProps) {
  const { isDetecting } = useWebGLSupport();
  useReducedMotion();

  const isLoading = usePortfolioStore((s) => s.isLoading);
  const is3DMode = usePortfolioStore((s) => s.is3DMode);
  const activeScene = usePortfolioStore((s) => s.activeScene);
  const setLoading = usePortfolioStore((s) => s.setLoading);
  const set3DMode = usePortfolioStore((s) => s.set3DMode);
  const scrollToSection = usePortfolioStore((s) => s.scrollToSection);

  // Scroll-driven hooks — bridge DOM events to canvas
  useScrollProgress();
  useMouseParallax();
  useSectionObserver();

  // Dismiss loading screen after GPU detection + minimum display time
  useEffect(() => {
    if (!isDetecting) {
      const timer = setTimeout(() => {
        setLoading(false);
        logger.info(`Mode: ${is3DMode ? '3D' : '2D fallback'}`, 'PortfolioShell');
      }, TIMING.LOADING_MIN_MS);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDetecting, setLoading]);

  // Handle deep-link project navigation — scroll to the project card
  useEffect(() => {
    if (initialProjectSlug && !isLoading) {
      const proj = projects.find((p) => p.slug === initialProjectSlug);
      if (proj) {
        scrollToSection('projects');
        setTimeout(() => {
          document
            .getElementById(proj.slug)
            ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 600);
      }
    }
  }, [initialProjectSlug, isLoading, scrollToSection]);

  // 2D fallback
  if (!isDetecting && !is3DMode) {
    return <FallbackPortfolio />;
  }

  return (
    <div data-app-ready={!isLoading ? 'true' : undefined}>
      {/* Loading overlay */}
      <LoadingScreen isComplete={!isLoading} />

      {!isLoading && is3DMode && (
        <>
          {/* ── Fixed 3D background canvas ── */}
          <div style={{ position: 'fixed', inset: 0, zIndex: 0 }} aria-hidden="true">
            <CanvasErrorBoundary onFallback={() => set3DMode(false)}>
              <Universe />
            </CanvasErrorBoundary>
          </div>

          {/* ── Vignette overlay ── */}
          <div
            aria-hidden="true"
            style={{
              position: 'fixed',
              inset: 0,
              background:
                'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          {/* ── Fixed nav + mobile overlay ── */}
          <HeaderNav />
          <MobileNav />
          <CursorGlow />

          {/* ── Scrollable HTML content ── */}
          <main style={{ position: 'relative', zIndex: 2 }}>
            <HeroSection />
            <ExperienceSection />
            <AchievementsSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
            <Footer />
          </main>

          {/* aria-live region — section announcements */}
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
        </>
      )}
    </div>
  );
}
