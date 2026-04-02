# Implementation Plan: 3D Wireframe Gallery Portfolio

**Branch**: `003-wireframe-gallery` | **Date**: 2026-04-02 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `/specs/003-wireframe-gallery/spec.md`

---

## Summary

Build a cinematic, game-engine-style 3D portfolio where a camera travels along a Z-axis "Infinite Conveyor" past floating Wireframe Specimen Boxes — one per project. The signature interaction is "The Dive": clicking a box rockets the camera through it into a spatial detail view where project content floats as 3D text with leader lines. All camera motion uses GSAP timelines. The wireframe neon-line aesthetic uses custom GLSL vertex/fragment shaders with quantized jitter. The scene composes three layers: (1) background grid + particles, (2) wireframe sculptures + spatial text, (3) fixed 2D HUD. This is a complete canvas-layer replacement; all data files and Next.js routing are preserved.

---

## Technical Context

**Language/Version**: TypeScript 5.x strict | Node.js ≥18.17
**Primary Dependencies**:

- Next.js 14 (App Router) — framework
- React 18 — concurrent features, Suspense for 3D lazy loading
- Three.js 0.183+ — base 3D engine
- @react-three/fiber 8.x — React renderer for Three.js
- @react-three/drei 9.x — Billboard, Text, Line, OrbitControls, PerformanceMonitor, Html
- @react-three/postprocessing 2.x — Bloom, DepthOfField, ChromaticAberration, Vignette + custom Effects
- GSAP 3.x — ALL camera transitions (dive, exit, snap-to-project, entrance)
- Framer Motion — 2D HUD animations only (entrance overlay, Back button)
- Zustand — gallery state (progress, dive state, visited, mouse)
- Tailwind CSS — HUD/UI overlay layer only
- glsl-noise — simplex noise in GLSL shaders (jitter, film grain)

**Storage**: N/A — all content in static TypeScript data files under `/data/`
**Testing**: Vitest (unit tests for `conveyorPositions.ts`, `constants.ts`), Playwright (E2E — 9 critical scenarios from quickstart.md)
**Target Platform**: Browser (desktop primary, mobile = 2D fallback). Chrome, Safari, Firefox, Edge latest 2 versions.
**Performance Goals**: ≥30fps gallery on mid-range GPU (last 3 years, integrated/entry-level dedicated). Entrance ≤4s. Dive ≤3s. Exit ≤2s. Snap ≤1s.
**Constraints**: Initial JS bundle <200KB gzipped; no audio; no server-side data; `prefers-reduced-motion` honoured; 2D fallback for WebGL-incapable devices; no new npm dependencies beyond existing stack.
**Scale/Scope**: 6 Specimen Boxes (projects), ~25 FRs, complete canvas-layer replacement.

---

## Constitution Check

_GATE: Evaluated before Phase 0. Re-checked after Phase 1._

### Compliant Principles

| Principle                                         | Status | Notes                                                   |
| ------------------------------------------------- | ------ | ------------------------------------------------------- |
| Art II §2.1 — Next.js framework                   | ✓ PASS | App Router retained                                     |
| Art II §2.2 — Three.js + R3F stack                | ✓ PASS | All 3D via R3F components                               |
| Art II §2.3 — GSAP for camera transitions         | ✓ PASS | Dive, exit, snap, entrance all use GSAP timelines       |
| Art II §2.4 — Tailwind CSS UI layer only          | ✓ PASS | HUD/overlay only; no Tailwind in canvas components      |
| Art III §3.1 — Canvas/UI separation               | ✓ PASS | Canvas reads store only; UI writes store only           |
| Art III §3.3 — Data in `/data/` files             | ✓ PASS | Projects, shapes, colors all in data files              |
| Art III §3.4 — Performance architecture           | ✓ PASS | Canvas frameloop='demand', lazy loading, code splitting |
| Art III §3.5 — WebGL fallback                     | ✓ PASS | FallbackPortfolio retained                              |
| Art V §5.2 — All 6 projects represented           | ✓ PASS | 6 Specimen Boxes, one per project                       |
| Art VI §6.1 — WCAG 2.1 AA for 2D UI               | ✓ PASS | HUD and fallback comply                                 |
| Art VI §6.5 — Phase validation gates (Playwright) | ✓ PASS | Required after each phase                               |

### Violations Requiring Justification

