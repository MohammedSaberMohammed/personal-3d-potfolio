import { create } from 'zustand';

interface UIState {
  activeSection: number;
  setActiveSection: (s: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeSection: 0,
  setActiveSection: (s) => set({ activeSection: s }),
}));
