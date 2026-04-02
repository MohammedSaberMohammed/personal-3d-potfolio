/**
 * Zustand global state store — the SOLE communication channel between
 * the Canvas layer and the UI overlay layer.
 *
 * Per constitution Art II §2.5, Art III §3.1, and contracts/store-contract.md.
 *
 * Layer boundary rules:
 *   Canvas → Store: selector reads only (no DOM events)
 *   UI → Store: actions only (no Three.js imports)
 *   useFrame: prefer usePortfolioStore.getState() over selector to avoid re-renders
 */

import { create } from 'zustand';

// ─── State Shape ─────────────────────────────────────────────────────────────

interface PortfolioStore {
  // ── Gallery Scroll ──
  /** Current lerped progress (0–1). READ by canvas. */
  galleryProgress: number;
  /** Target set by input events. WRITTEN by scroll hooks. Clamped [0,1]. */
  targetProgress: number;
  /** True while active scroll input detected. */
  isScrolling: boolean;
  /** True during GSAP snap-to-project tween. */
  isSnapping: boolean;
  /** 0..N-1 index of nearest project. Derived from galleryProgress. */
  activeProjectIndex: number;

  // ── Dive / Detail State ──
  /** True during dive animation sequence. Mutually exclusive timing with isInDetailView. */
  isDiving: boolean;
  /** True when inside a project's detail view. Set when dive completes. */
  isInDetailView: boolean;
  /** Active content section (0..S-1) within the detail view. */
  detailSectionIndex: number;

  // ── Visual / Ghost Memory ──
  /** Array of project indices previously visited (dived into). */
  visitedProjects: number[];
  /** True after the boot entrance sequence finishes. */
  isEntranceComplete: boolean;

  // ── Input ──
  /** Normalised screen coords (-1..1 per axis). Written by useMousePosition. */
  mousePosition: { x: number; y: number };
  /** Unprojected 3D world position for shader uniforms. */
  cursorWorldPosition: { x: number; y: number; z: number };

  // ── Performance / Mode ──
  /** Auto-toggled by PerformanceMonitor. Disables PostFX when fps < 30. */
  postFXEnabled: boolean;
  /** False = render 2D FallbackPortfolio (WebGL unsupported). */
  is3DMode: boolean;
  /** True while R3F initialises. */
  isLoading: boolean;

  // ── Dive / Exit Signals (UI → Canvas) ──
  /** Set by UI when user clicks a specimen box. Canvas clears it after processing. */
  pendingDiveIndex: number | null;
  /** Set by UI when user clicks Back. Canvas clears it after processing. */
  pendingExit: boolean;

  // ── Post-FX Signals ──
  /** 0–1 chromatic aberration spike (used by PostFX during exit). */
  chromaticStrength: number;

  // ── Actions ──
  setGalleryProgress: (p: number) => void;
  setTargetProgress: (p: number) => void;
  setIsScrolling: (s: boolean) => void;
  setIsSnapping: (s: boolean) => void;
  setActiveProjectIndex: (i: number) => void;
  setIsDiving: (d: boolean) => void;
  setIsInDetailView: (d: boolean) => void;
  setDetailSectionIndex: (i: number) => void;
  addVisitedProject: (i: number) => void;
  setEntranceComplete: () => void;
  setMousePosition: (x: number, y: number) => void;
  setCursorWorldPosition: (x: number, y: number, z: number) => void;
  setPostFXEnabled: (enabled: boolean) => void;
  set3DMode: (enabled: boolean) => void;
  setLoading: (loading: boolean) => void;
  setPendingDiveIndex: (index: number | null) => void;
  setPendingExit: (pending: boolean) => void;
  setChromaticStrength: (strength: number) => void;
}

// ─── Store ───────────────────────────────────────────────────────────────────

export const usePortfolioStore = create<PortfolioStore>((set) => ({
  // Gallery scroll
  galleryProgress: 0,
  targetProgress: 0,
  isScrolling: false,
  isSnapping: false,
  activeProjectIndex: 0,
  setGalleryProgress: (p) => set({ galleryProgress: p }),
  setTargetProgress: (p) => set({ targetProgress: Math.max(0, Math.min(1, p)) }),
  setIsScrolling: (s) => set({ isScrolling: s }),
  setIsSnapping: (s) => set({ isSnapping: s }),
  setActiveProjectIndex: (i) => set({ activeProjectIndex: i }),

  // Dive / detail
  isDiving: false,
  isInDetailView: false,
  detailSectionIndex: 0,
  setIsDiving: (d) => set({ isDiving: d }),
  setIsInDetailView: (d) => set({ isInDetailView: d }),
  setDetailSectionIndex: (i) => set({ detailSectionIndex: i }),

  // Visual / ghost memory
  visitedProjects: [],
  isEntranceComplete: false,
  addVisitedProject: (i) => set((state) => ({ visitedProjects: [...state.visitedProjects, i] })),
  setEntranceComplete: () => set({ isEntranceComplete: true }),

  // Input
  mousePosition: { x: 0, y: 0 },
  cursorWorldPosition: { x: 0, y: 0, z: 0 },
  setMousePosition: (x, y) => set({ mousePosition: { x, y } }),
  setCursorWorldPosition: (x, y, z) => set({ cursorWorldPosition: { x, y, z } }),

  // Performance / mode
  postFXEnabled: true,
  is3DMode: false,
  isLoading: true,
  setPostFXEnabled: (enabled) => set({ postFXEnabled: enabled }),
  set3DMode: (enabled) => set({ is3DMode: enabled }),
  setLoading: (loading) => set({ isLoading: loading }),

  // Dive / exit signals
  pendingDiveIndex: null,
  pendingExit: false,
  setPendingDiveIndex: (index) => set({ pendingDiveIndex: index }),
  setPendingExit: (pending) => set({ pendingExit: pending }),

  // Post-FX signals
  chromaticStrength: 0,
  setChromaticStrength: (strength) => set({ chromaticStrength: strength }),
}));
