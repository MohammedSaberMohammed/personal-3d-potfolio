/**
 * Named constants for colors, sizes, timings, and scene boundaries.
 * All magic numbers live here — never hardcoded in components.
 * Per constitution Art VI §6.4 and Art IV §4.2.
 */

// ─── Color Palette ─────────────────────────────────────────────────────────

export const COLORS = {
  BG_DEEP: '#080c14',
  BG_SURFACE: '#0d1420',
  ACCENT_CYAN: '#00d4ff',
  ACCENT_VIOLET: '#7c3aed',
  ACCENT_GREEN: '#10b981',
  TEXT_PRIMARY: '#e2e8f0',
  TEXT_MUTED: '#4a6080',
} as const;

/** Three.js hex colors (0x prefix) */
export const THREE_COLORS = {
  BG_DEEP: 0x080c14,
  ACCENT_CYAN: 0x00d4ff,
  ACCENT_VIOLET: 0x7c3aed,
  ACCENT_GREEN: 0x10b981,
  AMBIENT_BLUE: 0x0a1628,
  WARM_KEY: 0xfff5e0,
} as const;

// ─── Scene Geometry ─────────────────────────────────────────────────────────

export const SCENE = {
  /** Total scroll height in viewport heights */
  SCROLL_HEIGHT_VH: 500,
  /** Number of scene sections */
  SECTION_COUNT: 5,
  /** Camera near/far clip planes */
  CAMERA_NEAR: 0.1,
  CAMERA_FAR: 1000,
  /** Default camera FOV in degrees */
  CAMERA_FOV: 75,
} as const;

/** Scroll progress values [0–1] at which each scene section is centered */
export const SECTION_SCROLL_POSITIONS = {
  HERO: 0,
  TIMELINE: 0.25,
  PROJECTS: 0.5,
  SKILLS: 0.75,
  CONTACT: 1.0,
} as const;

export const SECTION_NAMES = ['hero', 'timeline', 'projects', 'skills', 'contact'] as const;
export type SectionName = (typeof SECTION_NAMES)[number];

// ─── Orbit Ring Sizes ────────────────────────────────────────────────────────

export const ORBIT_RADII = [8, 14, 20, 28] as const; // innermost → outermost
export const ORBIT_SPEEDS = [0.008, 0.006, 0.004, 0.002] as const; // faster = more recent

// ─── Post-Processing ─────────────────────────────────────────────────────────

export const POST_FX = {
  BLOOM_INTENSITY: 0.4,
  BLOOM_THRESHOLD: 0.85,
  BLOOM_RADIUS: 0.8,
  DOF_BOKEH_SCALE: 3,
  VIGNETTE_DARKNESS: 0.3,
  VIGNETTE_OFFSET: 0.5,
  CHROMATIC_OFFSET: 0.002,
} as const;

// ─── Particles ───────────────────────────────────────────────────────────────

export const PARTICLES = {
  /** Target count for name formation effect */
  TEXT_COUNT: 4000,
  /** Ambient floating particles */
  AMBIENT_COUNT: 800,
  /** Spread radius for initial random positions */
  SCATTER_RADIUS: 40,
} as const;

// ─── Timing (ms) ─────────────────────────────────────────────────────────────

export const TIMING = {
  /** Loading screen minimum display time */
  LOADING_MIN_MS: 800,
  /** Camera transition duration (FR-014: 1.5s) */
  CAMERA_TRANSITION_MS: 1500,
  /** Idle timeout before switching frameloop to "demand" */
  IDLE_TIMEOUT_MS: 2000,
  /** Particle assembly animation duration */
  PARTICLE_ASSEMBLY_MS: 2000,
  /** GPU benchmark frame count */
  BENCHMARK_FRAMES: 50,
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
