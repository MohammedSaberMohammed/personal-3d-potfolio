# Tasks: 3D Wireframe Gallery Portfolio

**Input**: Design documents from `/specs/003-wireframe-gallery/`
**Prerequisites**: plan.md ✓, spec.md ✓, research.md ✓, data-model.md ✓, contracts/ ✓

**Organization**: Tasks grouped by user story (US1–US7) to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no blocking dependencies)
- **[Story]**: Maps to user story in spec.md (US1–US7)

---

## Phase 1: Setup (Data Model & Constants)

**Purpose**: Update data types and constants so all subsequent phases have a stable foundation.

- [x] T001 [P] Add `ShapeType` union type and update `Project` interface with `shape`, `color`, `projectId`, `year`, `size` fields in `data/types.ts`
- [x] T002 [P] Update all 6 project entries in `data/projects.ts` with `shape`, `color`, `projectId`, `year`, `size` per data-model.md assignment table
- [x] T003 [P] Replace lib/constants.ts content with gallery constants: `CONVEYOR_SPACING=20`, `SIDE_OFFSET=4`, `BOX_SIZE=3`, `LERP_FACTOR=0.06`, `SNAP_DEBOUNCE_MS=300`, `ENTRANCE_DARKNESS_MS=500`, `JITTER_IDLE_HZ=0.5`, `JITTER_HOVER_HZ=5`, `JITTER_AMP_IDLE=0.02`, `FOV_GALLERY=75`, `FOV_DIVE=30`, `FOV_EXIT=100`
- [x] T004 [P] Create `lib/conveyorPositions.ts` exporting `computeConveyorItems(projects: Project[]): ConveyorItem[]` — returns alternating ±SIDE_OFFSET positions along Z-spine with `normalizedT` per item

---

## Phase 2: Foundational (Store + Hooks + Shell)

**Purpose**: Core infrastructure that MUST be complete before any user story work. All canvas and UI components depend on the store shape defined here.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T005 Rewrite `store/usePortfolioStore.ts` with full gallery state per `contracts/store-contract.md`: `galleryProgress`, `targetProgress`, `isScrolling`, `isSnapping`, `activeProjectIndex`, `isDiving`, `isInDetailView`, `detailSectionIndex`, `visitedProjects`, `isEntranceComplete`, `mousePosition`, `cursorWorldPosition`, `postFXEnabled`, `is3DMode`, `isLoading` + all actions
- [x] T006 [P] Create `hooks/useConveyorScroll.ts`: attach `wheel`, `touchstart/move/end`, `mousedown/move/up` event listeners to window; accumulate delta into `targetProgress`; clamp [0,1]; write to store via `setTargetProgress` + `setIsScrolling`
- [x] T007 [P] Create `hooks/useMousePosition.ts` (simplified from useMouseParallax): `mousemove` → normalised (-1..1) `mousePosition` written to store; disabled on `pointer: coarse`; RAF-throttled
- [x] T008 [P] Create `hooks/useWireframeState.ts`: local hook returning `{ mode, setMode, jitterFreq, jitterAmp, glowIntensity }` with values per interaction mode table in data-model.md
- [x] T009 [P] Create `hooks/useGhostMemory.ts`: thin wrapper reading `visitedProjects` from store + `markVisited(index)` action
- [x] T010 [P] Update `app/globals.css`: add `body { cursor: none }` for gallery view; add `.entrance-dark` class (`background: #000; pointer-events: none`); replace `--bg-deep` with `#050505`; add `html { scroll-behavior: auto }` (virtual scroll, no native)
- [x] T011 [P] Rewrite `components/canvas/Universe.tsx`: mount bare R3F Canvas (`frameloop="demand"`, `gl={{ antialias: false }}`); add ambient light (`#ffffff`, 0.12), directional light (`#ffffff`, 0.3); fog `[#050505, 150, 400]`; render children slots for `PerspectiveGrid`, `DataDust`, `InfiniteConveyor`, `ProjectDetailOrbit`, `PostFX`
- [x] T012 Rewrite `components/ui/PortfolioShell.tsx`: fixed canvas `z-index:0`; mount `GalleryHUD`, `EntranceOverlay`, `RingCursor`, `DetailBackButton`; call `useConveyorScroll`, `useMousePosition` hooks; 2D fallback branch for `!is3DMode`

