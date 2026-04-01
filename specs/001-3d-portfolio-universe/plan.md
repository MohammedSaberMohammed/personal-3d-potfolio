# Implementation Plan: 3D Portfolio Universe

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-3d-portfolio-universe/spec.md`

## Summary

Build a cinematic, scroll-driven 3D portfolio website using Next.js 14
App Router with React Three Fiber as the 3D rendering layer. The
experience is a navigable galaxy ("The Code Universe") where career eras
are orbital rings, projects are clickable planet nodes, and skills float
in a nebula zone. GSAP ScrollTrigger drives the camera along a spline
path through the scene. A polished 2D fallback serves devices without
WebGL capability. The site is deployed as a static Vercel deployment with
all content in typed TypeScript data files.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js >= 18.17
**Primary Dependencies**: Next.js 14 (App Router), React 18, Three.js,
@react-three/fiber, @react-three/drei, @react-three/postprocessing,
GSAP (with ScrollTrigger), Framer Motion, Zustand, Tailwind CSS 3.x
**Storage**: N/A — static site, all content in `/data/*.ts` files
**Testing**: Vitest (unit/integration), Playwright (E2E)
**Target Platform**: Web (Vercel), Desktop primary, Mobile secondary
**Project Type**: Static web application with 3D rendering
**Performance Goals**: FCP < 1.5s, TTI < 3.0s, 3D scene render < 3.0s,
LCP < 2.5s, Lighthouse >= 90 (Perf/A11y/BP), initial JS < 200KB gzip
**Constraints**: Canvas/UI layer separation (no cross-imports), no
CSS-in-JS, pnpm only, Conventional Commits, WCAG 2.1 AA for 2D overlay
**Scale/Scope**: 5 scene sections, 6 project planets, 7 skill groups,
4 career eras, 6 key achievements, 1 ambient audio loop

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

| Gate                          | Constitution Ref | Status | Notes                                                              |
| ----------------------------- | ---------------- | ------ | ------------------------------------------------------------------ |
| Next.js 14 App Router         | Art II S2.1      | PASS   | Using Next.js 14 with App Router, Server + Client Components       |
| TypeScript strict mode        | Art II S2.1      | PASS   | All files typed, no `any` without justification                    |
| Three.js + R3F                | Art II S2.2      | PASS   | Three.js, @react-three/fiber, drei, postprocessing                 |
| Drei over reimplementation    | Art II S2.2      | PASS   | Stars, Float, Text3D, Environment from drei                        |
| GSAP for camera transitions   | Art II S2.3      | PASS   | GSAP ScrollTrigger for scroll-camera, GSAP timelines for nav jumps |
| Framer Motion 2D only         | Art II S2.3      | PASS   | Framer Motion restricted to `components/ui/`                       |
| Tailwind UI only              | Art II S2.4      | PASS   | Tailwind in `components/ui/` only, never in canvas                 |
| No CSS-in-JS                  | Art II S2.4      | PASS   | CSS Modules for fine-grained styles                                |
| Syne + JetBrains Mono         | Art II S2.4      | PASS   | Loaded via `next/font/google`                                      |
| Zustand state management      | Art II S2.5      | PASS   | Single store, no Redux                                             |
| React Context for theme/audio | Art II S2.5      | PASS   | Audio preference via Context                                       |
| URL state deep-linking        | Art II S2.5      | PASS   | `/projects/[slug]` via Next.js router                              |
| pnpm package manager          | Art II S2.6      | PASS   | pnpm for all dependency management                                 |
| Vercel deployment             | Art II S2.6      | PASS   | Static export to Vercel                                            |
| ESLint + Prettier + Husky     | Art II S2.6      | PASS   | Pre-commit hooks enforced                                          |
| Canvas/UI separation          | Art III S3.1     | PASS   | Strict `components/canvas/` vs `components/ui/` boundary           |
| Data in `/data/` only         | Art III S3.3     | PASS   | No hardcoded strings in components                                 |
| frameloop="demand" default    | Art III S3.4     | NOTE   | Using `frameloop="always"` during scroll — see R1 in research.md   |
| Dynamic imports, no SSR       | Art III S3.4     | PASS   | `next/dynamic` with `{ ssr: false }` for Canvas                    |
| Draco GLTF + WebP textures    | Art III S3.4     | PASS   | Asset pipeline defined                                             |
| LOD for distant objects       | Art III S3.4     | PASS   | Low-poly swap for far planets                                      |
| Web Worker for particles      | Art III S3.4     | PASS   | `particleEngine.worker.ts` for off-thread math                     |
| WebGL fallback detection      | Art III S3.5     | PASS   | `detect-gpu` + benchmark, see R3                                   |
| "Code Universe" design        | Art IV S4.1      | PASS   | Galaxy, orbits, planets, nebula, docking station                   |
| Color palette tokens          | Art IV S4.2      | PASS   | 7 tokens defined, Tailwind config extends                          |
| Typography rules              | Art IV S4.3      | PASS   | Syne 800/600, JetBrains Mono 400/500, min 11px                     |
| prefers-reduced-motion        | Art IV S4.4      | PASS   | All non-essential animations disabled                              |
| Three-point lighting          | Art IV S4.5      | PASS   | Ambient + directional + rim in scene                               |
| Hover states on 3D objects    | Art IV S4.5      | PASS   | Rim glow shader + cursor change                                    |
| GLSL shader docs              | Art IV S4.5      | PASS   | Comment blocks on all shader files                                 |
| 4 career eras                 | Art V S5.1       | PASS   | All 4 represented as orbital rings                                 |
| 6 projects (non-negotiable)   | Art V S5.2       | PASS   | All 6 as planet nodes                                              |
| 7 skill groups                | Art V S5.3       | PASS   | All 7 in nebula zone                                               |
| 6 achievements featured       | Art V S5.4       | PASS   | Visually emphasized throughout                                     |
| English, evidence-driven tone | Art V S5.5       | PASS   | No vague claims                                                    |
| WCAG 2.1 AA                   | Art VI S6.1      | PASS   | Keyboard nav, aria-labels, focus states                            |
| Performance budgets           | Art VI S6.2      | PASS   | All metrics defined and targeted                                   |
| No console.log                | Art VI S6.4      | PASS   | Structured logger utility                                          |
| Conventional Commits          | Art VI S6.4      | PASS   | Enforced via commitlint                                            |
| JSDoc on components/hooks     | Art VII S7.2     | PASS   | Required for all public interfaces                                 |
| No secrets in repo            | Art VIII S8.1    | PASS   | `.env.local` + Vercel env vars                                     |

**frameloop NOTE**: Constitution S3.4 specifies `frameloop="demand"` as
default. During scroll-driven animation, the camera moves continuously,
requiring `frameloop="always"`. This is compliant because S3.4 states
"Components that need continuous animation MUST explicitly use useFrame."
The scroll camera qualifies. An idle timeout switches back to `"demand"`
after 2 seconds of no scroll to conserve GPU.

**All gates pass. No violations.**

## Project Structure

### Documentation (this feature)

```text
specs/001-3d-portfolio-universe/
├── plan.md              # This file
├── spec.md              # Feature specification
├── research.md          # Phase 0 research findings
├── data-model.md        # Entity interfaces and state shape
├── quickstart.md        # Developer setup guide
├── contracts/
│   ├── store-contract.md    # Zustand store interface contract
│   └── url-routes.md        # URL routing contract
└── tasks.md             # Phase 2 output (/speckit.tasks)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                       # Root layout: fonts, metadata, providers
├── page.tsx                         # Entry: loading screen + dynamic Canvas import
├── globals.css                      # Tailwind directives + CSS custom properties
└── projects/
    └── [slug]/
        └── page.tsx                 # Deep-link: project modal auto-open

components/
├── canvas/                          # 3D LAYER — R3F only, no Tailwind/Framer
│   ├── Universe.tsx                 # Root <Canvas> with scene composition
│   ├── CameraRig.tsx                # GSAP-driven camera on spline path
│   ├── Galaxy.tsx                   # Star background (drei Stars)
│   ├── SunCore.tsx                  # Central glowing core (custom shader)
│   ├── HeroParticles.tsx            # Particle name formation effect
│   ├── OrbitRing.tsx                # Career era orbital ring (instanced)
│   ├── PlanetNode.tsx               # Project planet (hover rim glow shader)
│   ├── SkillsNebula.tsx             # Floating skill labels in nebula zone
│   ├── ContactScene.tsx             # Docking station 3D elements
│   ├── AchievementMarker.tsx        # Floating achievement metric displays
│   ├── ParticleField.tsx            # Ambient floating particles
│   └── PostFX.tsx                   # Bloom, DOF, vignette, chromatic aberration
└── ui/                              # 2D LAYER — HTML/CSS only, no R3F/Three.js
    ├── LoadingScreen.tsx             # Branded loading screen (SSR-rendered)
    ├── NavOverlay.tsx                # Floating section navigation
    ├── ProjectModal.tsx              # Project detail panel (Framer Motion)
    ├── SkillsPanel.tsx               # Skills detail overlay
    ├── HeroText.tsx                  # Name + title text reveal (Framer Motion)
    ├── AchievementBadge.tsx          # Achievement metric badge component
    ├── ContactDock.tsx               # Contact links dock
    ├── AudioToggle.tsx               # Mute/unmute toggle button
    └── FallbackPortfolio.tsx         # Complete 2D fallback site

data/
├── experience.ts                    # WorkExperience[] — 4 career eras
├── projects.ts                      # Project[] — 6 projects
├── skills.ts                        # SkillGroup[] — 7 groups
├── personal.ts                      # PersonalInfo — singleton
├── achievements.ts                  # Achievement[] — 6 achievements
└── meta.ts                          # SiteMeta — SEO/OG configuration

hooks/
├── useScrollCamera.ts               # GSAP ScrollTrigger ↔ camera binding
├── usePlanetClick.ts                # Planet click → modal open + URL push
├── useWebGLSupport.ts               # WebGL detection + GPU benchmark
├── useReducedMotion.ts              # prefers-reduced-motion detection
└── useAudio.ts                      # Web Audio API ambient audio manager

lib/
├── cameraPath.ts                    # CatmullRomCurve3 spline for camera path
├── materials.ts                     # Shared Three.js materials
├── gpuBenchmark.ts                  # Brief GPU performance test
├── shaders/
│   ├── core.frag.glsl               # Sun core plasma effect shader
│   ├── planet.vert.glsl             # Planet vertex shader (standard)
│   ├── planet.frag.glsl             # Planet fragment shader (rim glow)
│   └── particle.vert.glsl           # Particle vertex shader (text formation)
├── logger.ts                        # Structured logger (no console.log)
└── constants.ts                     # Named constants (colors, sizes, timings)

store/
└── usePortfolioStore.ts             # Zustand global state (see store-contract.md)

public/
├── models/                          # Draco-compressed GLTF files (if any)
├── textures/                        # WebP/KTX2 planet textures
├── audio/
│   └── ambient.mp3                  # Space ambient audio loop (~1-2MB)
└── fonts/
    └── syne-bold.json               # Typeface JSON for TextGeometry

workers/
└── particleEngine.worker.ts         # Off-thread particle position computation

tests/
├── unit/                            # Vitest unit tests
│   ├── data/                        # Data file validation tests
│   ├── hooks/                       # Hook logic tests
│   └── lib/                         # Utility function tests
├── integration/                     # Vitest integration tests
│   └── store/                       # Zustand store behavior tests
└── e2e/                             # Playwright E2E tests
    ├── hero.spec.ts                 # Hero scene loads, particles assemble
    ├── navigation.spec.ts           # Scroll + nav overlay transitions
    ├── projects.spec.ts             # Planet click → modal → deep link
    ├── fallback.spec.ts             # 2D fallback renders all content
    └── accessibility.spec.ts        # Keyboard nav, focus states, ARIA
```

**Structure Decision**: Next.js App Router structure (no `src/` wrapper)
with the canonical `/app`, `/components`, `/data`, `/hooks`, `/lib`,
`/store` layout prescribed by the constitution Appendix B. Canvas/UI
separation enforced at the directory level. Tests organized by type
(unit/integration/e2e) at the project root.

## Complexity Tracking

> No constitution violations. All gates pass. No entries needed.

| Violation                          | Why Needed                                         | Simpler Alternative Rejected Because                                                                                                                                                                |
| ---------------------------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `frameloop="always"` during scroll | Scroll-driven camera requires continuous rendering | `"demand"` would cause camera to freeze mid-scroll. Idle timeout switches back to `"demand"` when not scrolling. Constitution S3.4 explicitly allows continuous `useFrame` for animated components. |
