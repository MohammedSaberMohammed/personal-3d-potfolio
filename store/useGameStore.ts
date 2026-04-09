import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getLevelFromXP } from '@/data/gamification';
import { achievements } from '@/data/achievements';
import { useUIStore } from './useUIStore';

/**
 * Central game state store — XP, levels, achievements, visited zones.
 * Persisted to localStorage via Zustand persist middleware.
 * Per contracts/store-contracts.md.
 */

interface GameStore {
  xp: number;
  level: number;
  levelTitle: string;
  visitedDistricts: string[];
  interactedElements: string[];
  achievements: string[];
  easterEggs: string[];
  sessionStartTime: number;

  addXP: (amount: number, source: string) => void;
  visitDistrict: (districtId: string) => void;
  interactElement: (elementId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  discoverEasterEgg: (eggId: string) => void;
  resetProgress: () => void;
  checkAchievements: () => string[];
}

const initialState = {
  xp: 0,
  level: 1,
  levelTitle: 'Visitor',
  visitedDistricts: [] as string[],
  interactedElements: [] as string[],
  achievements: [] as string[],
  easterEggs: [] as string[],
  sessionStartTime: Date.now(),
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialState,

      addXP: (amount: number, _source: string) => {
        const prevLevel = get().level;
        set((state) => {
          const newXP = state.xp + amount;
          const { level, title } = getLevelFromXP(newXP);
          return { xp: newXP, level, levelTitle: title };
        });
        // Trigger level-up UI if level changed
        const newLevel = get().level;
        if (newLevel > prevLevel) {
          useUIStore.getState().triggerLevelUp(newLevel);
        }
        // Check achievements after XP change
        const unlocked = get().checkAchievements();
        if (unlocked.length > 0) {
          useUIStore.getState().showAchievement(unlocked[0]);
        }
      },

      visitDistrict: (districtId: string) => {
        const state = get();
        if (state.visitedDistricts.includes(districtId)) return;
        set((s) => ({
          visitedDistricts: [...s.visitedDistricts, districtId],
        }));
        state.addXP(100, `district:${districtId}`);
      },

      interactElement: (elementId: string) => {
        const state = get();
        if (state.interactedElements.includes(elementId)) return;
        set((s) => ({
          interactedElements: [...s.interactedElements, elementId],
        }));
        state.addXP(50, `element:${elementId}`);
      },

      unlockAchievement: (achievementId: string) => {
        set((state) => {
          if (state.achievements.includes(achievementId)) return state;
          return { achievements: [...state.achievements, achievementId] };
        });
      },

      discoverEasterEgg: (eggId: string) => {
        const state = get();
        if (state.easterEggs.includes(eggId)) return;
        set((s) => ({ easterEggs: [...s.easterEggs, eggId] }));
        state.addXP(150, `egg:${eggId}`);
      },

      resetProgress: () => {
        set({ ...initialState, sessionStartTime: Date.now() });
      },

      checkAchievements: () => {
        const state = get();
        const gameState = {
          xp: state.xp,
          level: state.level,
          levelTitle: state.levelTitle,
          visitedDistricts: state.visitedDistricts,
          interactedElements: state.interactedElements,
          achievements: state.achievements,
          easterEggs: state.easterEggs,
          sessionStartTime: state.sessionStartTime,
        };

        const newlyUnlocked: string[] = [];
        for (const achievement of achievements) {
          if (!state.achievements.includes(achievement.id) && achievement.condition(gameState)) {
            newlyUnlocked.push(achievement.id);
          }
        }

        if (newlyUnlocked.length > 0) {
          set((s) => ({
            achievements: [...s.achievements, ...newlyUnlocked],
          }));
        }

        return newlyUnlocked;
      },
    }),
    {
      name: 'neon-district-game-state',
      partialize: (state) => ({
        xp: state.xp,
        level: state.level,
        levelTitle: state.levelTitle,
        visitedDistricts: state.visitedDistricts,
        interactedElements: state.interactedElements,
        achievements: state.achievements,
        easterEggs: state.easterEggs,
      }),
    }
  )
);