**Checkpoint**: `pnpm tsc --noEmit` → 0 errors. Store exports all required state/actions. Shell renders without crash.

---

## Phase 3: User Story 1 — Cinematic Site Entrance (Priority: P1) 🎯 MVP

**Goal**: Visitor lands in total darkness; grid draws in; shapes glitch-reveal; HUD assembles. Delivers immediate cinematic first impression.

**Independent Test**: Load site fresh → observe 4-phase sequence (dark → grid → shapes → HUD) → verify all content visible and gallery interactive afterward. Verify `prefers-reduced-motion` skips to immediate content.

- [x] T013 [P] [US1] Create `components/canvas/PerspectiveGrid.tsx`: render ~20 lines converging at a vanishing point along Z; line opacity = `maxOpacity * (1 - depth/vanishingPointZ)²`; accepts `entranceProgress` (0→1) uniform that clips visible grid radius outward; ultra-low opacity (0.1–0.25); colour `#1a1a2e`
- [x] T014 [P] [US1] Create `components/canvas/DataDust.tsx`: 200 desktop / 80 mobile `BufferGeometry` points; gentle drift via `useFrame` (sine oscillation per particle); `uScrollVelocity` uniform elongates particles into streaks when >0.3; colour `#ffffff` opacity 0.15
- [x] T015 [P] [US1] Create `components/ui/RingCursor.tsx`: fixed `<div>` ring (28px circle, 1px border `#00F0FF`, `border-radius:50%`, `mix-blend-mode:difference`); follows `mousePosition` store value; CSS class `.expanded` (44px) on interactive hover; CSS class `.drag` (crosshair icon) when dragging; `cursor: none` on `body`
- [x] T016 [P] [US1] Create `components/ui/MiniMap.tsx`: SVG 120×24px horizontal bar; N dots at equal intervals (one per project); active dot filled `#00F0FF`; visited dots dimmed; position indicator moves with `galleryProgress`
- [x] T017 [P] [US1] Create `components/ui/GalleryHUD.tsx`: fixed overlay `z-index:50`, hidden during `isDiving` or `isInDetailView`; contains `MiniMap`, a project counter (`PROJ_ID: 001`), and portfolio owner name (`MS` top-left); all UI elements have 1px box borders, no background fill; Framer Motion fade-out when `isDiving=true`
- [x] T018 [US1] Create `components/ui/EntranceOverlay.tsx`: manages 4-phase boot sequence (`darkness` 0–500ms → `grid` 500–2000ms → `shapes` 2000–3200ms → `hud` 3200–3800ms → `complete`); exposes `phase` via local state; passes `entranceProgress` to canvas via store; calls `onComplete` when done; if `skipAnimation` prop or `prefers-reduced-motion` → immediately set phase to `complete`
- [x] T019 [US1] Wire `EntranceOverlay` into `PortfolioShell.tsx`: render overlay until `isEntranceComplete`; pass `entranceProgress` to `Universe` → `PerspectiveGrid`; hide `GalleryHUD` until `phase === 'hud'`; call `setEntranceComplete()` on `onComplete`

**Checkpoint**: Playwright screenshot test — entrance sequence plays, grid visible, HUD assembled, gallery interactive.

---

## Phase 4: User Story 2 — Gallery Scroll Navigation (Priority: P1)

**Goal**: Visitor scrolls (wheel/swipe/drag) through 6 Specimen Box placeholders with inertial damping, snap-to-nearest, mini-map tracking, and camera tilt-toward behaviour.

**Independent Test**: Scroll through full gallery with all 3 input methods → verify inertial damping feel, snap on stop, mini-map dot moves, camera tilts toward nearest box, clamp at first/last.

