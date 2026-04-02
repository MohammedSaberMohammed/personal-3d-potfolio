/**
 * useGhostMemory — thin wrapper around the store's visitedProjects list.
 *
 * Provides a Set<number> for O(1) membership checks and a stable
 * markVisited callback.
 *
 * Per contracts/component-interfaces.md useGhostMemory hook interface.
 */

import { useCallback } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface UseGhostMemoryResult {
  visited: Set<number>;
  markVisited: (index: number) => void;
}

export function useGhostMemory(): UseGhostMemoryResult {
  const visitedProjects = usePortfolioStore((s) => s.visitedProjects);
  const addVisitedProject = usePortfolioStore((s) => s.addVisitedProject);

  const markVisited = useCallback(
    (index: number) => {
      addVisitedProject(index);
    },
    [addVisitedProject]
  );

  return {
    visited: new Set(visitedProjects),
    markVisited,
  };
}
