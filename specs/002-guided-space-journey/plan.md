# Implementation Plan: Guided Space Journey Portfolio

**Branch**: `002-guided-space-journey` | **Date**: 2026-04-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-guided-space-journey/spec.md`

## Summary

Redesign the 3D portfolio from a free-scroll experience to an Active Theory-inspired **guided space journey** with section-snapping navigation, cinematic camera fly-to transitions, per-project planet stops, a constellation-based skills display, and a functional contact section. The site uses a calmer color palette, reintroduces safe post-processing, and supports desktop (scroll/click), mobile (swipe), and keyboard navigation. See [research.md](./research.md) for all technical decisions.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js >= 18.17
**Primary Dependencies**: Next.js 14 (App Router), React 18, Three.js, @react-three/fiber, @react-three/drei, @react-three/postprocessing, GSAP, Framer Motion, Zustand, Tailwind CSS
**Storage**: N/A (static data files in `/data/`)
**Testing**: Vitest (unit), Playwright (E2E)
**Target Platform**: Desktop browsers (primary), mobile browsers (secondary) — Chrome, Safari, Firefox, Edge (latest 2 versions)
**Project Type**: Single-page web application (Next.js App Router, client-rendered 3D)
**Performance Goals**: 30+ FPS on mid-range hardware, <4s load to interactive, <1.5s camera transitions
**Constraints**: <200KB initial JS gzipped, no server-side rendering for 3D components, graceful degradation on low-end devices
**Scale/Scope**: 5 navigable sections, 6 project planets, 7 skill constellations (~35 individual skills), 4 career eras

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Phase 0 Gate

| Article   | Requirement                                     | Status    | Notes                                                   |
| --------- | ----------------------------------------------- | --------- | ------------------------------------------------------- |
| II §2.1   | Next.js 14 App Router                           | PASS      | No change                                               |
| II §2.2   | Three.js + R3F + drei                           | PASS      | No change                                               |
| II §2.3   | GSAP for camera, Framer Motion for UI only      | PASS      | No change                                               |
| II §2.4   | Tailwind for UI only, no CSS-in-JS              | PASS      | No change                                               |
| II §2.5   | Zustand for global state                        | PASS      | Store updated, not replaced                             |
| III §3.1  | Canvas/UI layer separation                      | PASS      | Maintained — new components follow same boundary        |
| III §3.3  | Data in `/data/` files, no hardcoded strings    | PASS      | New `contact.ts` follows pattern                        |
| III §3.4  | frameloop="demand"                              | VIOLATION | Using "always" — see Complexity Tracking                |
| III §3.5  | WebGL fallback strategy                         | PASS      | 2D fallback retained                                    |
| IV §4.1   | "The Code Universe" design concept              | PASS      | Enhanced, not changed                                   |
| IV §4.2   | Color system palette                            | VIOLATION | Accent cyan changed — see Complexity Tracking           |
| IV §4.4   | Motion: purposeful, smooth, respectful          | PASS      | All transitions use GSAP easing, reduced-motion honored |
| IV §4.5   | Three-point lighting, hover states, shader docs | PASS      | Maintained                                              |
| V §5.1    | All 4 career eras represented                   | PASS      | OrbitRings unchanged                                    |
| V §5.2    | All 6 projects as planet nodes                  | PASS      | Enhanced — each gets dedicated camera stop              |
| V §5.3    | Skills grouped in clusters                      | VIOLATION | Nebula → Constellation — see Complexity Tracking        |
| VI §6.1   | WCAG 2.1 AA for UI overlays                     | PASS      | New overlays follow same patterns                       |
| VI §6.2   | Performance budgets                             | PASS      | Post-processing auto-disables on low FPS                |
| VIII §8.1 | No sensitive data in repo                       | PASS      | Contact data uses placeholder defaults                  |

### Post-Phase 1 Gate (re-check after design)

All pre-Phase 0 items remain valid. Three violations documented and justified in Complexity Tracking below.

## Project Structure

### Documentation (this feature)

```text
specs/002-guided-space-journey/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0: technical decisions
├── data-model.md        # Phase 1: entity definitions
├── quickstart.md        # Phase 1: integration scenarios
├── checklists/
│   └── requirements.md  # Spec quality checklist
└── tasks.md             # Phase 2 output (/speckit.tasks command)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                    # Root layout (unchanged)
├── page.tsx                      # Entry point (unchanged)
└── projects/[slug]/page.tsx      # Deep-link routes (unchanged)

components/
├── canvas/                       # 3D Canvas Layer (R3F only)
│   ├── Universe.tsx              # MODIFIED — updated imports/children
│   ├── CameraRig.tsx             # REWRITTEN — fly-to-section system
│   ├── SpaceEnvironment.tsx      # NEW — skybox + galaxy + nebula + dust
│   ├── SunCore.tsx               # UNCHANGED
│   ├── HeroParticles.tsx         # MODIFIED — instant formation
│   ├── OrbitRing.tsx             # UNCHANGED (glow corona already added)
│   ├── PlanetNode.tsx            # MODIFIED — distance-based scaling
│   ├── SkillConstellation.tsx    # NEW — replaces SkillsNebula
│   ├── ContactBeacon.tsx         # NEW — replaces ContactScene
│   ├── PostFX.tsx                # NEW — safe post-processing
│   └── AchievementMarker.tsx     # UNCHANGED
│
├── ui/                           # 2D UI Overlay Layer (HTML/CSS only)
│   ├── PortfolioShell.tsx        # MODIFIED — new scroll structure, remove audio
│   ├── LoadingScreen.tsx         # UNCHANGED
│   ├── HeroText.tsx              # UNCHANGED
│   ├── NavOverlay.tsx            # MODIFIED — click-to-fly
│   ├── ProjectPanel.tsx          # NEW — replaces ProjectModal
│   ├── ContactOverlay.tsx        # NEW — contact info display
│   ├── SectionHUD.tsx            # NEW — section name indicator
│   ├── ContactDock.tsx           # REMOVED (replaced by ContactOverlay)
│   ├── CursorGlow.tsx            # UNCHANGED
│   ├── ScrollProgress.tsx        # REMOVED (replaced by SectionHUD)
│   ├── FallbackPortfolio.tsx     # UNCHANGED
│   └── CanvasErrorBoundary.tsx   # UNCHANGED

