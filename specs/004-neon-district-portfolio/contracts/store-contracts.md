# Store Contracts: Zustand State Interfaces

**Purpose**: Define the public interface of each Zustand store for Canvas/UI layer communication.

## useGameStore

The central game state store. Persisted to localStorage.

```typescript
interface GameStore {
  // State
  xp: number;
  level: number;
  levelTitle: string;
  visitedDistricts: string[];
  interactedElements: string[];
  achievements: string[];
  easterEggs: string[];
  sessionStartTime: number;

  // Actions
  addXP: (amount: number, source: string) => void;
  visitDistrict: (districtId: string) => void;
  interactElement: (elementId: string) => void;
  unlockAchievement: (achievementId: string) => void;
  discoverEasterEgg: (eggId: string) => void;
  resetProgress: () => void;
}
```

**Behavior**:

- `addXP`: Deduplicates sources (district/element visits only award XP once). Recalculates level after XP change.
- `visitDistrict`: Adds to visitedDistricts if not present, calls `addXP(100, "district:{id}")`.
- `interactElement`: Adds to interactedElements if not present, calls `addXP(50, "element:{id}")`.
- `unlockAchievement`: Adds to achievements. Triggers UI notification via useUIStore.
- `discoverEasterEgg`: Adds to easterEggs, calls `addXP(150, "egg:{id}")`.

## useUIStore

UI visibility and interaction state. Not persisted.

```typescript
interface UIStore {
  // State
  activeDistrict: string | null;
  activeContent: string | null;
  isQuickViewOpen: boolean;
  isPanelOpen: boolean;
  showAchievementToast: string | null;
  showLevelUp: number | null;
  isMinimapOpen: boolean;
  isLoadingComplete: boolean;

  // Actions
  setActiveDistrict: (districtId: string | null) => void;
  openContent: (contentKey: string) => void;
  closeContent: () => void;
  toggleQuickView: () => void;
  showAchievement: (achievementId: string) => void;
  dismissAchievement: () => void;
  triggerLevelUp: (level: number) => void;
  dismissLevelUp: () => void;
  toggleMinimap: () => void;
  setLoadingComplete: () => void;
}
```

## useSettingsStore

User preferences. Persisted to localStorage.

```typescript
interface SettingsStore {
  // State
  isSoundEnabled: boolean;
  performanceTier: 1 | 2 | 3 | 4;
  masterVolume: number; // 0-1

  // Actions
  toggleSound: () => void;
  setPerformanceTier: (tier: 1 | 2 | 3 | 4) => void;
  setMasterVolume: (volume: number) => void;
}
```

## Cross-Store Communication Pattern

```
Canvas Layer (3D)          Zustand Stores           UI Layer (HTML)
─────────────────      ───────────────────      ─────────────────
CharacterController  →  useGameStore.visitDistrict  →  XPBar updates
  (enters district)         ↓                           ↓
                      useUIStore.setActiveDistrict  →  DistrictLabel
                            ↓
                      achievement check            →  AchievementToast
                            ↓
                      useUIStore.showAchievement   →  Toast renders

InteractiveElement   →  useGameStore.interactElement →  XPBar updates
  (E key pressed)          ↓
                      useUIStore.openContent        →  InfoPanel slides in
```

The canvas layer writes to stores. The UI layer reads from stores. Neither imports the other directly.
