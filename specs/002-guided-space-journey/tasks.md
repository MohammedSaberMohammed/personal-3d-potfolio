# Tasks: Guided Space Journey Portfolio

**Input**: Design documents from `/specs/002-guided-space-journey/`
**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, quickstart.md

**Tests**: No test tasks generated (not explicitly requested). E2E test updates included in Polish phase.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Update data layer, constants, and store to support new architecture

- [x] T001 [P] Update color palette, timing constants, and section config in lib/constants.ts — change ACCENT_CYAN to #00b4d8, add ACCENT_WARM #f4a261, update BG_DEEP to #050a15, BG_SURFACE to #0a1220, TEXT_MUTED to #64748b, add TRANSITION_DURATION_MS: 1200, SECTION_SNAP_THRESHOLD: 80, SWIPE_THRESHOLD: 50
- [x] T002 [P] Add ContactInfo type to data/types.ts — email: string, location: string, socialLinks: SocialLink[], resumeUrl?: string
- [x] T003 [P] Create data/contact.ts with placeholder contact info defaults (email, location, GitHub, LinkedIn social links, optional resumeUrl)
- [x] T004 Rewrite store/usePortfolioStore.ts — remove scrollProgress, frameloop, isAudioEnabled, toggleAudio, updateScrollState, setFrameloop; add activeSection (number 0-4), activePlanetIndex (number 0-5), isTransitioning (boolean), transitionPhase ('idle'|'accelerating'|'decelerating'), postFXEnabled (boolean), selectedEra (string|null), rename isModalOpen→isPanelOpen; add actions: flyToSection(index), flyToPlanet(index), nextSection(), prevSection(), setTransitionPhase(phase), setPostFXEnabled(enabled), selectEra(id)/clearEra()

---

## Phase 2: Foundational (Navigation Core)

**Purpose**: Core navigation infrastructure that MUST be complete before any user story content work

**CRITICAL**: No user story work can begin until this phase is complete

- [x] T005 Rewrite lib/cameraPath.ts — define 5 section camera positions + lookAt targets as arrays (not CatmullRomCurve3), export getSectionCamera(index) function returning {position, lookAt} for a given section index. Do NOT add planet cameras here — those are added in T021 (Phase 5/US3)
- [x] T006 Create hooks/useSectionSnap.ts — intercept wheel events (accumulate delta, threshold ±80px), intercept keydown (ArrowDown/PageDown→nextSection, ArrowUp/PageUp→prevSection), debounce during transitions (ignore input while isTransitioning is true). Section-level navigation only in this phase — call store.nextSection()/prevSection(). Leave a pluggable routing point for project sub-navigation (added in T024/Phase 5)
- [x] T007 Create hooks/useSwipeNavigation.ts — register touchstart/touchend listeners, calculate deltaY, threshold >50px triggers nextSection/prevSection, section-level navigation only (project sub-navigation added in T024), passive event listeners, cleanup on unmount
- [x] T008 Rewrite components/canvas/CameraRig.tsx — read activeSection and activePlanetIndex from store, use GSAP gsap.to() to animate camera.position and lookAt target from getSectionCamera/getPlanetCamera, 1.2s duration with power3.inOut easing, dispatch setTransitionPhase('accelerating') on start, 'decelerating' at 60% progress, 'idle' on complete, set isTransitioning true/false around animation, remove old spline sampling and ScrollTrigger dependency
- [x] T009 Update components/ui/PortfolioShell.tsx — remove 500vh main element (page is single 100vh viewport), remove AudioToggle import and render, remove ScrollProgress import and render, integrate useSectionSnap and useSwipeNavigation hooks, keep CanvasErrorBoundary, HeroText, NavOverlay, CursorGlow, vignette overlay, remove ContactDock import
- [x] T010 Delete deprecated files: components/canvas/Galaxy.tsx, components/canvas/SkillsNebula.tsx, components/canvas/ContactScene.tsx, components/ui/AudioToggle.tsx, components/ui/ProjectModal.tsx, components/ui/ContactDock.tsx, components/ui/ScrollProgress.tsx, hooks/useScrollCamera.ts
- [x] T011 Update components/canvas/Universe.tsx — remove imports for Galaxy, SkillsNebula, ContactScene, PostFX (old), ParticleField; remove <Galaxy/> render; keep SunCore, HeroParticles, OrbitRing, PlanetNode, AchievementMarker; add placeholder comments for SpaceEnvironment, SkillConstellation, ContactBeacon, PostFX (to be added in later phases)

