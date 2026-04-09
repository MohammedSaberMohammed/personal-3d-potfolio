'use client';

/**
 * V4 zone transition — color wash flash + particle crossfade hint.
 *
 * Listens to `activeSection` in useUIStore. On every change, fires a
 * full-screen color flash (15% peak opacity, 100ms in / 320ms out)
 * tinted with the incoming section's dominant color.
 *
 * This is the "you've entered somewhere new" beat from V4 spec.
 * Combined with the per-section --bg-hue rotation already driven from
 * useScrollProgress, the visitor gets:
 *   1. Brief color wash flash on this overlay
 *   2. Slow background tint shift (1.6s)
 *   3. Mesh blob crossfade
 *
 * Respects prefers-reduced-motion (skips flash entirely).
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useUIStore } from '@/store/useUIStore';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const SECTION_FLASH_COLORS = [
  'rgba(0, 240, 255, 0.18)', // Plaza — cyan
  'rgba(0, 255, 65, 0.18)', // Forge — green
  'rgba(139, 0, 255, 0.20)', // Archive — purple
  'rgba(255, 184, 0, 0.16)', // Mainframe — amber
  'rgba(255, 0, 229, 0.20)', // Signal — magenta
];

export default function ZoneFlash() {
  const flashRef = useRef<HTMLDivElement>(null);
  const activeSection = useUIStore((s) => s.activeSection);
  const prevSectionRef = useRef<number>(activeSection);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    if (activeSection === prevSectionRef.current) return;
    prevSectionRef.current = activeSection;

    const el = flashRef.current;
    if (!el) return;

    const color = SECTION_FLASH_COLORS[activeSection] ?? SECTION_FLASH_COLORS[0];
    el.style.background = `radial-gradient(ellipse at center, ${color}, transparent 70%)`;

    gsap.killTweensOf(el);
    gsap.fromTo(
      el,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.1,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(el, { opacity: 0, duration: 0.32, ease: 'power2.in' });
        },
      }
    );
  }, [activeSection, reducedMotion]);

  return (
    <div
      ref={flashRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0"
      style={{ zIndex: 6, opacity: 0, mixBlendMode: 'screen' }}
    />
  );
}
