/**
 * Named constants for colors, sizes, timings, and scene boundaries.
 * All magic numbers live here — never hardcoded in components.
 * Per constitution Art VI §6.4 and Art IV §4.2.
 */

// ─── Color Palette ─────────────────────────────────────────────────────────

export const COLORS = {
  BG_DEEP: '#000000',
  BG_SURFACE: '#0a0a0a',
  ACCENT_CYAN: '#ffffff', // monochrome white accent — Active Theory aesthetic
  ACCENT_WARM: '#f4a261', // warm amber — highlights and CTA
  ACCENT_VIOLET: '#7c3aed',
  ACCENT_GREEN: '#10b981',
  TEXT_PRIMARY: '#e2e8f0',
  TEXT_MUTED: '#555555',
} as const;

/** Three.js hex colors (0x prefix) */
export const THREE_COLORS = {
  BG_DEEP: 0x000000,
  ACCENT_CYAN: 0xffffff,
  ACCENT_WARM: 0xf4a261,
  ACCENT_VIOLET: 0x7c3aed,
  ACCENT_GREEN: 0x10b981,
  AMBIENT_BLUE: 0x0a1628,
  WARM_KEY: 0xfff5e0,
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
  BLOOM_INTENSITY: 0.15,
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
  LOADING_MIN_MS: 800,
  /** Camera transition duration (1.2s fly-to) */
  CAMERA_TRANSITION_MS: 1200,
  /** Particle scale-in animation duration */
  PARTICLE_SCALEIN_MS: 800,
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
