import type { AchievementDef, GameState } from './types';

/**
 * 8 achievement definitions for the Neon District gamification system.
 * Each condition is a pure function evaluating unlock status.
 */
export const achievements: AchievementDef[] = [
  {
    id: 'first-steps',
    name: 'First Steps',
    icon: '\u{1F3D9}',
    description: 'Leave Neon Plaza for the first time',
    condition: (state: GameState) => state.visitedDistricts.some((d) => d !== 'neon-plaza'),
  },
  {
    id: 'the-builder',
    name: 'The Builder',
    icon: '\u{1F528}',
    description: 'View all projects in The Forge',
    condition: (state: GameState) => {
      const forgeTerminals = [
        'forge-terminal-najiz',
        'forge-terminal-saip',
        'forge-terminal-mnar',
        'forge-terminal-tanafos',
        'forge-terminal-gdpt',
        'forge-terminal-npm',
      ];
      return forgeTerminals.every((t) => state.interactedElements.includes(t));
    },
  },
  {
    id: 'historian',
    name: 'Historian',
    icon: '\u{1F4DA}',
    description: 'Walk through the entire Archive timeline',
    condition: (state: GameState) => {
      const archivePillars = [
        'archive-pillar-sheenvalue',
        'archive-pillar-tvtc',
        'archive-pillar-tamkeen',
        'archive-pillar-moj',
      ];
      return archivePillars.every((p) => state.interactedElements.includes(p));
    },
  },
  {
    id: 'full-stack',
    name: 'Full Stack',
    icon: '\u{26A1}',
    description: 'Interact with all skill nodes in The Mainframe',
    condition: (state: GameState) => {
      const skillNodes = [
        'mainframe-node-frontend',
        'mainframe-node-state',
        'mainframe-node-arch',
        'mainframe-node-styling',
        'mainframe-node-backend',
        'mainframe-node-perf',
        'mainframe-node-leadership',
      ];
      return skillNodes.every((n) => state.interactedElements.includes(n));
    },
  },
  {
    id: 'connected',
    name: 'Connected',
    icon: '\u{1F4E1}',
    description: 'Submit the contact form',
    condition: (state: GameState) => state.interactedElements.includes('signal-contact'),
  },
  {
    id: 'egg-hunter',
    name: 'Egg Hunter',
    icon: '\u{1F95A}',
    description: 'Find 3 hidden easter eggs',
    condition: (state: GameState) => state.easterEggs.length >= 3,
  },
  {
    id: '100-complete',
    name: '100% Complete',
    icon: '\u{1F3C6}',
    description: 'Unlock all other achievements',
    condition: (state: GameState) => {
      const otherAchievements = [
        'first-steps',
        'the-builder',
        'historian',
        'full-stack',
        'connected',
        'egg-hunter',
        'rain-walker',
      ];
      return otherAchievements.every((a) => state.achievements.includes(a));
    },
  },
  {
    id: 'rain-walker',
    name: 'Rain Walker',
    icon: '\u{1F327}',
    description: 'Spend 3+ minutes exploring the city',
    condition: (state: GameState) => {
      const elapsed = Date.now() - state.sessionStartTime;
      return elapsed >= 3 * 60 * 1000;
    },
  },
];

/** Quick lookup map by achievement ID */
export const achievementMap = new Map(achievements.map((a) => [a.id, a]));