- [x] T020 [US2] Add GSAP snap-to-nearest to `hooks/useConveyorScroll.ts`: on `setIsScrolling(false)` (debounced 300ms), compute nearest index = `Math.round(currentProgress * (N-1))`, tween `targetProgress` to `nearestIndex / (N-1)` with `gsap.to` `elastic.out(1.2, 0.3)` 700ms; set `isSnapping=true` during tween, `false` on complete
- [x] T021 [US2] Create `components/canvas/ConveyorCamera.tsx`: `useFrame` reads `galleryProgress` from `usePortfolioStore.getState()`; lerp camera Z to `-galleryProgress * CONVEYOR_SPACING * (N-1)`; apply look-at tilt toward nearest specimen (lerp camera Y-rotation toward specimen X offset); add low-frequency random rotation noise (0.002 rad amplitude, 0.3 Hz) for organic feel; respect `isDiving` flag — pause lerp when true
- [x] T022 [US2] Create `components/canvas/InfiniteConveyor.tsx`: call `computeConveyorItems(projects)` to get positions; render 6 placeholder `<mesh>` boxes at computed world positions (grey wireframe cube, BOX_SIZE units); mount `<ConveyorCamera />`; pass `onDive` callback per item
- [x] T023 [US2] Add `InfiniteConveyor` and `ConveyorCamera` to `Universe.tsx` scene graph
- [x] T024 [US2] Update `GalleryHUD.tsx`/`MiniMap.tsx` to read live `galleryProgress` and `activeProjectIndex` from store; verify dot moves smoothly during scroll

**Checkpoint**: Scroll through all 6 placeholder boxes — inertial feel confirmed, snap fires within 1s of stop, mini-map dot tracks, boundaries clamp.

---

## Phase 5: User Story 3 — Project Card Interaction (Priority: P2)

**Goal**: Each Specimen Box shows a unique wireframe sculpture in 3 interaction states (idle/hover/clicked) inside a holographic container; hover reveals description; cursor bends nearby lines.

**Independent Test**: Navigate to any card — verify idle breath oscillation, cursor approach glow + line bend, hover description reveal, scale push-forward, click straightens lines.

- [x] T025 [P] [US3] Create `lib/shaders/wireframe.vert.glsl`: uniforms `uTime` (float), `uQuantizedTime` (float), `uJitterAmp` (float), `uJitterFreq` (float), `uCursorPos` (vec3); vertex displacement = `normal * sin(uQuantizedTime * uJitterFreq * TWO_PI) * uJitterAmp`; cursor pull = `smoothstep(5.0, 0.0, dist) * 0.08` toward cursor; pass `vDist` (distance from vertex to edge midpoint) to fragment shader
- [x] T026 [P] [US3] Create `lib/shaders/wireframe.frag.glsl`: uniforms `uGlowIntensity` (float), `uColor` (vec3); back-face opacity = 0.2 via `gl_FrontFacing`; edge glow = `smoothstep(0.5, 0.0, vDist) * uGlowIntensity`; additive blend `outputColor = vec4(uColor * edgeGlow, opacity)`
- [x] T027 [P] [US3] Create `lib/shaders/hologram.frag.glsl`: uniforms `uTime` (float), `uGlowIntensity` (float), `uColor` (vec3); corner-bright pulsing stroke via barycentric coords; midpoint opacity 0.3, corner opacity 1.0; pulse = `sin(uTime * 2.0) * 0.15 + 0.85`
- [x] T028 [US3] Create `components/canvas/WireframeSculpture.tsx`: accepts `shape: ShapeType`, `color: string`, `size: number`, `interactionMode`; builds `EdgesGeometry` from source geometry; applies `ShaderMaterial` from wireframe shaders; `useFrame` computes `uQuantizedTime = Math.floor(t*24)/24`; sets uniforms from `useWireframeState`; updates `uCursorPos` from `cursorWorldPosition` store; on click → `setMode('clicked')` → `uJitterAmp=0`
- [x] T029 [US3] Create `components/canvas/SpecimenBox.tsx`: render holographic container box using `ShaderMaterial` from hologram shader; mount `WireframeSculpture` inside; render project title (drei `Text`, outlined style), `PROJ_ID: XXX`, year, role via drei `Html`; pointer events drive `onHoverChange`; scale container 1.05× on hover (GSAP tween 0.2s); push Z +0.5 on hover
- [x] T030 [US3] Add description slide-out to `SpecimenBox.tsx`: render description text behind a 1px vertical `<div>` divider via drei `Html`; Framer Motion `x: -100%` → `x: 0` on hover; `width: 0` → `width: auto`; opacity 0→1 transition 0.25s
- [x] T031 [US3] Update `InfiniteConveyor.tsx`: replace placeholder meshes with actual `SpecimenBox` components, passing `item`, `isActive`, `isVisited`, `onDive` props

**Checkpoint**: All 6 cards show unique shapes, idle breath, hover states. Description slides out. Cursor pull visible.

---

## Phase 6: User Story 4 — The Dive (Priority: P2)

**Goal**: Clicking a card triggers the full dive animation: gallery fade → shape centre → FOV narrow → fly-in through wireframe cage → container shatter → orbital settle.

