/**
 * Named constants for the Neon District cyberpunk portfolio.
 * All magic numbers live here — never hardcoded in components.
 */

// ─── Color Palette ─────────────────────────────────────────────────────────

export const COLORS = {
  VOID: '#030308',
  SURFACE: '#0A0A1A',
  NEON_CYAN: '#00F0FF',
  NEON_MAGENTA: '#FF00E5',
  NEON_AMBER: '#FFB800',
  TEXT_PRIMARY: '#E0E0FF',
  TEXT_MUTED: '#6B7194',
} as const;

/** Three.js hex colors (0x prefix) */
export const THREE_COLORS = {
  VOID: 0x030308,
  SURFACE: 0x0a0a1a,
  NEON_CYAN: 0x00f0ff,
  NEON_MAGENTA: 0xff00e5,
  NEON_PURPLE: 0x8b00ff,
  NEON_AMBER: 0xffb800,
  NEON_GREEN: 0x00ff41,
  AMBIENT_DARK: 0x0a1628,
  WARM_KEY: 0xfff5e0,
} as const;

/** Per-section colors as Three.js hex (matches V6 Layer 2 hue map). */
export const SECTION_COLORS_3D = [
  THREE_COLORS.NEON_CYAN, // Plaza
  THREE_COLORS.NEON_GREEN, // Forge
  THREE_COLORS.NEON_PURPLE, // Archive
  THREE_COLORS.NEON_AMBER, // Mainframe
  THREE_COLORS.NEON_MAGENTA, // Signal Tower
] as const;

// ─── Isometric Camera ──────────────────────────────────────────────────────

export const CAMERA = {
  /** Camera offset from character [x, y, z] */
  OFFSET_X: 10,
  OFFSET_Y: 14,
  OFFSET_Z: 10,
  /** Orthographic zoom factor */
  ZOOM: 18,
  /** Follow damping factor (lower = smoother lag) */
  FOLLOW_DAMPING: 0.08,
  /** District transition duration (seconds) */
  TRANSITION_DURATION: 0.8,
  TRANSITION_EASE: 'power2.inOut',
  NEAR: 0.1,
  FAR: 500,
} as const;

// ─── Character Movement ─────────────────────────────────────────────────────

export const CHARACTER = {
  /** Movement speed (units per second) */
  SPEED: 5,
  /** Collider half-extents [x, y, z] */
  COLLIDER_HALF_X: 0.3,
  COLLIDER_HALF_Y: 0.8,
  COLLIDER_HALF_Z: 0.3,
} as const;

// ─── Interaction ────────────────────────────────────────────────────────────

export const INTERACTION = {
  /** Default proximity radius for interactables */
  DEFAULT_RADIUS: 2.5,
  /** Prompt float height above interactable */
  PROMPT_HEIGHT: 2.0,
} as const;

// ─── XP & Gamification ──────────────────────────────────────────────────────

export const XP = {
  DISTRICT_ENTER: 100,
  TERMINAL_INTERACT: 50,
  EASTER_EGG: 150,
  CONTACT_FORM: 200,
  CV_VIEW: 75,
} as const;

export const LEVEL_THRESHOLDS = [0, 300, 700, 1200, 2000] as const;

export const LEVEL_TITLES = ['Visitor', 'Explorer', 'Investigator', 'Agent', 'Architect'] as const;

// ─── Post-Processing ────────────────────────────────────────────────────────

export const POST_FX = {
  BLOOM_INTENSITY: 1.2,
  BLOOM_THRESHOLD: 0.6,
  BLOOM_SMOOTHING: 0.4,
  CHROMATIC_OFFSET: 0.003,
  VIGNETTE_DARKNESS: 0.7,
  VIGNETTE_OFFSET: 0.3,
  NOISE_OPACITY: 0.06,
} as const;

// ─── Particles ──────────────────────────────────────────────────────────────

export const PARTICLES = {
  RAIN_TIER1: 1000,
  RAIN_TIER2: 500,
  RAIN_TIER3: 100,
  RAIN_TIER4: 0,
  DATA_DUST: 200,
} as const;

// ─── Timing ─────────────────────────────────────────────────────────────────

export const TIMING = {
  LOADING_MIN_MS: 500,
  PANEL_SLIDE_MS: 300,
  ACHIEVEMENT_TOAST_MS: 3000,
  LEVEL_UP_MS: 2500,
  CAMERA_TRANSITION_MS: 800,
} as const;

// ─── Performance Tiers ──────────────────────────────────────────────────────

export interface TierConfig {
  label: string;
  postProcessing: boolean;
  bloomOnly: boolean;
  rainParticles: number;
  reflections: 'ssr' | 'cubemap' | 'none';
  shadows: boolean;
  textureQuality: 'high' | 'compressed' | 'low';
  lodBias: number;
  targetFps: number;
}

export const TIER_CONFIGS: Record<1 | 2 | 3 | 4, TierConfig> = {
  1: {
    label: 'High',
    postProcessing: true,
    bloomOnly: false,
    rainParticles: PARTICLES.RAIN_TIER1,
    reflections: 'ssr',
    shadows: true,
    textureQuality: 'high',
    lodBias: 0,
    targetFps: 60,
  },
  2: {
    label: 'Mid',
    postProcessing: true,
    bloomOnly: true,
    rainParticles: PARTICLES.RAIN_TIER2,
    reflections: 'cubemap',
    shadows: false,
    textureQuality: 'compressed',
    lodBias: 1,
    targetFps: 45,
  },
  3: {
    label: 'Mobile',
    postProcessing: false,
    bloomOnly: false,
    rainParticles: PARTICLES.RAIN_TIER3,
    reflections: 'none',
    shadows: false,
    textureQuality: 'low',
    lodBias: 2,
    targetFps: 30,
  },
  4: {
    label: 'Fallback',
    postProcessing: false,
    bloomOnly: false,
    rainParticles: PARTICLES.RAIN_TIER4,
    reflections: 'none',
    shadows: false,
    textureQuality: 'low',
    lodBias: 2,
    targetFps: 0,
  },
} as const;

// ─── GPU Detection ──────────────────────────────────────────────────────────

export const GPU = {
  MIN_TIER_3D: 2,
  MIN_FPS_3D: 24,
  CACHE_KEY: 'neon_district_gpu_tier',
  CACHE_DAYS: 7,
  DOWNGRADE_THRESHOLD_FRAMES: 180,
} as const;

// ─── District IDs ───────────────────────────────────────────────────────────

export const DISTRICT_IDS = {
  NEON_PLAZA: 'neon-plaza',
  THE_FORGE: 'the-forge',
  THE_ARCHIVE: 'the-archive',
  THE_MAINFRAME: 'the-mainframe',
  THE_SIGNAL_TOWER: 'the-signal-tower',
} as const;

export type DistrictId = (typeof DISTRICT_IDS)[keyof typeof DISTRICT_IDS];