| Violation                                                              | Justification                                                                                                                                                                                                                                                                                                                           |
| ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Art IV §4.1 — "The Code Universe" design (orbital rings, planet nodes) | Branch 003 is an intentional design experiment evaluating an alternative aesthetic. The Wireframe Gallery replaces the Code Universe concept. If selected as the canonical design, Art IV §4.1 must be formally amended per Art IX §9.1. This is a legitimate design exploration under the solo-project governance model (Art IX §9.3). |
| Art V §5.1 — Career timeline in orbital rings                          | The Wireframe Gallery spec focuses on projects as the primary showcase. A timeline section is deferred — it can be added as a gallery "zone" or HUD panel in a follow-up sprint. All 4 career roles remain in the data layer.                                                                                                           |

---

## Project Structure

### Documentation (this feature)

```text
specs/003-wireframe-gallery/
├── plan.md              ← this file
├── research.md          ← Phase 0 technical decisions
├── data-model.md        ← entities, state shapes, transitions
├── quickstart.md        ← dev setup + 9 test scenarios
├── contracts/
│   ├── store-contract.md         ← Zustand store interface
│   └── component-interfaces.md  ← key component props contracts
└── tasks.md             ← Phase 2 output (generated by /speckit.tasks)
```

### Source Code Layout

```text
components/
├── canvas/                            ← 3D Layer (R3F only, no Tailwind, no Framer)
│   ├── Universe.tsx                   REWRITE — root R3F canvas, mounts new scene
│   ├── InfiniteConveyor.tsx           CREATE — gallery: all specimens + scroll binding
│   ├── SpecimenBox.tsx                CREATE — hologram container + project card UI
│   ├── WireframeSculpture.tsx         CREATE — geometry primitive + neon-line shader
│   ├── ConveyorCamera.tsx             CREATE — replaces CameraRig/ScrollCameraRig
│   ├── ProjectDetailOrbit.tsx         CREATE — post-dive expanded view + orbital camera
│   ├── SpatialTextBlock.tsx           CREATE — billboarding text with stroke-draw reveal
│   ├── LeaderLine.tsx                 CREATE — drei Line connecting text to vertex
│   ├── FragmentShatter.tsx            CREATE — 8-fragment InstancedMesh shatter
│   ├── PerspectiveGrid.tsx            CREATE — 3D grid, fades with depth
│   ├── DataDust.tsx                   CREATE — particles + motion streaks
│   ├── PostFX.tsx                     REWRITE — new effects pipeline
│   ├── AbstractEnvironment.tsx        DELETE — replaced by PerspectiveGrid + DataDust
│   ├── HeroOrb.tsx                    DELETE — no central orb in this design
│   └── ScrollCameraRig.tsx            DELETE — replaced by ConveyorCamera
│
├── ui/
│   ├── PortfolioShell.tsx             REWRITE — mounts new canvas + HUD structure
│   ├── GalleryHUD.tsx                 CREATE — fixed overlay (mini-map, counter, name)
│   ├── MiniMap.tsx                    CREATE — SVG gallery position indicator
│   ├── RingCursor.tsx                 CREATE — custom ring cursor (replaces CursorGlow)
│   ├── EntranceOverlay.tsx            CREATE — boot sequence controller
│   ├── DetailBackButton.tsx           CREATE — fixed "Back" button in detail view
│   ├── HeaderNav.tsx                  DELETE — no top nav in this design (HUD replaces it)
│   ├── MobileNav.tsx                  DELETE — mobile handled by HUD + 2D fallback
│   ├── CursorGlow.tsx                 DELETE — replaced by RingCursor
│   ├── FallbackPortfolio.tsx          KEEP — update project data bindings for new fields
│   ├── LoadingScreen.tsx              KEEP — no changes
│   └── CanvasErrorBoundary.tsx        KEEP — no changes
│
├── sections/                          DELETE ALL — no HTML scroll sections in this design
│   ├── HeroSection.tsx                DELETE
│   ├── ExperienceSection.tsx          DELETE
│   ├── ProjectsSection.tsx            DELETE
│   ├── SkillsSection.tsx              DELETE
│   ├── AchievementsSection.tsx        DELETE
│   └── ContactSection.tsx             DELETE

hooks/
├── useConveyorScroll.ts               CREATE — virtual scroll → targetProgress + GSAP snap
├── useDiveAnimation.ts                CREATE — dive + exit GSAP timelines
├── useWireframeState.ts               CREATE — per-sculpture jitter/glow state
├── useGhostMemory.ts                  CREATE — tracks visited project indices
├── useScrollProgress.ts               DELETE — replaced by useConveyorScroll
├── useMouseParallax.ts                KEEP — rename to useMousePosition; simplify
├── useSectionObserver.ts              DELETE — no HTML sections
├── useReducedMotion.ts                KEEP — unchanged
└── useWebGLSupport.ts                 KEEP — unchanged

lib/
├── shaders/
│   ├── wireframe.vert.glsl            CREATE — neon-line + jitter vertex shader
│   ├── wireframe.frag.glsl            CREATE — edge glow + back-face opacity
│   ├── hologram.frag.glsl             CREATE — holographic container (corner-bright stroke)
│   └── filmgrain.frag.glsl            CREATE — film grain + scanline Effect shader
├── conveyorPositions.ts               CREATE — compute ConveyorItem world positions
├── constants.ts                       REWRITE — gallery constants (SPACING, SIDE_OFFSET, etc.)
├── cameraPath.ts                      DELETE — replaced by ConveyorCamera GSAP logic
└── materials.ts                       KEEP — add wireframe material factory

store/
└── usePortfolioStore.ts               REWRITE — gallery-specific state (see store-contract.md)

data/
├── projects.ts                        UPDATE — add shape, color, projectId, year, size fields
├── types.ts                           UPDATE — export ShapeType, updated Project interface
└── [all other data files]             KEEP — unchanged

workers/
└── particleEngine.worker.ts           UPDATE — DataDust particle positions + streak calc

e2e/
└── portfolio.spec.ts                  REWRITE — 9 new scenarios matching quickstart.md

app/
├── globals.css                        UPDATE — cursor:none for gallery; entrance darkness
└── projects/[slug]/page.tsx           UPDATE — deep-link to gallery position (not scroll)
```

