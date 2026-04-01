# Tasks: 3D Portfolio Universe

**Input**: Design documents from `/specs/001-3d-portfolio-universe/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Not explicitly requested in the feature specification. Test tasks are excluded.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Next.js App Router: `app/`, `components/`, `data/`, `hooks/`, `lib/`, `store/`
- Canvas layer: `components/canvas/` (R3F only, no Tailwind)
- UI layer: `components/ui/` (HTML/CSS only, no Three.js)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize Next.js 14 project, install all dependencies, configure tooling

- [x] T001 Initialize Next.js 14 App Router project with pnpm and TypeScript strict mode in project root
- [x] T002 Install 3D dependencies: three, @react-three/fiber, @react-three/drei, @react-three/postprocessing, and @types/three via pnpm
- [x] T003 [P] Install animation dependencies: gsap (with ScrollTrigger, ScrollToPlugin), framer-motion via pnpm
- [x] T004 [P] Install state and utility dependencies: zustand, detect-gpu via pnpm
- [x] T005 Configure Tailwind CSS 3.x with custom color tokens from constitution palette in tailwind.config.ts
- [x] T006 Configure Syne and JetBrains Mono fonts via next/font/google in app/layout.tsx
- [x] T007 [P] Configure ESLint, Prettier, Husky, lint-staged, and commitlint for Conventional Commits
- [x] T008 Create project directory structure: components/canvas/, components/ui/, data/, hooks/, lib/shaders/, store/, workers/, public/models/, public/textures/, public/audio/, public/fonts/
- [x] T009 [P] Create .env.example with NEXT_PUBLIC_SITE_URL placeholder and .gitignore entries

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T010 Create TypeScript interfaces for all data entities (WorkExperience, Project, SkillGroup, PersonalInfo, Achievement, SiteMeta) in data/types.ts per data-model.md
- [x] T011 [P] Create lib/constants.ts with named constants for colors (--bg-deep, --accent-cyan, etc.), sizes, timing values, and section boundaries
- [x] T012 [P] Create lib/logger.ts structured logger utility (no console.log in production per constitution Art VI S6.4)
- [x] T013 Create store/usePortfolioStore.ts Zustand global store implementing PortfolioState interface per contracts/store-contract.md
- [x] T014 [P] Create hooks/useReducedMotion.ts hook to detect prefers-reduced-motion and expose boolean flag
- [x] T015 [P] Create hooks/useWebGLSupport.ts hook using detect-gpu library for WebGL capability detection and GPU tier classification per research.md R3
- [x] T016 [P] Create lib/gpuBenchmark.ts brief GPU performance benchmark (50-frame rotating cube test, return avg fps)
- [x] T017 Create app/globals.css with Tailwind directives and CSS custom properties for the color palette tokens
- [x] T018 Create app/layout.tsx root layout with font providers, metadata from data/meta.ts, and Zustand provider wrapper
- [x] T019 Create components/ui/LoadingScreen.tsx branded loading screen component (SSR-safe, rendered immediately, Framer Motion fade-out transition)
- [x] T020 Create app/page.tsx entry point with next/dynamic import of Universe component (ssr: false), LoadingScreen as loading fallback, and WebGL detection routing to 3D or 2D mode
- [x] T021 [P] Create lib/cameraPath.ts defining CatmullRomCurve3 spline with 5 keyframe positions (hero, timeline, projects, skills, contact) and lookAt targets
- [x] T022 Create lib/shaders/core.frag.glsl sun core plasma shader with documented uniforms (uTime, uColor1, uColor2, uIntensity) using layered simplex noise
- [x] T023 [P] Create lib/shaders/planet.vert.glsl standard vertex shader for planet geometry
- [x] T024 [P] Create lib/shaders/planet.frag.glsl planet fragment shader with Fresnel rim glow (uniforms: uBaseColor, uRimColor, uRimPower, uHovered)
- [x] T025 [P] Create lib/shaders/particle.vert.glsl particle vertex shader with position lerp between random and target via uProgress uniform, per-particle aDelay for stagger
- [x] T026 [P] Create lib/materials.ts shared Three.js ShaderMaterials loading the GLSL shader files

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Cinematic First Impression (Priority: P1) MVP

**Goal**: Visitor lands on the site, sees a cinematic loading screen transition into a 3D space where the name assembles from particles, with stars and ambient lighting

**Independent Test**: Load the site URL, verify loading screen appears, 3D scene renders within 3 seconds, name assembles from particles, title and tagline are visible

### Implementation for User Story 1

- [x] T027 [US1] Create data/personal.ts with PersonalInfo data (fullName, title, tagline, contact links) per data-model.md
- [x] T028 [US1] Create data/meta.ts with SiteMeta data (title, description, OG image, canonical URL) per data-model.md
- [x] T029 [US1] Create components/canvas/Galaxy.tsx star background using drei Stars component with ambient particle field
- [x] T030 [US1] Create components/canvas/SunCore.tsx central glowing identity orb using custom core.frag.glsl ShaderMaterial with animated uniforms via useFrame
- [x] T031 [US1] Create workers/particleEngine.worker.ts Web Worker that samples ~3000-5000 positions from TextGeometry mesh using MeshSurfaceSampler and returns Float32Array of target positions
- [x] T032 [US1] Create components/canvas/HeroParticles.tsx particle name formation effect using BufferGeometry Points with custom particle.vert.glsl, GSAP tween on uProgress uniform per research.md R2
- [x] T033 [US1] Create components/canvas/ParticleField.tsx ambient floating particles with gentle drift animation via useFrame
- [x] T034 [US1] Create components/canvas/PostFX.tsx post-processing pipeline with EffectComposer: Bloom (intensity 1.5, threshold 0.6), DepthOfField, Vignette (darkness 0.3), ChromaticAberration (offset 0.002) per research.md R5
- [x] T035 [US1] Create hooks/useScrollCamera.ts hook binding GSAP ScrollTrigger to camera spline path from lib/cameraPath.ts, writing scrollProgress and activeScene to Zustand store per research.md R1
- [x] T036 [US1] Create components/canvas/CameraRig.tsx component inside Canvas that reads cameraTarget from store, applies position and lookAt via useFrame, integrates with useScrollCamera hook
- [x] T037 [US1] Create components/canvas/Universe.tsx root R3F Canvas component composing Galaxy, SunCore, HeroParticles, ParticleField, CameraRig, PostFX with three-point lighting setup (ambient blue, directional warm key, rim cyan)
- [x] T038 [US1] Create components/ui/HeroText.tsx 2D overlay with Framer Motion reveal animation for name, title, and tagline text positioned over the 3D hero scene
- [x] T039 [US1] Wire app/page.tsx scroll container (height: 500vh) with fixed Canvas and UI overlays, connect loading screen dismissal to store.setLoading(false)

**Checkpoint**: User Story 1 (MVP) fully functional — visitor sees loading screen, 3D hero with particle name formation, stars, and sun core

---

## Phase 4: User Story 2 + User Story 8 - Career Timeline + Key Achievements (Priority: P2)

**Goal**: Visitor scrolls to see 4 orbital rings representing career eras around the central core, with 6 key achievement metrics prominently displayed throughout the experience

**Independent Test**: Scroll past hero, verify 4 orbital rings visible with correct labels, verify all 6 achievement metrics are visually emphasized

### Implementation for User Stories 2 & 8

- [x] T040 [P] [US2] Create data/experience.ts with WorkExperience[] data for all 4 career eras (sheenvalue-freelance, tvtc, tamkeen, moj) per data-model.md
- [x] T041 [P] [US8] Create data/achievements.ts with Achievement[] data for all 6 achievements per data-model.md
- [x] T042 [US2] Create components/canvas/OrbitRing.tsx career era orbital ring component with instanced torus geometry, hover glow effect, label rendering via drei Text, orbit speed increasing with recency, MoJ ring as largest and brightest
- [x] T043 [US8] Create components/canvas/AchievementMarker.tsx floating 3D achievement metric display positioned along orbital rings with animated count-up effect and visual emphasis
- [x] T044 [P] [US8] Create components/ui/AchievementBadge.tsx 2D achievement metric badge component with Framer Motion entrance animation for overlay display
- [x] T045 [US2] Add OrbitRing instances (4 rings) and AchievementMarker instances (6 markers) to components/canvas/Universe.tsx scene composition
- [x] T046 [US2] Update lib/cameraPath.ts to ensure timeline section keyframe positions properly frame the orbital ring system

**Checkpoint**: Career timeline with 4 orbital rings and 6 achievement markers visible and interactive

---

## Phase 5: User Story 3 + User Story 7 - Project Deep Dive + Site Navigation (Priority: P3)

**Goal**: Visitor sees 6 clickable planet nodes on orbital rings, can click to open project detail modals with deep-linking support, and can use floating navigation to jump between sections

**Independent Test**: Click each of the 6 planets, verify detail modal opens with complete info; click each nav item, verify camera transitions to correct section; navigate directly to /projects/najiz, verify modal auto-opens

### Implementation for User Stories 3 & 7

- [x] T047 [P] [US3] Create data/projects.ts with Project[] data for all 6 projects (najiz, saip, mnar, tanafos, gdpt-licenses, npm-packages) per data-model.md
- [x] T048 [US3] Create components/canvas/PlanetNode.tsx project planet component using sphere geometry with planet.frag.glsl rim glow shader, hover state (uHovered uniform interpolation), cursor change via document.body.style.cursor, and click handler dispatching selectProject to store
- [x] T049 [US3] Create hooks/usePlanetClick.ts hook managing planet click → store.selectProject(slug) → router.push(/projects/slug) URL state push, and modal close → router.replace(/) per contracts/url-routes.md
- [x] T050 [US3] Create components/ui/ProjectModal.tsx project detail panel with Framer Motion slide-in animation, displaying project name, description, achievements, role, technologies, external link, close button, and click-outside-to-close behavior
- [x] T051 [US3] Create app/projects/[slug]/page.tsx deep-link route that validates slug against 6 valid values (404 for invalid), auto-navigates camera to project orbital position, and opens project modal per contracts/url-routes.md
- [x] T052 [US7] Create components/ui/NavOverlay.tsx floating navigation overlay with section labels (Hero, Timeline, Projects, Skills, Contact), active section highlight reading from store.activeScene, and click handler using GSAP ScrollToPlugin to animate scroll to timeline label positions per research.md R1
- [x] T053 [US3] Add 6 PlanetNode instances to components/canvas/Universe.tsx positioned along their respective orbital rings using Project.orbitId mapping

**Checkpoint**: All 6 planets clickable with modals, nav overlay functional, deep-linking works

---

## Phase 6: User Story 4 - Skills Discovery (Priority: P4)

**Goal**: Visitor navigates to the skills section and sees 7 skill groups floating as labeled clusters in a nebula-like 3D zone with relative prominence

**Independent Test**: Scroll to skills section, verify all 7 skill groups visible with individual skill labels, verify prominence differences are visible

### Implementation for User Story 4

- [x] T054 [P] [US4] Create data/skills.ts with SkillGroup[] data for all 7 groups per data-model.md
- [x] T055 [US4] Create components/canvas/SkillsNebula.tsx nebula zone component with floating skill group clusters using drei Float and Text components, particle cloud background, prominence-based sizing and brightness per SkillGroup.prominence values
- [x] T056 [US4] Add SkillsNebula to components/canvas/Universe.tsx scene composition at the skills section position along the camera spline

**Checkpoint**: Skills nebula fully visible with all 7 groups and individual skills

---

## Phase 7: User Story 5 - Contact & Connection (Priority: P5)

**Goal**: Visitor navigates to the contact section styled as a docking station with clear, accessible links to email, LinkedIn, and GitHub

**Independent Test**: Scroll to contact section, verify all contact links visible and clickable, verify links open correct external channels in new tab

### Implementation for User Story 5

- [x] T057 [US5] Create components/canvas/ContactScene.tsx 3D docking station scene elements at the contact section position (simple geometric structure with accent lighting)
- [x] T058 [US5] Create components/ui/ContactDock.tsx 2D contact links dock overlay with email, LinkedIn, GitHub links reading from data/personal.ts, all links opening in new tab with rel="noopener noreferrer"
- [x] T059 [US5] Add ContactScene to components/canvas/Universe.tsx and ContactDock to the UI overlay layer in app/page.tsx

**Checkpoint**: Contact section fully functional with all links working

---

## Phase 8: User Story 6 + User Story 9 - 2D Fallback + Ambient Audio (Priority: P6)

**Goal**: Devices without WebGL support receive a polished 2D portfolio; visitors can opt-in to ambient space audio via a UI toggle

**Independent Test (US6)**: Disable WebGL in browser, verify full 2D portfolio loads with all content sections (hero, timeline, projects, skills, contact)
**Independent Test (US9)**: Click unmute toggle, verify audio plays; click mute, verify it stops; navigate between sections, verify audio persists

### Implementation for User Stories 6 & 9

- [x] T060 [US6] Create components/ui/FallbackPortfolio.tsx complete 2D portfolio site with all content sections (hero with name/title, career timeline as vertical timeline, project cards grid, skills tag groups, contact links), using Tailwind CSS and Framer Motion, consuming all data files
- [x] T061 [US6] Update app/page.tsx to conditionally render FallbackPortfolio when store.is3DMode is false, controlled by useWebGLSupport hook result from Phase 2
- [x] T062 [P] [US9] Create hooks/useAudio.ts Web Audio API singleton manager: AudioContext creation on user gesture, load public/audio/ambient.mp3, play/pause/volume control, resume on interaction per research.md R7
- [x] T063 [US9] Create components/ui/AudioToggle.tsx mute/unmute toggle button reading store.isAudioEnabled, calling store.toggleAudio and useAudio hook, positioned in UI overlay (visible in both 3D and 2D modes)
- [x] T064 [US9] Add AudioToggle to the UI overlay layer in app/page.tsx

**Checkpoint**: 2D fallback serves all content; audio toggle works in both 3D and 2D modes

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Accessibility, performance optimization, SEO, responsive design, documentation

- [x] T065 Add keyboard navigation support to all interactive elements: NavOverlay links, PlanetNode planets (tabIndex, onKeyDown Enter/Space), ProjectModal close button, AudioToggle, ContactDock links
- [x] T066 Add aria-label attributes to all 3D interactive elements via R3F props, aria-live region for active scene announcements, focus-visible styles on all UI components
- [x] T067 [P] Add prefers-reduced-motion support in components/canvas/Universe.tsx: disable ParticleField drift, HeroParticles assembly animation (show final state immediately), PostFX chromatic aberration; disable Framer Motion animations in UI components via useReducedMotion hook
- [x] T068 [P] Configure Next.js metadata API in app/layout.tsx with structured data (JSON-LD Person schema), Open Graph tags, and canonical URL from data/meta.ts
- [x] T069 [P] Add responsive viewport handling: Canvas resize on window resize, UI overlays responsive Tailwind breakpoints (mobile nav collapse, modal sizing), touch event support for planet interaction on mobile
- [x] T070 Perform bundle size analysis with next/bundle-analyzer, ensure initial JS < 200KB gzipped, verify each scene section is code-split via dynamic imports in Universe.tsx
- [x] T071 [P] Add LOD (Level of Detail) to PlanetNode.tsx: swap to low-poly sphere when camera distance exceeds threshold using drei Detailed component
- [x] T072 Create README.md with project overview, local setup instructions (pnpm install, pnpm dev), environment variables, deployment to Vercel, and architecture overview

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User stories can proceed sequentially in priority order (P1 -> P2 -> P3 -> P4 -> P5 -> P6)
  - Some stories have natural dependencies (e.g., US3 builds on US2's orbital rings)
- **Polish (Phase 9)**: Depends on all user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **US2 + US8 (P2)**: Depends on US1 (needs Universe.tsx, CameraRig, scroll system)
- **US3 + US7 (P3)**: Depends on US2 (needs OrbitRing positions for planet placement, nav needs scroll system)
- **US4 (P4)**: Depends on US1 (needs Universe.tsx, scroll system) - independent of US2/US3
- **US5 (P5)**: Depends on US1 (needs Universe.tsx, scroll system) - independent of other stories
- **US6 (P6)**: Independent of all 3D stories (2D-only), but benefits from all data files being populated
- **US9 (P6)**: Independent of all stories, only needs store and UI overlay layer

### Within Each User Story

- Data files before components that consume them
- Canvas components before UI components that read their state
- Hooks before components that use them
- Core component before integration into Universe.tsx

### Parallel Opportunities

- Phase 1: T003, T004, T007, T009 can all run in parallel
- Phase 2: T011, T012, T014, T015, T016, T021, T023, T024, T025, T026 can run in parallel
- Phase 4: T040, T041 can run in parallel; T044 parallel with T043
- Phase 5: T047 parallel with other tasks
- Phase 6: T054 parallel with other tasks
- Phase 8: T062 parallel with T060
- Phase 9: T067, T068, T069, T071 can all run in parallel

---

## Parallel Example: Phase 2 (Foundational)

```bash
# Launch all parallel foundational tasks together:
Task: "Create lib/constants.ts with named constants"
Task: "Create lib/logger.ts structured logger"
Task: "Create hooks/useReducedMotion.ts"
Task: "Create hooks/useWebGLSupport.ts"
Task: "Create lib/gpuBenchmark.ts"
Task: "Create lib/cameraPath.ts"
Task: "Create lib/shaders/planet.vert.glsl"
Task: "Create lib/shaders/planet.frag.glsl"
Task: "Create lib/shaders/particle.vert.glsl"
Task: "Create lib/materials.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1 - Cinematic First Impression
4. **STOP and VALIDATE**: Loading screen -> 3D hero -> particle name -> stars
5. Deploy preview to Vercel

### Incremental Delivery

1. Complete Setup + Foundational -> Foundation ready
2. Add US1 (Hero) -> Test independently -> Deploy (MVP!)
3. Add US2 + US8 (Timeline + Achievements) -> Test -> Deploy
4. Add US3 + US7 (Projects + Nav) -> Test -> Deploy
5. Add US4 (Skills) -> Test -> Deploy
6. Add US5 (Contact) -> Test -> Deploy
7. Add US6 + US9 (2D Fallback + Audio) -> Test -> Deploy
8. Polish phase -> Final deploy

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group using Conventional Commits
- Stop at any checkpoint to validate story independently
- Canvas components MUST NOT import from components/ui/ and vice versa
- All 3D interactivity communicates via Zustand store only
