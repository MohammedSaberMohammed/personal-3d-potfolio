/**
 * Zustand global state store — the SOLE communication channel between
 * the Canvas layer and the UI overlay layer.
 * Per constitution Art II §2.5, Art III §3.1.
 *
 * Active Theory scroll-driven architecture:
 * - scrollProgress (0-1) bridges DOM scroll events to canvas camera
 * - mousePosition drives subtle camera parallax
 * - activeScene is set by IntersectionObserver (useSectionObserver hook)
 */

import { create } from 'zustand';
import type { SectionName } from '@/lib/constants';
import { SECTION_NAMES } from '@/lib/constants';

// ─── State Shape ─────────────────────────────────────────────────────────────

interface PortfolioState {
  // ── Scroll State ──
  /** Normalized scroll progress (0 = top, 1 = bottom) — written by DOM, read by canvas */
  scrollProgress: number;
  setScrollProgress: (p: number) => void;

  // ── Mouse State ──
  /** Normalized mouse position (-1..1 each axis) — for camera parallax */
  mousePosition: { x: number; y: number };
  setMousePosition: (x: number, y: number) => void;

  // ── Scene State ──
  /** Current visible section — set by IntersectionObserver */
  activeScene: SectionName;
  setActiveScene: (scene: SectionName) => void;

  // ── Visual State ──
  /** PostFX enabled — auto-disabled on low FPS */
  postFXEnabled: boolean;
  setPostFXEnabled: (enabled: boolean) => void;

  // ── UI State ──
  /** Whether the loading screen is visible */
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
  /** Whether 3D mode is active (vs 2D fallback) */
  is3DMode: boolean;
  set3DMode: (is3D: boolean) => void;
  /** Mobile hamburger menu open state */
  isMobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;

  // ── Navigation Actions ──
  /** Smooth-scroll to a section element by name */
  scrollToSection: (section: SectionName) => void;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const usePortfolioStore = create<PortfolioState>((set) => ({
  scrollProgress: 0,
  setScrollProgress: (p) => set({ scrollProgress: p }),

  mousePosition: { x: 0, y: 0 },
  setMousePosition: (x, y) => set({ mousePosition: { x, y } }),

  activeScene: 'hero',
  setActiveScene: (scene) => set({ activeScene: scene }),

  postFXEnabled: true,
  setPostFXEnabled: (enabled) => set({ postFXEnabled: enabled }),

  isLoading: true,
  setLoading: (loading) => set({ isLoading: loading }),

  is3DMode: false,
  set3DMode: (is3D) => set({ is3DMode: is3D }),

  isMobileNavOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),

  scrollToSection: (section) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(section);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  },
}));
