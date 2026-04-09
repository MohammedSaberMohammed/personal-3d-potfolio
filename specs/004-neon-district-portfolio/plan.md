# Implementation Plan: Neon District — 3D Cyberpunk Portfolio

**Branch**: `004-neon-district-portfolio` | **Date**: 2026-04-09 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/004-neon-district-portfolio/spec.md`

## Summary

Build a gamified 3D cyberpunk city portfolio using React Three Fiber with isometric RPG-style navigation. Visitors control a character through 5 neon-lit districts (Neon Plaza, The Forge, The Archive, The Mainframe, The Signal Tower), each surfacing professional content via holographic terminal interactions. Includes XP/achievement gamification, 4-tier performance degradation, and a Quick View fallback for non-gamers. This represents a full creative pivot from the prior "Code Universe" galaxy concept to a cyberpunk city RPG.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js >= 18.17
**Primary Dependencies**: Next.js 14 (App Router), React 18, React Three Fiber, @react-three/drei, @react-three/rapier, GSAP + @gsap/react, Zustand, Tailwind CSS v3, Howler.js, @react-three/postprocessing
**Storage**: Local Storage (player state persistence), static TypeScript data files (`/data/`)
**Testing**: Vitest (unit/integration), Playwright (E2E, phase validation gates per constitution S6.5)
**Target Platform**: Web — Desktop (primary, full 3D), Mobile (secondary, tiered 3D/2D), Tablet (mobile tier)
**Project Type**: Web application (Next.js SSR + client-side 3D game-like experience)
**Performance Goals**: Tier 1: 60fps (discrete GPU), Tier 2: 45fps (integrated GPU), Tier 3: 30fps (mobile), Tier 4: static 2D fallback. FCP < 1.5s, TTI < 3.0s, 3D scene render < 3.0s
**Constraints**: Initial JS bundle < 200KB gzipped, total 3D asset budget < 10MB, Lighthouse >= 90 (Perf/A11y/BP)
**Scale/Scope**: Single-page portfolio with 5 3D districts, ~15-20 interactive elements, 8 achievements, 5 easter eggs

## Constitution Check

_GATE: Must pass before Phase 0 research. Re-check after Phase 1 design._

### Pre-Phase 0 Check

| Principle                                | Status               | Notes                                                                                                                                                                                          |
| ---------------------------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| S2.1 Next.js 14 App Router               | PASS                 | Spec aligns — Next.js 14 with App Router confirmed                                                                                                                                             |
| S2.2 Three.js + R3F stack                | PASS                 | Spec uses R3F, drei, rapier, postprocessing                                                                                                                                                    |
| S2.3 Animation (GSAP + Framer Motion)    | VIOLATION            | Spec uses GSAP only for all animations; Framer Motion not specified for 2D UI. Will adopt Framer Motion for 2D UI panels per constitution                                                      |
| S2.4 Styling (Tailwind + fonts)          | VIOLATION            | Spec uses Orbitron + Exo 2 + JetBrains Mono. Constitution requires Syne + JetBrains Mono. See Complexity Tracking                                                                              |
| S2.5 State (Zustand)                     | PASS                 | Spec confirms Zustand for global state                                                                                                                                                         |
| S2.6 Tooling (pnpm, Vercel, ESLint)      | PASS                 | Spec deploys to Vercel; will use pnpm, ESLint+Prettier, Husky                                                                                                                                  |
| S3.1 Canvas/UI separation                | PASS                 | Spec explicitly separates HUD overlay (Tailwind HTML) from R3F canvas                                                                                                                          |
| S3.3 Data layer in /data/                | PASS                 | Spec confirms static data files for all portfolio content                                                                                                                                      |
| S3.4 Performance architecture            | VIOLATION            | Constitution says `frameloop="demand"` but real-time character movement requires `frameloop="always"`. See Complexity Tracking                                                                 |
| S3.5 WebGL fallback                      | PASS                 | 4-tier degradation with polished 2D fallback at Tier 4                                                                                                                                         |
| **S4.1 Design concept (NON-NEGOTIABLE)** | **VIOLATION**        | Constitution mandates "The Code Universe" galaxy theme. Spec pivots to "Neon District" cyberpunk city. **Requires constitution amendment.** See Complexity Tracking                            |
| S4.2 Color system                        | VIOLATION            | New cyberpunk palette (#030308, #00F0FF, #FF00E5, #8B00FF, #FFB800) replaces galaxy palette. See Complexity Tracking                                                                           |
| **S5.2 Projects (NON-NEGOTIABLE)**       | PASS WITH ADJUSTMENT | Spec says "3-5 key projects" but constitution requires 6 specific projects. Will include all 6 (Najiz, SAIP, Mnar, Tanafos, GDPT Licenses, NPM Packages) as holographic terminals in The Forge |
| S5.3 Skills clusters                     | PASS                 | The Mainframe skill graph maps to constitution's skill clusters                                                                                                                                |
| S5.4 Key achievements                    | PASS                 | Will feature achievements prominently in The Archive data pillars                                                                                                                              |
| S6.1 WCAG 2.1 AA                         | PASS                 | Quick View fallback ensures accessible content; 2D UI overlay meets AA                                                                                                                         |
| S6.2 Performance budgets                 | PASS                 | Spec targets align with constitution budgets                                                                                                                                                   |
| S6.5 Phase validation gates              | PASS                 | Will use Playwright for phase-end verification                                                                                                                                                 |
| S7.3 Spec/plan separation                | PASS                 | Spec contains no tech details; plan contains all engineering decisions                                                                                                                         |
| S8.2 Contact form security               | PASS                 | Will implement rate limiting + honeypot per constitution                                                                                                                                       |

### Gate Result: PASS WITH VIOLATIONS

6 violations identified — all justified in Complexity Tracking below. The primary violation (S4.1 design concept pivot) represents an intentional creative direction change authorized by the project owner via the Notion spec.

## Project Structure

### Documentation (this feature)

```text
specs/004-neon-district-portfolio/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (via /speckit.tasks)
```

### Source Code (repository root)

```text
app/
├── layout.tsx                     # Root layout, fonts (Orbitron, JetBrains Mono, Exo 2), metadata
├── page.tsx                       # Entry point, loads NeonDistrict scene
├── api/
│   └── contact/
│       └── route.ts               # Contact form API (rate limiting + honeypot)
├── globals.css                    # Tailwind base + cyberpunk design tokens

