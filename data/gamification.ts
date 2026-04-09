/**
 * XP thresholds, level titles, and XP source values.
 * Per spec gamification system table.
 */

export const LEVEL_CONFIG = [
  { level: 1, title: 'Visitor', xpRequired: 0 },
  { level: 2, title: 'Explorer', xpRequired: 300 },
  { level: 3, title: 'Investigator', xpRequired: 700 },
  { level: 4, title: 'Agent', xpRequired: 1200 },
  { level: 5, title: 'Architect', xpRequired: 2000 },
] as const;

export const XP_SOURCES = {
  DISTRICT_ENTER: 100,
  TERMINAL_INTERACT: 50,
  EASTER_EGG: 150,
  CONTACT_FORM: 200,
  CV_VIEW: 75,
} as const;

/**
 * Calculate level from XP total.
 */
export function getLevelFromXP(xp: number): { level: number; title: string } {
  for (let i = LEVEL_CONFIG.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_CONFIG[i].xpRequired) {
      return { level: LEVEL_CONFIG[i].level, title: LEVEL_CONFIG[i].title };
    }
  }
  return { level: 1, title: 'Visitor' };
}

/**
 * Get XP needed for next level. Returns 0 if max level.
 */
export function getXPToNextLevel(xp: number): number {
  const current = getLevelFromXP(xp);
  if (current.level >= 5) return 0;
  return LEVEL_CONFIG[current.level].xpRequired - xp;
}

/**
 * Get the XP threshold for the current level and next level.
 */
export function getLevelProgress(xp: number): {
  currentThreshold: number;
  nextThreshold: number;
  progress: number;
} {
  const { level } = getLevelFromXP(xp);
  const currentThreshold = LEVEL_CONFIG[level - 1].xpRequired;
  const nextThreshold = level >= 5 ? LEVEL_CONFIG[4].xpRequired : LEVEL_CONFIG[level].xpRequired;
  const range = nextThreshold - currentThreshold;
  const progress = range > 0 ? (xp - currentThreshold) / range : 1;
  return { currentThreshold, nextThreshold, progress: Math.min(progress, 1) };
}
