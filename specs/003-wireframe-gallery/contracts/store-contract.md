# Contract: Zustand Store — `usePortfolioStore`

**File**: `store/usePortfolioStore.ts`
**Purpose**: Single source of truth bridging DOM events (scroll, mouse, resize) to the canvas layer. Canvas components read from this store via `usePortfolioStore(selector)`. DOM/UI components write to it via actions.

---

## State Shape

```typescript
interface PortfolioStore {
  // --- Gallery Scroll ---
  galleryProgress: number; // Current lerped progress (0–1). READ by canvas.
  targetProgress: number; // Target set by input events. WRITTEN by scroll hooks.
  isScrolling: boolean; // True while active scroll input detected.
  isSnapping: boolean; // True during GSAP snap-to-project tween.
  activeProjectIndex: number; // 0..N-1 index of nearest project. Derived from progress.

  // --- Dive / Detail State ---
  isDiving: boolean; // True during dive animation sequence.
  isInDetailView: boolean; // True when inside a project's detail view.
  detailSectionIndex: number; // Active content section (0..S-1) within detail view.

  // --- Visual / Ghost Memory ---
  visitedProjects: number[]; // Array of project indices previously visited.
  isEntranceComplete: boolean; // True after boot entrance sequence finishes.

  // --- Input ---
  mousePosition: { x: number; y: number }; // Normalised screen coords (-1..1).
  cursorWorldPosition: { x: number; y: number; z: number }; // Unprojected for shader.

  // --- Performance / Mode ---
  postFXEnabled: boolean; // Auto-toggled by PerformanceMonitor.
  is3DMode: boolean; // False = render 2D FallbackPortfolio.
  isLoading: boolean; // True while R3F initialises.

  // --- Actions ---
  setGalleryProgress: (p: number) => void;
  setTargetProgress: (p: number) => void;
  setIsScrolling: (s: boolean) => void;
  setIsSnapping: (s: boolean) => void;
  setActiveProjectIndex: (i: number) => void;
  setIsDiving: (d: boolean) => void;
  setIsInDetailView: (d: boolean) => void;
  setDetailSectionIndex: (i: number) => void;
  addVisitedProject: (i: number) => void;
  setEntranceComplete: () => void;
  setMousePosition: (x: number, y: number) => void;
  setCursorWorldPosition: (x: number, y: number, z: number) => void;
  setPostFXEnabled: (enabled: boolean) => void;
  set3DMode: (enabled: boolean) => void;
  setLoading: (loading: boolean) => void;
}
```

---

## Contracts

### `galleryProgress` / `targetProgress`

- **Range**: [0, 1] inclusive
- **galleryProgress** advances toward `targetProgress` by lerp factor 0.06 per frame in `useFrame`
- **targetProgress** is clamped to [0, 1] on every write
- **Never written by canvas** — canvas reads only

### `activeProjectIndex`

- Derived: `Math.round(galleryProgress * (projectCount - 1))`
- Updated in same `useFrame` callback as `galleryProgress`
- **Range**: [0, projectCount - 1]

### `isDiving` / `isInDetailView`

- Mutually exclusive timing: `isDiving` is true during the transition, `isInDetailView` becomes true when dive completes
- Both are false during normal gallery browsing
- Only `useDiveAnimation` hook writes these

### `visitedProjects`

- Immutable-style updates: `addVisitedProject` uses `[...prev, index]` (no duplicates check needed — re-visiting is fine; dimming is visual only)
- Read by `SpecimenBox` to apply ghost-dim material

### `postFXEnabled`

- Written by `PerformanceMonitor` callback (fps < 30 → false)
- Read by `PostFX` canvas component to conditionally render EffectComposer

---

## Layer Boundary Rules

| Direction      | Allowed                                                    | Forbidden                   |
| -------------- | ---------------------------------------------------------- | --------------------------- |
| Canvas → Store | `usePortfolioStore(selector)` read                         | Direct DOM events           |
| UI → Store     | Actions via `usePortfolioStore(s => s.action)`             | Importing canvas components |
| Store → Canvas | Read via `useFrame` → `usePortfolioStore.getState()`       | DOM manipulation            |
| Store → UI     | Read via `usePortfolioStore(selector)` in React components | Three.js imports            |

**`getState()` in `useFrame`**: Preferred over `usePortfolioStore(selector)` inside `useFrame` to avoid unnecessary re-renders. Use the selector form only in React component render scope.
