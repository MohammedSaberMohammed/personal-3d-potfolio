# Contract: Key Component Props Interfaces

**Branch**: `003-wireframe-gallery` | **Date**: 2026-04-02

These are the public props contracts for the primary new components. All props must be explicitly typed (no implicit `any`).

---

## Canvas Components (`components/canvas/`)

### `InfiniteConveyor`

```typescript
interface InfiniteConveyorProps {
  projects: Project[]; // Ordered list of projects to display (6 items)
}
```

Reads `galleryProgress`, `isDiving`, `isInDetailView` from store internally. Renders all `SpecimenBox` components and owns `ConveyorCamera`.

---

### `SpecimenBox`

```typescript
interface SpecimenBoxProps {
  item: ConveyorItem; // World position, project data, side
  isActive: boolean; // True when this is the nearest/snapped-to project
  isVisited: boolean; // True when this project has been dived into
  onDive: () => void; // Callback when user clicks to dive in
}
```

---

### `WireframeSculpture`

```typescript
interface WireframeSculptureProps {
  shape: ShapeType; // Which geometry primitive to render
  color: string; // Hex stroke color
  size: number; // Scale multiplier
  interactionMode: 'idle' | 'hover' | 'clicked';
  onHoverChange: (hovering: boolean) => void;
  onClick: () => void;
}
```

Owns its own ShaderMaterial with uniforms `uTime`, `uQuantizedTime`, `uJitterAmp`, `uJitterFreq`, `uGlowIntensity`, `uCursorPos`.

---

### `ProjectDetailOrbit`

```typescript
interface ProjectDetailOrbitProps {
  project: Project; // Project data to render
  sections: ContentSection[]; // Ordered content sections
  activeSectionIndex: number; // Which section is currently in view
  onExit: () => void; // Callback to trigger exit animation
}
```

Renders expanded sculpture + `SpatialTextBlock` + `LeaderLine` instances. Owns orbital camera rotation.

---

### `SpatialTextBlock`

```typescript
interface SpatialTextBlockProps {
  text: string | string[]; // Content to render
  label?: string; // Optional section label
  position: [number, number, number];
  depthLayer: 'title' | 'mid' | 'foreground';
  revealProgress: number; // 0–1, drives stroke-draw reveal animation
  onHover: (hovering: boolean) => void;
}
```

---

### `LeaderLine`

```typescript
interface LeaderLineProps {
  fromPosition: THREE.Vector3; // Text anchor world position
  toPosition: THREE.Vector3; // Target vertex world position (updated each frame by parent)
  opacity: number; // 0–1, fades in with revealProgress
}
```

---

### `ConveyorCamera`

```typescript
// No props — reads all state from Zustand store.
// Owns GSAP timelines for dive and exit sequences.
// Owns useFrame for continuous conveyor lerp.
```

---

### `DataDust`

```typescript
interface DataDustProps {
  count?: number; // Particle count (default: 200 desktop, 80 mobile)
  scrollVelocity: number; // 0–1, drives streak elongation via shader uniform
}
```

---

### `PerspectiveGrid`

```typescript
interface PerspectiveGridProps {
  vanishingPointZ?: number; // Z depth of vanishing point (default: -200)
  maxOpacity?: number; // Near-plane opacity (default: 0.25)
  entranceProgress?: number; // 0–1, drives grid draw-in during entrance sequence
}
```

---

### `FragmentShatter`

```typescript
interface FragmentShatterProps {
  color: string; // Match hologram container color
  onComplete: () => void; // Called when shatter animation finishes
}
// Triggered imperatively via ref: shatterRef.current.trigger()
```

---

### `PostFX`

```typescript
// No props — reads postFXEnabled, isDiving, isInDetailView, galleryProgress from store.
// Manages EffectComposer with: Bloom, DepthOfField, ChromaticAberration,
// Vignette, FilmGrainEffect, ScanlineEffect.
// Disables all effects when postFXEnabled=false.
```

---

## UI Components (`components/ui/`)

### `GalleryHUD`

```typescript
interface GalleryHUDProps {
  projects: Project[]; // For mini-map rendering
  visible: boolean; // False during dive/detail view (fades out)
}
```

---

### `MiniMap`

```typescript
interface MiniMapProps {
  projectCount: number;
  progress: number; // 0–1 from galleryProgress
  visitedIndices: number[];
  activeIndex: number;
}
```

---

### `RingCursor`

```typescript
// No props — reads mousePosition from store.
// Renders a <div> ring cursor that replaces the default OS cursor.
// Applies 'expanded' CSS class on interactive element hover.
// Applies 'drag' CSS class when isDragging.
```

---

### `EntranceOverlay`

```typescript
interface EntranceOverlayProps {
  onComplete: () => void; // Called when entrance sequence reaches 'complete' phase
  skipAnimation?: boolean; // True when prefers-reduced-motion
}
```

---

## Hook Interfaces

### `useConveyorScroll`

```typescript
function useConveyorScroll(projectCount: number): void;
// Attaches wheel, touch, and mousedown/mousemove/mouseup listeners.
// Writes targetProgress to store; manages debounced snap timer.
// Cleans up on unmount.
```

### `useDiveAnimation`

```typescript
function useDiveAnimation(): {
  triggerDive: (projectIndex: number) => void;
  triggerExit: () => void;
};
// Returns stable callbacks. Internally owns GSAP timelines for dive + exit sequences.
// Writes isDiving, isInDetailView, detailSectionIndex to store.
```

### `useWireframeState`

```typescript
function useWireframeState(): {
  mode: 'idle' | 'hover' | 'clicked';
  setMode: (mode: 'idle' | 'hover' | 'clicked') => void;
  jitterFreq: number;
  jitterAmp: number;
  glowIntensity: number;
};
// Local hook per WireframeSculpture instance. Not in global store.
```

### `useGhostMemory`

```typescript
function useGhostMemory(): {
  visited: Set<number>;
  markVisited: (index: number) => void;
};
// Thin wrapper around store's visitedProjects.
```
