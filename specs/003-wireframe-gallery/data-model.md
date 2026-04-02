# Data Model: 3D Wireframe Gallery Portfolio

**Branch**: `003-wireframe-gallery` | **Date**: 2026-04-02

---

## Entities

### 1. Project (Specimen)

Extends the existing `Project` type in `data/projects.ts` with gallery-specific fields.

```typescript
type ShapeType =
  | 'box'
  | 'sphere'
  | 'tetrahedron'
  | 'torus'
  | 'octahedron'
  | 'dodecahedron'
  | 'icosahedron'
  | 'torusKnot';

interface Project {
  // Existing fields (unchanged)
  id: string; // URL slug: 'najiz', 'saip', etc.
  name: string; // Display name
  role: string; // Role on the project
  company: string; // Organisation name
  period: string; // e.g. "2022–Present"
  shortDescription: string; // 1–2 sentence hook (shown in Specimen Box on hover)
  description: string; // Full description (shown in detail view)
  technologies: string[]; // Tech stack used
  achievements: string[]; // Quantified achievements
  url?: string; // Live URL (optional)

  // New fields for wireframe gallery
  projectId: string; // Sequential display ID: "001", "002", etc.
  year: number; // Year of project (for metadata display)
  shape: ShapeType; // Geometric primitive for this specimen's sculpture
  color: string; // Hex color for this project's specimen stroke (#00F0FF default)
  size: number; // Relative size multiplier (1.0 = default)
}
```

**Project Assignment**:

| Project       | projectId | shape       | color   |
| ------------- | --------- | ----------- | ------- |
| Najiz         | 001       | box         | #00F0FF |
| SAIP          | 002       | sphere      | #FFD700 |
| Mnar          | 003       | torus       | #00C8A0 |
| Tanafos       | 004       | tetrahedron | #FF7040 |
| GDPT Licenses | 005       | octahedron  | #80C070 |
| NPM Packages  | 006       | torusKnot   | #A060FF |

**Validation rules**:

- `id` must be unique and URL-safe
- `shape` must be one of the `ShapeType` union
- `achievements` must be non-empty (required for detail view)
- `projectId` must be a zero-padded 3-digit string

---

### 2. Gallery State

Runtime state managed by Zustand store. Not persisted.

```typescript
interface GalleryState {
  // Scroll / camera progress
  galleryProgress: number; // 0–1, current lerped camera position
  targetProgress: number; // 0–1, target set by scroll events
  isScrolling: boolean; // True while scroll input active
  isSnapping: boolean; // True during GSAP snap-to-project tween

  // Active project
  activeProjectIndex: number; // Index of nearest/snapped-to project (0..N-1)

  // Dive / detail state
  isDiving: boolean; // True during dive animation
  isInDetailView: boolean; // True when inside a project detail view
  detailSectionIndex: number; // Current content section within detail view (0..S-1)

  // Visual state
  visitedProjects: Set<number>; // Indices of projects previously dived into
  isEntranceComplete: boolean; // True after boot sequence finishes

  // Input
  mousePosition: { x: number; y: number }; // Normalised -1..1, for cursor glow / shader uniforms
  cursorWorldPosition: { x: number; y: number; z: number }; // Unprojected for vertex pull shader

  // Performance
  postFXEnabled: boolean; // Auto-disabled when fps < 30
  is3DMode: boolean; // False = render FallbackPortfolio
}
```

---

### 3. ConveyorItem (World Position on Z-spine)

Computed once at mount from `data/projects.ts`. Not in Zustand — local to `InfiniteConveyor`.

```typescript
interface ConveyorItem {
  project: Project;
  index: number;
  worldPosition: [number, number, number]; // [±sideOffset, 0, -index * SPACING]
  side: 'left' | 'right'; // Alternating left/right of spine
  normalizedT: number; // 0–1, this item's position in gallery progress
}
```

**Layout constants**:

```typescript
const CONVEYOR_SPACING = 20; // Units between adjacent specimen boxes along Z
const SIDE_OFFSET = 4; // X offset left/right of spine (±4 units)
const BOX_SIZE = 3; // Holographic container edge length (units)
```

---

### 4. ContentSection (Detail View)

Maps project fields to distinct spatial vantage points in the detail view.

```typescript
interface ContentSection {
  id: string; // e.g. 'description', 'technologies', 'achievements'
  label: string; // Display label for the section
  content: string | string[]; // String for description; string[] for lists
  vantageAngle: number; // Camera orbital angle (degrees) for this section
  vantageElevation: number; // Camera elevation (degrees) for this section
  textPosition: [number, number, number]; // Local offset from sculpture centre
  textDepthLayer: 'title' | 'mid' | 'foreground'; // Z-depth stacking layer
  leaderVertexIndex?: number; // Index of sculpture vertex this section's leader line connects to
}
```

**Standard sections per project** (generated from `Project` data):

| id           | label         | textDepthLayer   | vantageAngle |
| ------------ | ------------- | ---------------- | ------------ |
| title        | —             | title (furthest) | 0°           |
| description  | Description   | mid              | 45°          |
| technologies | Technologies  | mid              | 90°          |
| achievements | Achievements  | foreground       | 135°         |
| meta         | Role / Period | foreground       | 180°         |

---

### 5. WireframeState (Per-Sculpture Runtime)

Managed per-sculpture (not in global store — local ref in `WireframeSculpture`).

```typescript
interface WireframeState {
  interactionMode: 'idle' | 'hover' | 'clicked';
  jitterFrequency: number; // Hz (0.5 idle, 5.0 hover, 0.0 clicked)
  jitterAmplitude: number; // Units (0.02 idle, 0.005 hover, 0.0 clicked)
  glowIntensity: number; // 0–1 (0.3 idle → 1.0 hover → 0.8 clicked)
}
```

---

### 6. EntranceSequenceState

Runtime state for the boot animation. Managed locally in `EntranceOverlay`.

```typescript
type EntrancePhase = 'darkness' | 'grid' | 'shapes' | 'hud' | 'complete';

interface EntranceSequenceState {
  phase: EntrancePhase;
  gridProgress: number; // 0–1, how far grid has drawn outward
  shapesVisible: boolean;
  hudVisible: boolean;
}
```

---

## State Transitions

### Gallery Progress Flow

```
scroll input → setTargetProgress(clamp) → useFrame lerp → galleryProgress → camera Z position
                                        ↘ debounce 300ms → GSAP snap → setTargetProgress(nearest)
```

### Dive Flow

```
click project → isDiving=true → GSAP timeline (gallery fade → shape center → FOV narrow → fly-in → shatter → orbital)
             → isDiving=false, isInDetailView=true, visitedProjects.add(index)
```

### Exit Flow

```
click Back → GSAP timeline (text retract → leader snap → anticipation → slingshot → spring land)
           → isInDetailView=false, galleryProgress restored
```

### Entrance Flow

```
mount → phase='darkness' → 500ms → phase='grid' → draw completes → phase='shapes'
     → shapes glitch in → phase='hud' → HUD draws borders → phase='complete' → isEntranceComplete=true
```

---

## Data File Updates Required

### `data/projects.ts`

Add `projectId`, `year`, `shape`, `color`, `size` fields to all 6 existing project entries.

### `data/types.ts`

Export updated `Project` interface and new `ShapeType` union type.

### No new data files required

All gallery runtime state lives in Zustand. All visual constants live in `lib/constants.ts`.