data/
├── contact.ts                    # NEW — contact info defaults
├── experience.ts                 # UNCHANGED
├── projects.ts                   # UNCHANGED
├── skills.ts                     # UNCHANGED
├── achievements.ts               # UNCHANGED
└── types.ts                      # MODIFIED — add ContactInfo type

hooks/
├── useSectionSnap.ts             # NEW — section-snap navigation (wheel + keyboard arrows)
├── useSwipeNavigation.ts         # NEW — mobile touch gestures
├── useScrollCamera.ts            # REMOVED (replaced by useSectionSnap)
├── useWebGLSupport.ts            # UNCHANGED
└── useReducedMotion.ts           # UNCHANGED

lib/
├── constants.ts                  # MODIFIED — updated palette + timing
├── cameraPath.ts                 # MODIFIED — per-section + per-planet positions
├── materials.ts                  # UNCHANGED
├── logger.ts                     # UNCHANGED
└── shaders/
    ├── galaxy.vert.glsl          # NEW — spiral galaxy vertex shader
    ├── galaxy.frag.glsl          # NEW — spiral galaxy fragment shader
    ├── nebula.frag.glsl          # NEW — nebula cloud fragment shader
    ├── core.frag.glsl            # UNCHANGED
    ├── planet.vert.glsl          # UNCHANGED
    ├── planet.frag.glsl          # UNCHANGED
    └── particle.vert/frag.glsl   # MODIFIED — instant formation

store/
└── usePortfolioStore.ts          # MODIFIED — see data-model.md

workers/
└── particleEngine.worker.ts      # UNCHANGED

e2e/
└── portfolio.spec.ts             # MODIFIED — updated for new navigation

DELETED FILES:
  components/canvas/Galaxy.tsx          → replaced by SpaceEnvironment.tsx
  components/canvas/SkillsNebula.tsx    → replaced by SkillConstellation.tsx
  components/canvas/ContactScene.tsx    → replaced by ContactBeacon.tsx
  components/ui/AudioToggle.tsx         → audio removed
  components/ui/ProjectModal.tsx        → replaced by ProjectPanel.tsx
  components/ui/ContactDock.tsx         → replaced by ContactOverlay.tsx
  components/ui/ScrollProgress.tsx      → replaced by SectionHUD.tsx
  hooks/useScrollCamera.ts             → replaced by useSectionSnap.ts
```

**Structure Decision**: Existing Next.js App Router single-project structure maintained. All changes are within the existing `components/canvas/`, `components/ui/`, `hooks/`, `lib/`, `data/`, and `store/` directories. No new top-level directories introduced. The canvas/UI layer boundary per Art III §3.1 is strictly maintained.

## Complexity Tracking

| Violation                                                                      | Why Needed                                                                                                                                                                                                                                                              | Simpler Alternative Rejected Because                                                                                                                                                                                                                         |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| frameloop="always" (Art III §3.4 says "demand")                                | Reactive frameloop switching between "always" and "demand" causes R3F to briefly stop/restart its render loop, producing black frames during transitions. Discovered during implementation of feature 001.                                                              | "demand" mode is architecturally correct but produces visible rendering artifacts. "always" with efficient useFrame callbacks (early return when idle) achieves comparable GPU savings without visual glitches.                                              |
| Accent cyan #00b4d8 (Art IV §4.2 specifies #00d4ff)                            | User explicitly requested "calm and relaxing" aesthetic. The electric cyan #00d4ff was described as too aggressive/neon. The softer ocean cyan #00b4d8 maintains the cyan identity while reducing visual harshness.                                                     | Keeping #00d4ff: directly contradicts the user's stated preference for a calmer experience. This is a deliberate design evolution, not an arbitrary color change. Constitution Art IV §4.2 allows new colors "with explicit justification" — this qualifies. |
| Skills as Constellation (Art V §5.3 says "nebula zone" with "floating labels") | User explicitly chose "Constellation Map" (Option A) over nebula particles during the interview. The constellation metaphor (stars connected by lines, like a star chart) better communicates technical breadth at a glance and is "light and smooth" per user request. | Keeping nebula particles: user explicitly rejected the heavy particle approach as "badly blended above everything" and requested a lighter, smoother option. Constellation preserves the spatial grouping concept while improving readability.               |
| Audio removed (Art II §2.5 mentions "audio preference" in React Context)       | User explicitly stated "Remove audio." No audio functionality is desired.                                                                                                                                                                                               | Keeping audio: directly contradicts user instruction. Removing a feature is simpler than maintaining an unwanted one.                                                                                                                                        |