**Checkpoint**: Foundation ready — site renders with hero section, camera flies between 5 empty sections via scroll/click/swipe/keyboard

---

## Phase 3: User Story 1 — Cinematic First Impression (Priority: P1) MVP

**Goal**: Visitor sees a captivating hero with instant name display, atmospheric backdrop, and clear identity

**Independent Test**: Load the site → see glowing sun core, "Mohammed Saber" appearing all at once, role/tagline, scroll prompt — within a dark atmospheric environment

### Implementation for User Story 1

- [x] T012 [US1] Modify components/canvas/HeroParticles.tsx — change animation from scatter-to-text (uProgress tween) to instant formation with scale-in: particles start at text target positions at scale 0, GSAP tweens uScale uniform 0→1 over 0.8s with power2.out easing, remove scatter position buffer attribute, keep worker-based text target generation, update skipAnimation to set uScale=1 immediately
- [x] T013 [US1] Update lib/shaders/particle.vert.glsl — remove position interpolation between aRandomPosition and aTargetPosition via uProgress, instead use aTargetPosition directly, multiply gl_PointSize by uScale uniform, add corresponding uniform declaration
- [x] T014 [P] [US1] Update lib/shaders/particle.frag.glsl — multiply gl_FragColor.a by uScale uniform for opacity fade-in, add corresponding uniform declaration
- [x] T015 [P] [US1] Create components/ui/SectionHUD.tsx — fixed-position bottom-center section name indicator, reads activeScene from store, displays section label (Origin, Timeline, Projects, Skills, Contact) with Framer Motion fade transition on change, monospace font (JetBrains Mono), subtle opacity, aria-hidden

**Checkpoint**: Hero section complete — name appears instantly with scale-in, SectionHUD shows "Origin"

---

## Phase 4: User Story 2 — Section-Based Guided Navigation (Priority: P1)

**Goal**: Visitor can navigate all 5 sections via scroll, click, swipe, and keyboard — camera flies cinematically between them

**Independent Test**: Scroll through all 5 sections, click each nav dot, swipe on mobile, use arrow keys — verify camera arrives at correct viewpoint each time within 1.5s

### Implementation for User Story 2

- [x] T016 [US2] Update components/ui/NavOverlay.tsx — replace GSAP scrollTo with store.flyToSection(index), remove ScrollToPlugin registration, read activeSection from store to highlight active dot, update NavDot onClick to call flyToSection(sectionIndex)
- [x] T017 [US2] Integrate useSectionSnap and useSwipeNavigation into PortfolioShell.tsx — call both hooks in the component body, verify wheel/keyboard/swipe all trigger section changes
- [x] T018 [US2] Update components/canvas/OrbitRing.tsx — add distance-based font scaling in useFrame (calculate camera distance to ring, scale Text fontSize proportionally: larger when closer, smaller when far, minimum floor fontSize 0.3 per FR-013), add opacity fade (visible within 25 units, fully transparent beyond 40 units)
- [x] T019 [US2] Add PortfolioShell.tsx SectionHUD render — import and render SectionHUD inside the fixed viewport wrapper
- [x] T020 [US2] Update components/canvas/OrbitRing.tsx — add click handler on ring mesh: onClick calls store.selectEra(experience.id), show era detail tooltip using drei Html component (organization, role, period, achievements), highlight clicked ring via GSAP animation of emissive intensity, click outside or click again calls store.clearEra() to dismiss