components/
├── canvas/                        # 3D Layer (R3F only — no Tailwind, no Framer Motion)
│   ├── NeonDistrictScene.tsx      # Main R3F <Canvas> scene container
│   ├── IsometricCamera.tsx        # 45° isometric follow camera with GSAP transitions
│   ├── CharacterController.tsx    # WASD/rapier character with walk animation
│   ├── CityGround.tsx            # Grid shader ground plane with wet reflections
│   ├─�� districts/
│   │   ├── NeonPlaza.tsx          # Central hub — neon text, holographic billboards
│   │   ├── TheForge.tsx           # Projects — holographic terminals
│   │   ├── TheArchive.tsx         # Experience — data pillars corridor
│   │   ├─�� TheMainframe.tsx       # Skills — server room, skill graph nodes
│   │   └── TheSignalTower.tsx     # Contact — tower with antenna
│   ├── interactables/
│   │   ├── HolographicTerminal.tsx  # Project terminal (The Forge)
│   │   ├── DataPillar.tsx           # Experience pillar (The Archive)
│   │   ├── SkillNode.tsx            # Skill node (The Mainframe)
│   │   └── ContactTerminal.tsx      # Contact form terminal (Signal Tower)
│   ├── effects/
│   │   ├── PostFX.tsx             # Bloom, ChromaticAberration, Vignette, Noise
│   │   ├── RainSystem.tsx         # Particle rain (500-1000 particles)
│   │   ├── NeonSignFlicker.tsx    # Sine wave + noise flicker shader
│   │   ├── FogVolume.tsx          # Volumetric fog at distance
│   │   └── DataParticles.tsx      # Floating dust/data particles
│   ├���─ environment/
│   │   ├── CityLighting.tsx       # Three-point cyberpunk lighting
│   │   ├── NeonSigns.tsx          # Instanced neon signs with flicker
│   │   └���─ Buildings.tsx          # City block geometry (InstancedMesh)
│   └── character/
│       ├── PlayerModel.tsx        # Low-poly cyberpunk character
│       └── WalkCycle.tsx          # AnimationMixer walk/idle states
├── ui/                            # 2D Layer (HTML/CSS only — no R3F imports)
│   ├── HUD.tsx                    # Master HUD container
│   ├── XPBar.tsx                  # XP progress bar + level display
│   ├── AchievementBadges.tsx      # Badge row (bottom-left)
│   ├── Minimap.tsx                # District map + completion status
│   ├── InfoPanel.tsx              # Slide-in content panel (Framer Motion)
│   ├── QuickView.tsx              # Traditional scrollable portfolio overlay
│   ├── LoadingScreen.tsx          # Cyberpunk loading screen
│   ├── LevelUpCelebration.tsx     # Level-up animation overlay
│   ├── AchievementToast.tsx       # Achievement unlock notification
│   ├── VirtualJoystick.tsx        # Mobile touch controls
│   ├── SoundToggle.tsx            # Sound on/off toggle
│   ├── ContactForm.tsx            # Contact form (inside InfoPanel)
│   └── DistrictLabel.tsx          # Current district name display

data/
├── experience.ts                  # WorkExperience[] — 4 career entries
├── projects.ts                    # Project[] — 6 projects (Najiz, SAIP, Mnar, Tanafos, GDPT, NPM)
├── skills.ts                      # SkillGroup[] — 7 clusters per constitution S5.3
├── personal.ts                    # PersonalInfo — name, title, tagline, social links
��── meta.ts                        # SiteMeta — SEO metadata
├── achievements.ts                # Achievement[] — 8 achievement definitions
├── districts.ts                   # District[] — 5 district configs (bounds, content, interactables)
└── gamification.ts                # XP thresholds, level titles, XP source values