**Independent Test**: Click any card → full 5-phase sequence plays within 3 seconds → orbital camera active → Back button visible.

- [x] T032 [P] [US4] Create `components/canvas/FragmentShatter.tsx`: `InstancedMesh` of 8 small `BoxGeometry` fragments (0.3 units); imperative `trigger(color)` via `useImperativeHandle`; GSAP timeline: each fragment travels radially outward (`power2.out`, 1.2s), random spin, scale 1→1.1→0 over 1.2s, stagger 0.05s per fragment; call `onComplete` when done
- [x] T033 [P] [US4] Create `hooks/useDiveAnimation.ts`: exports `triggerDive(projectIndex)` and `triggerExit()`. Dive GSAP timeline: (1) fade gallery alpha → 0 (0.4s `power2.in`), (2) move selected box to screen centre (0.3s), (3) tween camera FOV 75→30 (0.5s, `power2.in`), (4) tween camera Z toward box interior (0.6s, `power3.in`), (5) trigger `FragmentShatter`, fullscreen radial blur flash, (6) tween camera to orbital position (0.5s, `power2.out`); write `setIsDiving(true)` at start, `setIsInDetailView(true)` + `setIsDiving(false)` on complete; `addVisitedProject(index)`
- [x] T034 [US4] Add orbital mode to `ConveyorCamera.tsx`: when `isInDetailView=true`, ignore gallery lerp; instead apply continuous Y-axis orbital rotation around active project position (`useFrame` += 0.003 rad/frame); expose `orbitTarget` ref for `ProjectDetailOrbit` to update
- [x] T035 [P] [US4] Create `components/ui/DetailBackButton.tsx`: fixed `bottom: 2rem; left: 2rem; z-index:60`; 1px border box button `[ BACK ]` in JetBrains Mono; Framer Motion fade-in when `isInDetailView=true`; calls `onExit` prop on click
- [x] T036 [US4] Wire dive flow in `InfiniteConveyor.tsx` + `PortfolioShell.tsx`: `SpecimenBox.onDive` → `triggerDive(index)`; mount `FragmentShatter` ref in Universe; pass `onExit` to `DetailBackButton`; verify HUD fades out during dive (GalleryHUD `visible` prop driven by `!isDiving && !isInDetailView`)

**Checkpoint**: Click card → full dive sequence plays → orbital camera active → Back button visible → total ≤3s.

---

## Phase 7: User Story 5 — Project Detail View (Priority: P2)

**Goal**: Post-dive, all project content floats as 3D billboarding text around the expanded sculpture with thin leader lines; scroll rotates environment to reveal each section; text assembles with stroke-draw effect.

**Independent Test**: Dive into any project → all 5 content sections visible → text billboards with organic lag → leader lines connect to geometry → scroll reveals sections in sequence → URL link functional.

- [x] T037 [US5] Add `uRevealProgress` uniform (float, 0–1) to `lib/shaders/wireframe.vert.glsl` and create matching logic: pass `vUvX` (text X position 0–1) to fragment; in fragment, `discard` if `vUvX > uRevealProgress` → creates left-to-right stroke-draw reveal
- [x] T038 [P] [US5] Create `components/canvas/SpatialTextBlock.tsx`: wraps drei `<Text>` in drei `<Billboard lockX={false} lockY={false}>`; accepts `text`, `label`, `position`, `depthLayer`, `revealProgress`, `onHover`; applies `uRevealProgress` uniform via GSAP tween 0→1 over 500ms on mount; `renderOrder` = 1/2/3 per `depthLayer`; hover → `onHover(true)` → subtle local jitter via Framer Motion on Billboard group
- [x] T039 [P] [US5] Create `components/canvas/LeaderLine.tsx`: drei `<Line>` with `lineWidth={1}` and `color="#ffffff"` `opacity={0.5}`; accepts `fromPosition` (Vector3 ref), `toPosition` (Vector3 ref); `useFrame` updates `points` array each frame to follow both endpoints; fades in with `revealProgress`
- [x] T040 [US5] Create `components/canvas/ProjectDetailOrbit.tsx`: receives `project: Project`, `sections: ContentSection[]`, `activeSectionIndex`, `onExit`; renders expanded `WireframeSculpture` at scale 3×; places one `SpatialTextBlock` per section at `section.textPosition`; places one `LeaderLine` per section connecting text to `section.leaderVertexIndex` on sculpture geometry; on scroll → increment `detailSectionIndex` in store → GSAP tweens orbital camera to new `vantageAngle`
- [x] T041 [US5] Add text hover → sculpture pulse interaction in `ProjectDetailOrbit.tsx`: `SpatialTextBlock.onHover(true)` → GSAP tween `WireframeSculpture` `uGlowIntensity` to 1.5 and `uColor` to hovered accent colour over 0.2s; revert on hover end
- [x] T042 [US5] Mount `ProjectDetailOrbit` in `Universe.tsx` conditional on `isInDetailView` from store; pass active project data from `projects[activeProjectIndex]`; generate `ContentSection[]` from project fields per data-model.md mapping table

