'use client';

/**
 * Global scroll-progress tracker using GSAP ScrollTrigger.
 *
 * Two responsibilities:
 *   1. Drive `scrollProgress` (0-1) across the full document for the
 *      progress bar and any 3D scroll-rigged components.
 *   2. Detect the *active* section via per-section ScrollTriggers.
 *      This is robust to dynamic document height (e.g. The Forge is now
 *      a pinned horizontal-scroll section, so the document grows beyond
 *      650vh and any hardcoded fraction would be wrong).
 *
 * On section change it also:
 *   - Awards XP via useGameStore.visitDistrict (first visit only)
 *   - Sets per-section CSS custom props on :root (--bg-hue, --section-color)
 *     so the V6 Layer 2 hue-shift system can crossfade.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useUIStore } from '@/store/useUIStore';
import { useGameStore } from '@/store/useGameStore';

const SECTION_IDS: readonly string[] = [
  'section-hero',
  'section-projects',
  'section-experience',
  'section-skills',
  'section-contact',
] as const;

const SECTION_DISTRICT_MAP: readonly string[] = [
  'neon-plaza',
  'the-forge',
  'the-archive',
  'the-mainframe',
  'the-signal-tower',
] as const;

/** Per-section CSS custom property values for the V6 hue-shift system. */
const SECTION_HUES: readonly number[] = [180, 120, 270, 40, 310];
const SECTION_COLORS: readonly string[] = [
  '#00F0FF', // Plaza — cyan
  '#00FF41', // Forge — green
  '#8B00FF', // Archive — purple
  '#FFB800', // Mainframe — amber
  '#FF00E5', // Signal Tower — magenta
];

function applySectionTokens(section: number): void {
  const root = document.documentElement;
  root.style.setProperty('--bg-hue', String(SECTION_HUES[section] ?? 200));
  root.style.setProperty('--section-color', SECTION_COLORS[section] ?? '#00F0FF');
}

export function useScrollProgress(): void {
  const visitedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // (1) Global document-wide scroll progress for the progress bar
    const globalTrigger = ScrollTrigger.create({
      trigger: '#scroll-container',
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        useUIStore.getState().setScrollProgress(self.progress);
      },
    });

    // (2) Per-section active-section detection
    const setActive = (section: number) => {
      const current = useUIStore.getState().activeSection;
      if (section === current) return;
      useUIStore.getState().setActiveSection(section);
      applySectionTokens(section);

      if (!visitedRef.current.has(section)) {
        visitedRef.current.add(section);
        const districtId = SECTION_DISTRICT_MAP[section];
        if (districtId) {
          useGameStore.getState().visitDistrict(districtId);
        }
      }
    };

    const sectionTriggers: ScrollTrigger[] = SECTION_IDS.map((id, index) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 50%',
        end: 'bottom 50%',
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      })
    );

    // Initial section apply
    applySectionTokens(useUIStore.getState().activeSection);

    return () => {
      globalTrigger.kill();
      sectionTriggers.forEach((t) => t.kill());
    };
  }, []);
}