**Structure Decision**: Single-project Next.js app. Canvas layer completely replaces the scroll-driven architecture from branch 001/002. Data layer and routing are preserved. The 2D fallback (`FallbackPortfolio.tsx`) is retained and updated.

---

## Complexity Tracking

| Violation                    | Why Needed                                                                                                    | Simpler Alternative Rejected Because                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Art IV §4.1 (Code Universe)  | Branch 003 explores a fundamentally different design direction — Wireframe Gallery vs galaxy metaphor         | Cannot build the Wireframe Gallery within the Code Universe aesthetic; they are mutually exclusive design systems     |
| Art V §5.1 (Timeline orbits) | This design omits the orbital timeline in favour of a pure project gallery. Career data remains in data files | An orbital timeline does not fit the Z-axis conveyor architecture; a follow-up sprint can add timeline as a HUD panel |

---

## Implementation Phases

### Phase 1 — Foundation: Store + Hooks + Constants

**Deliverables**: `usePortfolioStore.ts`, `useConveyorScroll.ts`, `useMousePosition.ts`, `lib/constants.ts`, `lib/conveyorPositions.ts`, `data/projects.ts` updates, `data/types.ts` updates.

**Acceptance gate**: `tsc --noEmit` 0 errors. Scroll events update `targetProgress` in store (verified via React DevTools). `conveyorPositions` returns correct alternating ±X positions for 6 projects.

---

### Phase 2 — Canvas Background: Grid + Particles

**Deliverables**: `PerspectiveGrid.tsx`, `DataDust.tsx`, `lib/shaders/filmgrain.frag.glsl`, updated `Universe.tsx` (bare scene: grid + particles + ambient light + fog).

**Acceptance gate**: Dev server shows deep void background with visible perspective grid converging at vanishing point. Particles drift. No 3D content yet. Playwright screenshot verification.

---

### Phase 3 — Wireframe Sculpture System

**Deliverables**: `lib/shaders/wireframe.vert.glsl`, `lib/shaders/wireframe.frag.glsl`, `WireframeSculpture.tsx`, `useWireframeState.ts`.

**Acceptance gate**: 6 different shapes visible in browser. All 3 interaction states (idle breath, hover jitter, clicked straight) verified on each shape. Glow visible. Back-face edges at ~20% opacity.

---

### Phase 4 — Hologram Container + SpecimenBox

**Deliverables**: `lib/shaders/hologram.frag.glsl`, `SpecimenBox.tsx`, `FragmentShatter.tsx`, `lib/materials.ts` additions.

**Acceptance gate**: Each specimen box shows hologram container with corner-bright pulsing stroke. Project title, ID, year, role visible. Description slides out on hover. Scale/push-forward on hover. Shatter animation plays when `trigger()` called.

---

### Phase 5 — Infinite Conveyor + Camera

**Deliverables**: `InfiniteConveyor.tsx`, `ConveyorCamera.tsx`, `useConveyorScroll.ts` refinement, updated `PortfolioShell.tsx`.

