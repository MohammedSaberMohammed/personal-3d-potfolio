/**
 * Named constants for colors, sizes, timings, and scene boundaries.
 * All magic numbers live here — never hardcoded in components.
 * Per constitution Art VI §6.4 and Art IV §4.2.
 */

// ─── Color Palette ─────────────────────────────────────────────────────────

export const COLORS = {
  BG_DEEP: '#050505',
  BG_SURFACE: '#0a0a0a',
  ACCENT_CYAN: '#ffffff', // monochrome white accent — Active Theory aesthetic
  ACCENT_WARM: '#f4a261', // warm amber — highlights and CTA
  ACCENT_VIOLET: '#7c3aed',
  ACCENT_GREEN: '#10b981',
  TEXT_PRIMARY: '#e2e8f0',
  TEXT_MUTED: '#555555',
  /** Wireframe Gallery — neon cyan primary stroke */
  WIREFRAME_PRIMARY: '#00F0FF',
  /** Wireframe Gallery — ghost white active/hover stroke */
  WIREFRAME_ACTIVE: '#F0F0F0',
  /** Wireframe Gallery — paper white text */
  TEXT_PAPER: '#F5F5F5',
} as const;

/** Three.js hex colors (0x prefix) */
export const THREE_COLORS = {
  BG_DEEP: 0x050505,
  ACCENT_CYAN: 0xffffff,
  ACCENT_WARM: 0xf4a261,
  ACCENT_VIOLET: 0x7c3aed,
  ACCENT_GREEN: 0x10b981,
  AMBIENT_BLUE: 0x0a1628,
  WARM_KEY: 0xfff5e0,
  WIREFRAME_PRIMARY: 0x00f0ff,
  WIREFRAME_ACTIVE: 0xf0f0f0,
} as const;

// ─── Scene Geometry ─────────────────────────────────────────────────────────

export const SCENE = {
  /** Number of scene sections */
  SECTION_COUNT: 5,
  /** Camera near/far clip planes */
  CAMERA_NEAR: 0.1,
  CAMERA_FAR: 1000,
  /** Default camera FOV in degrees */
  CAMERA_FOV: 75,
} as const;

export const SECTION_NAMES = ['hero', 'timeline', 'projects', 'skills', 'contact'] as const;
export type SectionName = (typeof SECTION_NAMES)[number];

export const SECTION_LABELS: Record<SectionName, string> = {
  hero: 'Home',
  timeline: 'Experience',
  projects: 'Work',
  skills: 'Expertise',
  contact: 'Contact',
};

// ─── Post-Processing ─────────────────────────────────────────────────────────

export const POST_FX = {
  BLOOM_INTENSITY: 0.4,
  BLOOM_THRESHOLD: 0.9,
  BLOOM_SMOOTHING: 0.1,
  VIGNETTE_DARKNESS: 0.5,
  VIGNETTE_OFFSET: 0.5,
  CHROMATIC_OFFSET: 0.0008,
  CHROMATIC_TRANSITION: 0.005,
} as const;

// ─── Particles ───────────────────────────────────────────────────────────────

export const PARTICLES = {
  /** Ambient floating dust particles */
  AMBIENT_COUNT: 200,
} as const;

// ─── Timing (ms) ─────────────────────────────────────────────────────────────

export const TIMING = {
  /** Loading screen minimum display time */
  LOADING_MIN_MS: 500,
  /** Camera transition duration (1.2s fly-to) */
  CAMERA_TRANSITION_MS: 1200,
  /** Particle scale-in animation duration */
  PARTICLE_SCALEIN_MS: 800,
} as const;

// ─── Conveyor Gallery ─────────────────────────────────────────────────────────

/** Infinite Conveyor layout and scroll constants */
export const CONVEYOR = {
  /** Z-axis distance between consecutive specimen boxes */
  SPACING: 20,
  /** ±X offset from the spine for each box */
  SIDE_OFFSET: 4,
  /** Default specimen box size multiplier */
  BOX_SIZE: 3,
  /** galleryProgress lerp factor per frame (0.06 ≈ heavy dolly feel) */
  LERP_FACTOR: 0.06,
  /** ms of scroll inactivity before GSAP snap fires */
  SNAP_DEBOUNCE_MS: 300,
  /** GSAP snap duration (seconds) */
  SNAP_DURATION_S: 0.6,
  /** GSAP snap ease */
  SNAP_EASE: 'power3.out',
} as const;

/** Wireframe sculpture animation constants */
export const WIREFRAME = {
  /** Idle breathing jitter frequency (Hz) */
  JITTER_IDLE_HZ: 0.5,
  /** Hover jitter frequency (Hz) */
  JITTER_HOVER_HZ: 5,
  /** Jitter vertex displacement amplitude (world units) */
  JITTER_AMP: 0.02,
  /** Back-face edge opacity */
  BACK_FACE_OPACITY: 0.2,
  /** Draft shader quantization: re-draw at 24fps */
  DRAFT_FPS: 24,
  /** Gallery camera field-of-view (degrees) */
  FOV_GALLERY: 75,
  /** Dive camera field-of-view (degrees) */
  FOV_DIVE: 30,
  /** Exit fish-eye field-of-view (degrees) */
  FOV_EXIT: 100,
} as const;

/** Dive / exit animation timing constants (seconds) */
export const DIVE_TIMING = {
  /** Phase 1: HUD + cards fade out */
  FADE_OUT_S: 0.5,
  /** Phase 2: Camera rocket-in duration */
  FLY_IN_S: 1.2,
  /** Phase 3: Orbital settle duration */
  SETTLE_S: 0.6,
  /** Maximum total dive duration */
  MAX_DIVE_S: 3,
  /** Exit anticipation lean */
  EXIT_LEAN_S: 0.15,
  /** Exit slingshot duration */
  EXIT_SLINGSHOT_S: 0.6,
  /** Exit elastic spring landing */
  EXIT_SPRING_S: 0.4,
  /** Maximum total exit duration */
  MAX_EXIT_S: 2,
} as const;

// ─── GPU Tier Thresholds ─────────────────────────────────────────────────────

export const GPU = {
  /** Minimum GPU tier for 3D mode (detect-gpu) */
  MIN_TIER_3D: 2,
  /** Minimum FPS for 3D mode */
  MIN_FPS_3D: 24,
  /** LocalStorage key for cached detection result */
  CACHE_KEY: 'portfolio_gpu_tier',
  /** Cache expiry in days */
  CACHE_DAYS: 7,
} as const;
