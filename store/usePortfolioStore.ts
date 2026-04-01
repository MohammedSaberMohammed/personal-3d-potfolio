/**
 * Zustand global state store — the SOLE communication channel between
 * the Canvas layer and the UI overlay layer.
 * Per contracts/store-contract.md and constitution Art II §2.5, Art III §3.1.
 *
 * State shape follows PortfolioState interface from data-model.md.
 */

import { create } from 'zustand';
import type { SectionName } from '@/lib/constants';

// ─── State Shape ─────────────────────────────────────────────────────────────

interface PortfolioState {
  // ── Scene State ──
  /** Scroll progress [0, 1] — updated by useScrollCamera */
  scrollProgress: number;
  /** Currently active scene section */
  activeScene: SectionName;
  /** GSAP camera target position */
  cameraTarget: { x: number; y: number; z: number };
  /** R3F render loop mode — switched to "demand" when idle to save GPU */
  frameloop: 'always' | 'demand';

  // ── UI State ──
  /** Whether the loading screen is visible */
  isLoading: boolean;
  /** Whether 3D mode is active (vs 2D fallback) */
  is3DMode: boolean;
  /** Currently selected project slug (null = none) */
  selectedProject: string | null;
  /** Whether the project modal is open */
  isModalOpen: boolean;
  /** Whether ambient audio is playing */
  isAudioEnabled: boolean;

  // ── Actions ──
  /**
   * Atomically update all scroll-derived state in a single set() call.
   * Guarantees scrollProgress, activeScene, and cameraTarget are never
   * observed in an intermediate state. Per store invariant #4.
   */
  updateScrollState: (
    progress: number,
    scene: SectionName,
    cameraTarget: { x: number; y: number; z: number }
  ) => void;
  setScrollProgress: (progress: number) => void;
  setActiveScene: (scene: SectionName) => void;
  setCameraTarget: (target: { x: number; y: number; z: number }) => void;
  setFrameloop: (mode: 'always' | 'demand') => void;
  setLoading: (loading: boolean) => void;
  set3DMode: (is3D: boolean) => void;
  /** Atomically select project and open modal — per store invariant #1 */
  selectProject: (slug: string) => void;
  /** Close modal and clear selection */
  closeModal: () => void;
  toggleAudio: () => void;
}

// ─── Store ───────────────────────────────────────────────────────────────────

/**
 * Global portfolio state store.
 *
 * Store Invariants (from contracts/store-contract.md):
 * 1. selectProject must atomically set selectedProject + isModalOpen = true
 * 2. scrollProgress is always clamped to [0, 1]
 * 3. is3DMode is set once during initialization, never toggled mid-session
 * 4. activeScene auto-updates whenever scrollProgress crosses section threshold
 */
export const usePortfolioStore = create<PortfolioState>((set) => ({
  // Initial state
  scrollProgress: 0,
  activeScene: 'hero',
  cameraTarget: { x: 0, y: 0, z: 10 },
  frameloop: 'always',
  isLoading: true,
  is3DMode: false,
  selectedProject: null,
  isModalOpen: false,
  isAudioEnabled: false,

  // Atomic scroll state update — single set() call guarantees consistency
  updateScrollState: (progress, scene, cameraTarget) =>
    set({
      scrollProgress: Math.max(0, Math.min(1, progress)),
      activeScene: scene,
      cameraTarget,
    }),

  // Individual setters retained for backward compatibility
  setScrollProgress: (progress) => set({ scrollProgress: Math.max(0, Math.min(1, progress)) }),

  setActiveScene: (scene) => set({ activeScene: scene }),

  setCameraTarget: (target) => set({ cameraTarget: target }),

  setFrameloop: (mode) => set({ frameloop: mode }),

  setLoading: (loading) => set({ isLoading: loading }),

  set3DMode: (is3D) => set({ is3DMode: is3D }),

  // Invariant #1: atomic project select + modal open
  selectProject: (slug) => set({ selectedProject: slug, isModalOpen: true }),

  closeModal: () => set({ selectedProject: null, isModalOpen: false }),

  toggleAudio: () => set((state) => ({ isAudioEnabled: !state.isAudioEnabled })),
}));
