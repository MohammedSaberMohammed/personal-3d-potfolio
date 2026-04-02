'use client';

/**
 * useSectionObserver — uses IntersectionObserver to track which section
 * is currently in view and updates activeScene in the store.
 *
 * Fires when a section crosses the 50% viewport threshold.
 * Used for header nav active-link highlighting and aria-live announcements.
 */

import { useEffect } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SECTION_NAMES, type SectionName } from '@/lib/constants';

export function useSectionObserver() {
  const setActiveScene = usePortfolioStore((s) => s.setActiveScene);

  useEffect(() => {
    const sections = SECTION_NAMES.map((name) => document.getElementById(name)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionName;
            if (SECTION_NAMES.includes(id)) {
              setActiveScene(id);
            }
          }
        }
      },
      { threshold: 0.5 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveScene]);
}