**Checkpoint**: Full section navigation working — scroll/click/swipe/keyboard all fly camera between 5 sections, nav dots highlight correctly, timeline labels scale on approach, clicking an orbit ring shows era details

---

## Phase 5: User Story 3 — Project Planet Stops (Priority: P2)

**Goal**: Each project gets a dedicated camera stop with a readable detail panel — visitor cycles through planets within the Projects section

**Independent Test**: Navigate to Projects section → camera flies to first planet → detail panel slides in with all project info → cycle through all 6 projects via scroll/arrows

### Implementation for User Story 3

- [x] T021 [US3] Update lib/cameraPath.ts — add getPlanetCamera(index) function that computes camera position for each project planet (orbit distance from planet position, same height, facing planet center), precompute all 6 positions at module load
- [x] T022 [US3] Create components/ui/ProjectPanel.tsx — slide-in panel from right side, reads activePlanetIndex from store, displays projects[activePlanetIndex] data: project name (24px+ heading), role + company, description paragraph (14px+ body), technology tags (pill badges), achievements (bullet list with visual emphasis per Art V §5.4), optional "View Project" link, semi-transparent dark glass background (backdrop-filter: blur(12px)), cyan accent border-left, Framer Motion AnimatePresence for slide-in/out, left/right arrow buttons to call store.flyToPlanet(index ± 1), planet dot indicators showing current position (6 dots)
- [x] T023 [US3] Update components/canvas/PlanetNode.tsx — add distance-based label scaling: useFrame checks camera distance, scales Text fontSize proportionally (larger when close, minimum floor fontSize 0.35 per FR-013), add opacity threshold (fade in within 15 units), update hover label to always show project name when camera is close enough (not just on hover)
- [x] T024 [US3] Update hooks/useSectionSnap.ts and useSwipeNavigation.ts — add project sub-navigation routing: when activeScene==='projects', intercept wheel/keyboard/swipe events and call flyToPlanet(activePlanetIndex ± 1) instead of section-level navigation, boundary handling: past last planet (index 5)→flyToSection(3), before first planet (index 0)→flyToSection(1). This extends the pluggable routing point left by T006/T007
- [x] T025 [US3] Update PortfolioShell.tsx — import and render ProjectPanel inside the fixed viewport wrapper, conditionally show when activeScene==='projects'
- [x] T026 [US3] Update CameraRig.tsx — handle activePlanetIndex changes: when in projects section (activeSection===2), animate camera to getPlanetCamera(activePlanetIndex), same transition timing and FX as section transitions

**Checkpoint**: Projects section complete — camera flies to each planet, detail panel shows all project info, sub-navigation works via scroll/arrows

---

## Phase 6: User Story 4 — Skills Constellation Map (Priority: P2)

**Goal**: Skills displayed as a constellation star map with connected stars, group labels, and hover-to-reveal skill names

**Independent Test**: Navigate to Skills section → see 7 distinct constellations with connected stars → hover a star to see skill name + level → verify brightness/size correlates to proficiency/experience

### Implementation for User Story 4

- [x] T027 [US4] Create components/canvas/SkillConstellation.tsx — read skillGroups from data/skills.ts, for each group: compute star positions using Fibonacci sphere distribution within a group region (offset from constellation center), render InstancedMesh with SphereGeometry(0.1, 8, 8) and MeshStandardMaterial with emissive color matching group color, set instance scale based on yearsOfExperience (0.08 + years \* 0.02), set emissive intensity based on level (master:1.0, expert:0.7, proficient:0.4, learning:0.15), render connection lines between stars using BufferGeometry + LineBasicMaterial with AdditiveBlending, render group label using drei Text (positioned above constellation center, minimum floor fontSize 0.4 per FR-013), add distance-based opacity for labels (fade in within 15 units, fully visible within 8 units), position constellation group regions spread across the skills camera zone
- [x] T028 [US4] Add skill hover interaction to SkillConstellation.tsx — use R3F onPointerOver/onPointerOut on InstancedMesh instances, on hover: show drei Html tooltip with skill name + proficiency level near the hovered star, highlight hovered star (increase emissive intensity temporarily via GSAP)
- [x] T029 [US4] Update Universe.tsx — import SkillConstellation, render inside Suspense fallback (lazy load), pass skillGroups data, position in the skills camera zone