**Checkpoint**: Dive into project → all sections visible → text assembles → leader lines visible → scroll rotates view → hover on text pulses sculpture.

---

## Phase 8: User Story 6 — Exit and Return to Gallery (Priority: P2)

**Goal**: Clicking Back triggers the full exit animation: text un-draws, leader lines snap back, camera slingshots backward with fish-eye warp and chromatic blur, spring lands in gallery, visited card is dimmed.

**Independent Test**: Click Back from any detail view → full exit plays within 2s → gallery visible → visited card noticeably dimmer.

- [x] T043 [US6] Add exit timeline to `hooks/useDiveAnimation.ts` `triggerExit()`: (1) GSAP tween all `SpatialTextBlock` `uRevealProgress` 1→0 (0.3s) + `LeaderLine` opacity 1→0 (0.2s), (2) 150ms anticipation camera lean forward (+0.3 Z), (3) tween camera Z back to gallery position (0.6s `expo.out`), tween FOV 30→100 (0.6s, peaks at 100° mid-flight then eases to 75° gallery FOV), (4) chromatic aberration intensity spike via store uniform, (5) camera overshoot +2 units past target, elastic spring back (0.4s `elastic.out(1, 0.3)`); write `setIsInDetailView(false)` on complete
- [x] T044 [P] [US6] Wire `DetailBackButton.tsx` `onExit` prop to `useDiveAnimation.triggerExit()` in `PortfolioShell.tsx`
- [x] T045 [P] [US6] Add ghost-dim visual to `SpecimenBox.tsx`: when `isVisited=true`, set `WireframeSculpture` `uGlowIntensity` to 0.15 (vs 0.3 default); reduce hologram container opacity to 0.5; apply immediately on re-render after exit completes

**Checkpoint**: Back click → exit plays within 2s → gallery restored → visited card visibly dimmer.

---

## Phase 9: User Story 7 — Post-Processing Visual Polish (Priority: P3)

**Goal**: Cinematic post-processing layer: bloom, DoF, chromatic aberration, vignette, film grain, scanline sweep. Auto-disables at <30fps.

**Independent Test**: On capable desktop — glow on edges, motion blur on fast scroll, blurred distant shapes, vignette corners, scanline sweeps, ring cursor visible. Verify auto-disable at low fps (mock PerformanceMonitor).

- [x] T046 [P] [US7] Create `lib/effects/FilmGrainEffect.ts`: extend `postprocessing.Effect`; fragment shader adds `hash(uv * 100.0 + uTime)` noise \* `uGrainAmount` (0.15) to inputColor; `BlendFunction.ADD`
- [x] T047 [P] [US7] Create `lib/effects/ScanlineEffect.ts`: extend `postprocessing.Effect`; fragment shader: `scanline = sin(vUv.y * 80.0 * PI) * 0.5 + 0.5`; sweep = `step(mod(vUv.y - uTime * 0.3, 1.0), 0.002)` adds a faint bright bar; intensity 0.08
- [x] T048 [US7] Rewrite `components/canvas/PostFX.tsx`: `EffectComposer` with: `Bloom` (intensity 0.4, luminanceThreshold 0.3), `DepthOfField` (ref for focus tracking), `ChromaticAberration` (offset driven by `scrollVelocity` uniform), `Vignette` (offset 0.5, darkness 0.6), `FilmGrainEffect`, `ScanlineEffect`; all effects disabled when `postFXEnabled=false`
- [x] T049 [US7] Add DoF focus tracking to `PostFX.tsx`: `useFrame` reads `activeProjectIndex` → gets `ConveyorItem` world position → lerps `dofRef.current.target` toward it at factor 0.1; disable DoF during `isDiving` (set `bokehScale=0`)
- [x] T050 [US7] Add scroll-velocity chromatic aberration to `PostFX.tsx`: `useFrame` computes velocity = `|targetProgress - galleryProgress|`; tween `ChromaticAberration` offset to `velocity * 0.008` with lerp 0.15
- [x] T051 [US7] Add `PerformanceMonitor` to `Universe.tsx`: `onDecline` → `setPostFXEnabled(false)`; `onIncline` → `setPostFXEnabled(true)` (with 5s hysteresis); wrap `PostFX` render with `{postFXEnabled && <PostFX />}`

