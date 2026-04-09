import { create } from 'zustand';

/**
 * UI state for V3 scroll-driven experience.
 * Tracks scroll progress, active section, and overlay visibility.
 */

interface UIStore {
  scrollProgress: number;
  activeSection: number;
  activeDistrict: string | null;
  showAchievementToast: string | null;
  showLevelUp: number | null;
  isMinimapOpen: boolean;
  isLoadingComplete: boolean;
  visitedSections: number[];

  setScrollProgress: (progress: number) => void;
  setActiveSection: (section: number) => void;
  setActiveDistrict: (districtId: string | null) => void;
  showAchievement: (achievementId: string) => void;
  dismissAchievement: () => void;
  triggerLevelUp: (level: number) => void;
  dismissLevelUp: () => void;
  toggleMinimap: () => void;
  setLoadingComplete: () => void;
  markSectionVisited: (section: number) => void;
}

const SECTION_DISTRICTS = [
  'neon-plaza',
  'the-forge',
  'the-archive',
  'the-mainframe',
  'the-signal-tower',
];

export const useUIStore = create<UIStore>()((set, get) => ({
  scrollProgress: 0,
  activeSection: 0,
  activeDistrict: 'neon-plaza',
  showAchievementToast: null,
  showLevelUp: null,
  isMinimapOpen: false,
  isLoadingComplete: false,
  visitedSections: [],

  setScrollProgress: (progress) => set({ scrollProgress: progress }),

  setActiveSection: (section) => {
    const prev = get().activeSection;
    if (section !== prev) {
      set({
        activeSection: section,
        activeDistrict: SECTION_DISTRICTS[section] || null,
      });
      get().markSectionVisited(section);
    }
  },

  setActiveDistrict: (districtId) => set({ activeDistrict: districtId }),

  showAchievement: (achievementId) => set({ showAchievementToast: achievementId }),

  dismissAchievement: () => set({ showAchievementToast: null }),

  triggerLevelUp: (level) => set({ showLevelUp: level }),

  dismissLevelUp: () => set({ showLevelUp: null }),

  toggleMinimap: () => set((state) => ({ isMinimapOpen: !state.isMinimapOpen })),

  setLoadingComplete: () => set({ isLoadingComplete: true }),

  markSectionVisited: (section) => {
    const visited = get().visitedSections;
    if (!visited.includes(section)) {
      set({ visitedSections: [...visited, section] });
    }
  },
}));