**Checkpoint**: Skills constellation complete — 7 distinct constellations with connected stars, labels appear on approach, hover reveals individual skill info

---

## Phase 7: User Story 5 — Contact Section (Priority: P2)

**Goal**: Contact section displays a beacon structure with visible, clickable contact information

**Independent Test**: Navigate to Contact section → see beacon geometry → see overlay with email, LinkedIn, GitHub links → click each link to verify it works (mailto, new tab)

### Implementation for User Story 5

- [x] T030 [P] [US5] Create components/canvas/ContactBeacon.tsx — glowing beacon/antenna structure: tall central cylinder (radius 0.5, height 8) with emissive cyan material, 3 concentric torus rings at heights 2/4/6 with cyan emissive (intensity 0.6), hexagonal base platform (CylinderGeometry radius 6, radialSegments 6, height 0.3), 3 corner point lights at 120-degree intervals (cyan, intensity 2, distance 20), slow rotation on y-axis (0.001 \* delta), position at [0, -8, 0] per camera path
- [x] T031 [P] [US5] Create components/ui/ContactOverlay.tsx — reads contactInfo from data/contact.ts, renders fixed overlay visible when activeScene==='contact': email as mailto link, social links with platform icons (inline SVG or unicode), location text, optional "Download CV" button if resumeUrl exists, styled with semi-transparent dark glass background, centered layout, adequate touch target size (min 44x44px), Framer Motion fade-in when section activates
- [x] T032 [US5] Update Universe.tsx — import ContactBeacon (lazy), render inside Suspense, remove old ContactScene reference
- [x] T033 [US5] Update PortfolioShell.tsx — import and render ContactOverlay inside the fixed viewport wrapper

**Checkpoint**: Contact section complete — beacon renders, all contact links visible and functional

---

## Phase 8: User Story 6 — Realistic Galaxy Environment (Priority: P3)

**Goal**: Convincing multi-layered space backdrop with spiral galaxy, nebula clouds, and dust particles

**Independent Test**: Load the site → see spiral galaxy structure behind the sun, colored nebula clouds at various depths, dust particles drifting gently → navigate between sections and observe parallax depth

### Implementation for User Story 6

- [x] T034 [P] [US6] Create lib/shaders/galaxy.vert.glsl — standard pass-through vertex shader with UV output for the galaxy plane mesh
- [x] T035 [P] [US6] Create lib/shaders/galaxy.frag.glsl — convert UV to polar coordinates (r, theta), apply logarithmic spiral formula (theta_offset = log(r) _ arm_tightness), generate 2-4 spiral arms via sin(theta _ numArms + theta_offset), layer simplex3D noise for dust lane variation (use glsl-noise or inline simplex implementation), color gradient: warm white/amber core → soft cyan/violet arms → transparent void, animate via uTime uniform for slow rotation and dust shimmer, output with alpha channel for transparency
- [x] T036 [P] [US6] Create lib/shaders/nebula.frag.glsl — layered 2D simplex noise with time-based drift for organic cloud shape, color: warm purple/violet center → cool blue edges → transparent, max opacity 0.15-0.25, animate uTime for slow drift, output with alpha for transparency
- [x] T037 [US6] Create components/canvas/SpaceEnvironment.tsx — compose 4 layers: (1) large background sphere (radius 300) with drei Stars (3000 count, subtle) for ambient starfield, (2) large plane (400x400) at z=-150 with custom ShaderMaterial using galaxy shaders, AdditiveBlending, depthWrite false, transparent, animate uTime in useFrame, (3) 3-5 Billboard planes from drei with nebula ShaderMaterial at various z-depths (-80 to -120) for parallax, (4) 200 ambient dust particles using drei Points with slow Brownian motion drift in useFrame
- [x] T038 [US6] Update Universe.tsx — import SpaceEnvironment, render as first child (behind all scene elements), remove old Galaxy reference and Stars imports