**Checkpoint**: All effects visible on capable device. Auto-disable confirmed by throttling GPU in DevTools.

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Fallback, deep-links, accessibility, cleanup, build verification, E2E tests.

- [x] T052 [P] Update `components/ui/FallbackPortfolio.tsx` to handle new `Project` fields: render `projectId` as badge, display all 6 projects with `shape` name as decorative label; verify all project data renders correctly in 2D
- [x] T053 [P] Update `app/projects/[slug]/page.tsx` deep-link behaviour: on mount, find project index by slug in `projects` data; set `targetProgress` in store to `index / (N-1)`; navigate to `'/'` so gallery loads pre-positioned; skip entrance animation (`NEXT_PUBLIC_SKIP_ENTRANCE=true` env or URL param)
- [x] T054 [P] Add `prefers-reduced-motion` handling to `EntranceOverlay.tsx` and all GSAP timelines: if `window.matchMedia('(prefers-reduced-motion: reduce)').matches` → skip all tweens instantly; in GSAP calls use `duration: prefersReducedMotion ? 0 : actualDuration`
- [x] T055 [P] Verify WebGL fallback path in `PortfolioShell.tsx` + `CanvasErrorBoundary.tsx`: if `useWebGLSupport()` returns false or canvas throws → `set3DMode(false)` → render `<FallbackPortfolio />`; verify keyboard navigation works in fallback (Tab + Enter through all 6 projects)
- [x] T056 Delete deprecated files (remove imports first, then delete): `components/canvas/ScrollCameraRig.tsx`, `components/canvas/AbstractEnvironment.tsx`, `components/canvas/HeroOrb.tsx`, `components/canvas/CameraRig.tsx`; `components/ui/HeaderNav.tsx`, `components/ui/MobileNav.tsx`, `components/ui/CursorGlow.tsx`, `components/ui/Footer.tsx`; `components/ui/sections/HeroSection.tsx`, `ExperienceSection.tsx`, `ProjectsSection.tsx`, `SkillsSection.tsx`, `AchievementsSection.tsx`, `ContactSection.tsx`; `hooks/useScrollProgress.ts`, `hooks/useSectionObserver.ts`, `hooks/useSwipeNavigation.ts`, `lib/cameraPath.ts`
- [x] T057 Rewrite `e2e/portfolio.spec.ts` with 9 test scenarios from `quickstart.md`: entrance sequence, gallery scroll (3 input methods), card hover interaction, dive animation, detail view + scroll, exit animation + ghost-dim, post-processing effects, 2D fallback, deep-link `/projects/najiz`
- [x] T058 Run `pnpm tsc --noEmit` and fix all TypeScript strict-mode errors
- [x] T059 Run `pnpm lint` and fix all ESLint warnings
- [x] T060 Run `pnpm build` and verify successful production build (0 errors, bundle analysis)
- [x] T061 Run `pnpm test:e2e` against dev server and verify all Playwright tests pass
- [x] T062 Run Lighthouse audit on production build: verify Performance ≥90, Accessibility ≥90, Best Practices ≥90

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — all 4 tasks run in parallel immediately
- **Foundational (Phase 2)**: Depends on Phase 1 completion — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Phase 2 — entrance components are independent within the phase
- **US2 (Phase 4)**: Depends on Phase 2 — requires store + PortfolioShell; US1 components must exist in Universe
- **US3 (Phase 5)**: Depends on Phase 4 — requires InfiniteConveyor to replace placeholder boxes
- **US4 (Phase 6)**: Depends on Phase 5 — dive acts on actual SpecimenBox components
- **US5 (Phase 7)**: Depends on Phase 6 — detail view only reachable post-dive
- **US6 (Phase 8)**: Depends on Phase 7 — exit reverses what detail view set up
- **US7 (Phase 9)**: Depends on Phase 2 (Universe exists) — can start after Phase 4 is stable
- **Polish (Phase 10)**: Depends on all phases complete