hooks/
├── useCharacterMovement.ts        # WASD/arrow key input + rapier physics
├── useDistrictDetection.ts        # Zone boundary detection + events
├── useInteraction.ts              # E-key/tap proximity interaction
├── useGameState.ts                # XP, achievements, level tracking
├── usePerformanceTier.ts          # GPU/device detection → tier assignment
├── useLocalProgress.ts            # LocalStorage persist/restore
├── useKonamiCode.ts               # Easter egg: Konami code listener
├── useTimeOfDay.ts                # Easter egg: Night Shift detection
├── useSoundManager.ts             # Howler.js wrapper, mute state
└── useWebGLSupport.ts             # WebGL 2.0 feature detection

store/
├── useGameStore.ts                # Zustand: XP, level, achievements, visited districts
├── useUIStore.ts                  # Zustand: panel visibility, active district, Quick View
└── useSettingsStore.ts            # Zustand: sound, performance tier, minimap toggle

lib/
├── performanceDetector.ts         # WebGL renderer info + device benchmarking
├── materials.ts                   # Shared neon materials, glow shaders
├── shaders/
│   ├── neonGlow.vert.glsl         # Neon glow vertex shader
│   ├── neonGlow.frag.glsl         # Neon glow fragment shader
│   ├─�� grid.frag.glsl             # City ground grid shader
│   ├─�� hologram.frag.glsl         # Holographic effect shader
│   ├── rain.vert.glsl             # Rain particle vertex shader
│   └── matrixRain.frag.glsl       # Easter egg: Matrix code rain
├── logger.ts                      # Structured logger (no console.log)
└── constants.ts                   # Color palette, XP values, tier configs

public/
├── models/                        # Draco-compressed GLB files
│   ├── character.glb              # Player character model
│   ├── neon-plaza.glb             # Central hub geometry
│   ├── the-forge.glb              # Workshop district
│   ├── the-archive.glb            # Corridor district
│   ├── the-mainframe.glb          # Server room district
│   └── signal-tower.glb           # Tower district
├── textures/                      # WebP textures
│   ├── ground-normal.webp
│   ├── neon-sign-atlas.webp
│   └── building-facade.webp
├── audio/
│   ├── ambient-cyberpunk.mp3      # Background loop
│   ├── terminal-hack.mp3          # Interaction SFX
│   ├── level-up.mp3               # Level-up SFX
│   └── signal-send.mp3            # Contact form submit SFX
└── cv/
    └── mohammed-saber-cv.pdf      # Downloadable CV

workers/
└── particleEngine.worker.ts       # Off-thread rain/data particle computation
```

**Structure Decision**: Single Next.js app (no monorepo). The Canvas/UI separation is enforced at the component directory level per constitution S3.1. All 3D code lives in `components/canvas/`, all HTML overlay in `components/ui/`. Communication between layers is exclusively via Zustand stores.

## Complexity Tracking

| Violation                                                                           | Why Needed                                                                                                                                                                                       | Simpler Alternative Rejected Because                                                                                                   |
| ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| S4.1 Design concept: "Neon District" cyberpunk city replaces "Code Universe" galaxy | Owner-authorized creative pivot via Notion spec. The cyberpunk RPG concept adds gamification, spatial exploration, and higher engagement metrics that the galaxy orbit concept could not achieve | The galaxy theme was passive (scroll-driven); the RPG city is active (player-controlled), fundamentally different interaction paradigm |
| S4.2 Color palette: Cyberpunk neons replace galaxy palette                          | The cyberpunk aesthetic requires high-contrast neon colors (#00F0FF, #FF00E5, #8B00FF) against void black (#030308) to achieve the noir city atmosphere                                          | Remapping galaxy colors to city elements would look incoherent; the palette IS the mood                                                |
| S2.3 Framer Motion: Constitution requires it for 2D UI but spec omits it            | Will ADD Framer Motion for 2D UI panel animations (InfoPanel, QuickView, AchievementToast) per constitution. GSAP handles 3D camera transitions only                                             | Not a rejection — adopting both. GSAP for 3D, Framer Motion for 2D, per constitution intent                                            |
| S2.4 Typography: Orbitron + Exo 2 replace Syne                                      | Orbitron is a geometric futuristic typeface essential to the cyberpunk aesthetic. Syne's humanist warmth conflicts with the cold, digital city vibe                                              | Using Syne in a cyberpunk context would create visual dissonance; Orbitron is the genre-standard display face                          |
| S3.4 frameloop="always" instead of "demand"                                         | Real-time character movement, rain particles, neon flicker, and ambient animations require continuous rendering. A demand-only loop would freeze the city                                        | The game-like nature of the experience means the scene is always animated; demand mode suits static/scroll-driven scenes               |
| S5.2 Projects: Expanding to 6 per constitution                                      | Spec said "3-5" but constitution S5.2 (non-negotiable) requires 6 specific projects. All 6 will be holographic terminals in The Forge district                                                   | No rejection — constitution overrides spec count. All 6 projects included                                                              |
