import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * User preferences — sound, performance tier, volume.
 * Persisted to localStorage.
 * Per contracts/store-contracts.md.
 */

interface SettingsStore {
  isSoundEnabled: boolean;
  performanceTier: 1 | 2 | 3 | 4;
  masterVolume: number;

  toggleSound: () => void;
  setPerformanceTier: (tier: 1 | 2 | 3 | 4) => void;
  setMasterVolume: (volume: number) => void;
}

export const useSettingsStore = create<SettingsStore>()(
  persist(
    (set) => ({
      isSoundEnabled: false,
      performanceTier: 1 as 1 | 2 | 3 | 4,
      masterVolume: 0.5,

      toggleSound: () => set((state) => ({ isSoundEnabled: !state.isSoundEnabled })),

      setPerformanceTier: (tier) => set({ performanceTier: tier }),

      setMasterVolume: (volume) => set({ masterVolume: Math.max(0, Math.min(1, volume)) }),
    }),
    {
      name: 'neon-district-settings',
    }
  )
);