**Acceptance gate**: All 6 specimens visible in alternating L/R layout along Z-spine. Scroll navigates with inertial damping. Snap-to-nearest fires on scroll stop. Camera tilts toward each box as it passes. Clamping at first/last specimen verified.

---

### Phase 6 — The Dive Animation

**Deliverables**: `useDiveAnimation.ts` (dive timeline), `ConveyorCamera.tsx` dive section, `FragmentShatter.tsx` integration.

**Acceptance gate**: Full dive sequence (gallery fade → shape centre → FOV narrow → fly-in → shatter → orbital settle) plays on click. Duration ≤3 seconds. "Back" button visible. No visual glitches.

---

### Phase 7 — Project Detail View

**Deliverables**: `ProjectDetailOrbit.tsx`, `SpatialTextBlock.tsx`, `LeaderLine.tsx`, `lib/shaders/wireframe.vert.glsl` stroke-draw uniform.

**Acceptance gate**: After dive, all 5 content sections visible (title, description, technologies, achievements, meta). Text billboards. Stroke-draw assembly plays over ~500ms. Leader lines connect to vertices. Scroll rotates environment to next section. URL link present and functional.

---

### Phase 8 — Exit Animation

**Deliverables**: `useDiveAnimation.ts` (exit timeline), `DetailBackButton.tsx`, ghost-memory visual update in `SpecimenBox.tsx`.

**Acceptance gate**: Exit sequence (text retract → leader snap → slingshot → fish-eye → spring land) plays on Back click. Duration ≤2 seconds. Previously visited card is visibly dimmer on return.

---

### Phase 9 — HUD + Entrance Sequence

**Deliverables**: `GalleryHUD.tsx`, `MiniMap.tsx`, `RingCursor.tsx`, `EntranceOverlay.tsx`, `app/globals.css` updates.

**Acceptance gate**: Full entrance sequence plays (darkness → grid draw → shapes glitch → HUD assemble). Mini-map dot tracks progress. Ring cursor visible and expands on hover. HUD fades during dive.

---

### Phase 10 — Post-Processing

**Deliverables**: `PostFX.tsx` rewrite, `FilmGrainEffect.ts`, `ScanlineEffect.ts`, `DepthOfField` focus tracking.

**Acceptance gate**: Bloom on geometry edges. Film grain visible. Scanline sweeps. Vignette corners. DOF blurs distant boxes. Chromatic aberration + motion blur on fast scroll. Auto-disable at <30fps (PerformanceMonitor). `prefers-reduced-motion` skips all animation.

---

### Phase 11 — Fallback, Deep-Links, E2E Tests

**Deliverables**: Updated `FallbackPortfolio.tsx`, updated `app/projects/[slug]/page.tsx`, rewritten `e2e/portfolio.spec.ts`.

**Acceptance gate**: 2D fallback renders all 6 projects with full data, keyboard-navigable. Deep-link `/projects/najiz` positions gallery at Najiz box. All Playwright E2E tests pass (20+).

---

### Phase 12 — Polish + Performance

**Deliverables**: Performance budget verification (Lighthouse ≥90), bundle analysis, LOD for distant boxes, mobile optimisations.

**Acceptance gate**: `pnpm build` succeeds. Lighthouse Performance ≥90 on desktop. 30fps verified on mid-range hardware. `tsc --noEmit` 0 errors. `pnpm lint` 0 warnings.

---

## Key Technical Decisions (Summary)

| Decision                | Choice                                                                 | See research.md |
| ----------------------- | ---------------------------------------------------------------------- | --------------- |
| Wireframe shader        | `EdgesGeometry` + custom `ShaderMaterial` with `gl_FrontFacing`        | Decision 1      |
| 24fps jitter            | CPU time quantization (`Math.floor(t*24)/24`) + vertex shader uniforms | Decision 2      |
| Magnetic cursor         | GPU vertex shader displacement via `uCursorPos` uniform                | Decision 3      |
| Container shatter       | `InstancedMesh` (8 fragments) + GSAP timeline                          | Decision 4      |
| Film grain + scanline   | Custom `Effect` classes extending `postprocessing.Effect`              | Decision 5      |
| 3D text + stroke reveal | drei `Text` + `Billboard` + `uRevealProgress` uniform                  | Decision 6      |
| Leader lines            | drei `Line` (Line2, 1px consistent width)                              | Decision 7      |
| Virtual scroll + snap   | Zustand progress + `useFrame` lerp 0.06 + GSAP snap on 300ms stop      | Decision 9      |
| Depth of field          | `DepthOfField` target updated in `useFrame` to active box world pos    | Decision 10     |