**Checkpoint**: Galaxy environment complete — spiral galaxy visible, nebula clouds provide depth and color, dust particles drift gently

---

## Phase 9: User Story 7 — Post-Processing & Polish (Priority: P3)

**Goal**: Subtle cinematic effects (bloom, chromatic aberration, vignette) with transition FX and auto-degradation

**Independent Test**: View sun core → see subtle bloom glow → trigger section transition → see chromatic aberration ramp and settle → verify PostFX auto-disables on low FPS

### Implementation for User Story 7

- [x] T039 [US7] Create components/canvas/PostFX.tsx — EffectComposer with multisampling={0}, Bloom (intensity 0.3, luminanceThreshold 0.9, luminanceSmoothing 0.1, NO mipmapBlur), ChromaticAberration (offset [0.0008, 0.0008], store ref for GSAP animation), Vignette (darkness 0.35, offset 0.5), read postFXEnabled from store, conditionally render entire EffectComposer, read transitionPhase from store and animate ChromaticAberration offset (accelerating: gsap.to offset [0.005, 0.005] over 0.4s, decelerating: gsap.to offset [0.0008, 0.0008] over 0.6s)
- [x] T040 [US7] Update Universe.tsx — import PostFX, render after all scene elements but before closing Canvas tag, wrap in postFXEnabled conditional
- [x] T041 [US7] Add PerformanceMonitor to Universe.tsx — import PerformanceMonitor from drei, configure onDecline callback to call store.setPostFXEnabled(false) when FPS < 30 for 3 consecutive checks, optionally onIncline to re-enable when FPS recovers above 45

**Checkpoint**: Post-processing complete — subtle bloom on bright elements, transition FX ramp chromatic aberration, auto-degrades on low FPS

---

## Phase 10: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories and final validation