### User Story Dependencies

```
Phase 1 → Phase 2 → US1 (P1) → US2 (P1) → US3 (P2) → US4 (P2) → US5 (P2) → US6 (P2)
                         ↘ (can start after Phase 4)  →  US7 (P3)
```

### Parallel Opportunities Within Phases

**Phase 1**: T001 ‖ T002 ‖ T003 ‖ T004 (all different files)
**Phase 2**: T006 ‖ T007 ‖ T008 ‖ T009 (hooks, all independent); T010 ‖ T011 ‖ T012 (css, shell, universe)
**Phase 3**: T013 ‖ T014 (canvas); T015 ‖ T016 ‖ T017 (UI components); T018 → T019 (sequential)
**Phase 5**: T025 ‖ T026 ‖ T027 (shaders); T028 → T029 → T030 → T031 (sequential)
**Phase 6**: T032 ‖ T033 ‖ T035 (different files); T034 → T036 (sequential)
**Phase 7**: T038 ‖ T039 (after T037); T040 → T041 → T042 (sequential)
**Phase 8**: T044 ‖ T045 (after T043)
**Phase 9**: T046 ‖ T047 (effects); T048 → T049 → T050 → T051 (sequential)
**Phase 10**: T052 ‖ T053 ‖ T054 ‖ T055 (independent); T056 → T057 → T058 → T059 → T060 → T061 → T062

---

## Parallel Execution Examples

### Phase 1 (all parallel)

```
Task: "T001 - Update data/types.ts with ShapeType + Project fields"
Task: "T002 - Update data/projects.ts with 6 project shape assignments"
Task: "T003 - Replace lib/constants.ts with gallery constants"
Task: "T004 - Create lib/conveyorPositions.ts"
```

### Phase 3 Canvas vs UI

```
Task: "T013 - Create PerspectiveGrid.tsx"    ← canvas thread
Task: "T014 - Create DataDust.tsx"           ← canvas thread
Task: "T015 - Create RingCursor.tsx"         ← UI thread
Task: "T016 - Create MiniMap.tsx"            ← UI thread
Task: "T017 - Create GalleryHUD.tsx"         ← UI thread
```

### Phase 5 Shaders (all parallel)

```
Task: "T025 - Create wireframe.vert.glsl"
Task: "T026 - Create wireframe.frag.glsl"
Task: "T027 - Create hologram.frag.glsl"
```

---

## Implementation Strategy

### MVP First (US1 + US2 Only)

1. Complete Phase 1: Setup (data + constants)
2. Complete Phase 2: Foundational (store + shell)
3. Complete Phase 3: US1 — entrance sequence
4. Complete Phase 4: US2 — gallery scroll navigation
5. **STOP AND VALIDATE**: Entrance plays, 6 placeholder boxes scroll with inertia, snap works, mini-map tracks. Ship as proof-of-concept.

### Incremental Delivery

| Milestone        | Phases Complete | What's Visible                                          |
| ---------------- | --------------- | ------------------------------------------------------- |
| M1: Gallery MVP  | 1–4             | Entrance + scrollable gallery with placeholder boxes    |
| M2: Visual Cards | 1–5             | Wireframe sculptures + hover interactions per spec      |
| M3: The Dive     | 1–6             | Full dive animation into project detail shell           |
| M4: Content      | 1–7             | Floating 3D text with leader lines + section navigation |
| M5: Full Loop    | 1–8             | Exit animation + ghost memory — complete user journey   |
| M6: Cinematic    | 1–9             | All post-processing effects                             |
| M7: Production   | 1–10            | 2D fallback + E2E tests + Lighthouse ≥90                |

---

## Notes

- `[P]` tasks = different files, no blocking dependencies within their phase
- Each phase ends with a Playwright browser verification checkpoint (per constitution Art VI §6.5)
- Commit after each completed phase using conventional commits (`feat:`, `perf:`, etc.)
- GSAP is used **only** for discrete animation events (snap, dive, exit, entrance). Continuous motion lives in `useFrame`.
- Canvas components MUST NOT import Tailwind classes. UI components MUST NOT import Three.js.
- All shader files require a JSDoc header block (uniforms list + effect description) per constitution Art VII §7.2.
