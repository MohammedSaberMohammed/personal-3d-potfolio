/**
 * usePlanetClick — manages planet click → URL push + modal open.
 * Per contracts/url-routes.md and tasks.md T049.
 *
 * Communicates with canvas exclusively via Zustand store.
 * No Three.js / R3F imports.
 */
'use client';

import { useRouter } from 'next/navigation';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// ─── Return type ─────────────────────────────────────────────────────────────

interface UsePlanetClickReturn {
  /** Open project modal and push route to /projects/[slug] */
  handlePlanetClick: (slug: string) => void;
  /** Close modal and replace history entry with root path */
  handleModalClose: () => void;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Provides handlers for planet click interactions.
 *
 * handlePlanetClick — atomically opens the modal via the store (which sets
 * selectedProject + isModalOpen = true per store invariant #1), then pushes
 * the deep-link route so the URL reflects the selected project.
 *
 * handleModalClose — closes the modal via the store, then replaces the
 * current history entry with '/' so the back button behaves predictably.
 */
export function usePlanetClick(): UsePlanetClickReturn {
  const router = useRouter();
  const selectProject = usePortfolioStore((s) => s.selectProject);
  const closeModal = usePortfolioStore((s) => s.closeModal);

  const handlePlanetClick = (slug: string): void => {
    // Store invariant #1: selectProject atomically sets selectedProject + isModalOpen
    selectProject(slug);
    router.push('/projects/' + slug);
  };

  const handleModalClose = (): void => {
    closeModal();
    router.replace('/');
  };

  return { handlePlanetClick, handleModalClose };
}