- [x] T042 Update e2e/portfolio.spec.ts — rewrite tests for new navigation model: replace scroll-based navigation with section-snap (test keyboard arrow navigation, test click-to-fly via nav dots), update selectors for new components (ProjectPanel instead of ProjectModal, ContactOverlay instead of ContactDock), remove audio toggle tests, add project sub-navigation test, update waitForAppReady if needed
- [x] T043 [P] Mobile optimization — in SpaceEnvironment.tsx: reduce dust particle count on touch devices (detect via matchMedia pointer:coarse), reduce galaxy shader complexity flag, reduce nebula billboard count to 2 on mobile
- [x] T044 [P] Verify deep-link routing — test app/projects/[slug]/page.tsx with new navigation model: loading → flyToSection(2) → flyToPlanet(matching index), update PortfolioShell initialProjectSlug handling
- [x] T045 [P] Verify 2D fallback — load site on WebGL-unsupported device/browser, verify FallbackPortfolio renders all content (projects, skills, contact info)
- [x] T046 Final color and timing tuning — review all components for consistent use of new palette (#00b4d8, #f4a261, #050a15), verify transition timing feels smooth (1.2s), adjust if needed, verify reduced-motion preferences are respected across all new components
- [x] T047 Run quickstart.md validation — manually verify all 5 integration scenarios from specs/002-guided-space-journey/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup (T001-T004) — BLOCKS all user stories
- **US1 (Phase 3)**: Depends on Foundational (Phase 2) — MVP milestone
- **US2 (Phase 4)**: Depends on Foundational (Phase 2) — co-P1 with US1
- **US3 (Phase 5)**: Depends on Phase 2 + functional CameraRig — can start after Phase 2
- **US4 (Phase 6)**: Depends on Phase 2 only — independent of US3/US5
- **US5 (Phase 7)**: Depends on Phase 2 only — independent of US3/US4
- **US6 (Phase 8)**: Depends on Phase 2 only — independent of all P2 stories
- **US7 (Phase 9)**: Depends on Phase 2 + ideally after US6 (PostFX enhances galaxy visuals)
- **Polish (Phase 10)**: Depends on all desired user stories being complete

### User Story Dependencies

- **US1 (P1)**: Can start after Phase 2 — no dependencies on other stories
- **US2 (P1)**: Can start after Phase 2 — co-P1 with US1, integrates NavOverlay + SectionHUD
- **US3 (P2)**: Can start after Phase 2 — needs CameraRig planet support (T021, T026)
- **US4 (P2)**: Can start after Phase 2 — fully independent of US3/US5
- **US5 (P2)**: Can start after Phase 2 — fully independent of US3/US4
- **US6 (P3)**: Can start after Phase 2 — fully independent of P2 stories
- **US7 (P3)**: Can start after Phase 2 — benefits from US6 (galaxy visuals enhance PostFX bloom)

### Within Each User Story

- Models/data before services
- 3D canvas components before UI overlays
- Core implementation before integration into Universe.tsx/PortfolioShell.tsx
- Shader files before components that use them

### Parallel Opportunities

- **Phase 1**: T001, T002, T003 can all run in parallel (different files)
- **Phase 3**: T013 and T014 can run in parallel (different shader files)
- **Phase 5**: T021 can run parallel with T022 (different layers: camera vs UI)
- **Phase 7**: T030 and T031 can run in parallel (canvas vs UI layer)
- **Phase 8**: T034, T035, T036 can all run in parallel (different shader files)
- **Phase 10**: T043, T044, T045 can all run in parallel

---

## Parallel Example: Phase 8 (Galaxy)

```bash
# Launch all shader files together:
Task: T034 "Create galaxy vertex shader in lib/shaders/galaxy.vert.glsl"
Task: T035 "Create galaxy fragment shader in lib/shaders/galaxy.frag.glsl"
Task: T036 "Create nebula fragment shader in lib/shaders/nebula.frag.glsl"

# Then sequentially:
Task: T037 "Create SpaceEnvironment.tsx using the shaders"
Task: T038 "Integrate SpaceEnvironment into Universe.tsx"
```

## Parallel Example: P2 User Stories

```bash
# After Phase 2 completes, these can run in parallel by different agents:
Agent A: US3 (T021-T026) — Project Planet Stops
Agent B: US4 (T027-T029) — Skills Constellation
Agent C: US5 (T030-T033) — Contact Section
```

---

## Implementation Strategy

### MVP First (US1 + US2)

1. Complete Phase 1: Setup (T001-T004)
2. Complete Phase 2: Foundational (T005-T011)
3. Complete Phase 3: US1 — Cinematic First Impression (T012-T015)
4. Complete Phase 4: US2 — Section Navigation (T016-T020)
5. **STOP and VALIDATE**: Navigate all 5 sections, verify hero renders correctly
6. Deploy/demo if ready — site is navigable with hero content

### Incremental Delivery

1. Setup + Foundational → Foundation ready
2. US1 + US2 → Test independently → Deploy (MVP!)
3. US3 → Test project stops → Deploy (projects browsable)
4. US4 + US5 → Test skills + contact → Deploy (all content accessible)
5. US6 + US7 → Test visuals → Deploy (full polish)
6. Polish → Final validation → Production deploy

### Recommended Execution Order (Single Developer)

Phase 1 → Phase 2 → Phase 3 → Phase 4 → Phase 5 → Phase 6 → Phase 7 → Phase 8 → Phase 9 → Phase 10

Total: 47 tasks across 10 phases

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story is independently completable and testable after Phase 2
- Commit after each task or logical group of tasks
- Stop at any checkpoint to validate story independently
- Universe.tsx and PortfolioShell.tsx are touched by multiple phases — tasks are ordered to avoid conflicts
- The 500vh scroll structure is completely removed — page becomes a single 100vh viewport
- All deleted files should be removed in T010 before new components are created to avoid import confusion
