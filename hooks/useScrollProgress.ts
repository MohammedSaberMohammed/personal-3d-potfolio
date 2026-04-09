'use client';

/**
 * Global scroll-progress tracker using GSAP ScrollTrigger.
 *
 * Monitors #scroll-container (≈650vh of content split into 5 sections)
 * and writes `scrollProgress` (0-1) and `activeSection` (0-4) to useUIStore.
 * Awards XP via useGameStore.visitDistrict when a section is entered for the
 * first time.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore } from '@/store/useUIStore';
import { useGameStore } from '@/store/useGameStore';

/** Map section indices → district IDs for XP rewards. */
const SECTION_DISTRICT_MAP: readonly string[] = [
  'neon-plaza',
  'the-forge',
  'the-archive',
  'the-mainframe',
  'the-signal-tower',
] as const;

/**
 * Section boundaries expressed as fractions of total scroll height (≈650vh).
 * Each entry marks the *start* of the section in normalized [0, 1] space.
 *
 *   Section 0  Hero        0vh – 100vh   →  0.000 – 0.154
 *   Section 1  Projects  100vh – 250vh   →  0.154 – 0.385
 *   Section 2  Experience 250vh – 400vh  →  0.385 – 0.615
 *   Section 3  Skills    400vh – 550vh   →  0.615 – 0.846
 *   Section 4  Contact   550vh – 650vh   →  0.846 – 1.000
 */
const SECTION_STARTS = [0, 100 / 650, 250 / 650, 400 / 650, 550 / 650];

function sectionFromProgress(progress: number): number {
  for (let i = SECTION_STARTS.length - 1; i >= 0; i--) {
    if (progress >= SECTION_STARTS[i]) return i;
  }
  return 0;
}

export function useScrollProgress(): void {
  /** Track which sections have already awarded XP in this session. */
  const visitedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    // Register the plugin once — idempotent in GSAP 3.
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: '#scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress; // 0 → 1

        // Write to Zustand (non-reactive set — avoids unnecessary re-renders).
        useUIStore.getState().setScrollProgress(progress);

        const section = sectionFromProgress(progress);
        const currentSection = useUIStore.getState().activeSection;

        if (section !== currentSection) {
          useUIStore.getState().setActiveSection(section);
        }

        // Award XP for first visit to each section.
        if (!visitedRef.current.has(section)) {
          visitedRef.current.add(section);
          const districtId = SECTION_DISTRICT_MAP[section];
          if (districtId) {
            useGameStore.getState().visitDistrict(districtId);
          }
        }
      },
    });

    return () => {
      trigger.kill();
      // Clean up any other ScrollTrigger instances created in this scope.
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);
}
