# Tasks: Neon District V3 — Scroll-Driven Cyberpunk Portfolio

**Input**: V3 spec (scroll-driven UX pivot from Notion)
**Reuse**: Data layer, stores, effects, gamification, contact API, design system — all from V2 build

**Key Change**: WASD RPG → GSAP ScrollTrigger scroll-driven journey. Remove physics/rapier, WASD input, E-key interaction, InfoPanel, QuickView, VirtualJoystick. Add scroll sections, GSAP animations, parallax camera, scroll-synced character path.

---

## Phase 1: Remove V2 Interactive Components

**Purpose**: Clean out RPG-specific code that's replaced by scroll-driven UX

- [x] R001 Remove components/canvas/CharacterController.tsx (WASD + rapier physics)
- [x] R002 Remove hooks/useCharacterMovement.ts (WASD input handler)
- [x] R003 Remove hooks/useInteraction.ts (E-key proximity interaction)
- [x] R004 Remove hooks/useDistrictDetection.ts (AABB zone detection)
- [x] R005 Remove components/ui/InfoPanel.tsx (slide-in content panels)
- [x] R006 Remove components/ui/QuickView.tsx (traditional portfolio overlay)
- [x] R007 Remove components/ui/InteractionPrompt.tsx (press E prompt)
- [x] R008 Remove components/ui/VirtualJoystick.tsx (mobile joystick)
- [x] R009 Remove lib/characterRef.ts (shared rigid body ref)
- [x] R010 Update NeonDistrictScene.tsx — remove Physics provider, CharacterController import
- [x] R011 Update HUD.tsx — remove Quick View button, interaction prompt, add scroll progress indicator
- [x] R012 Update NeonDistrictShell.tsx — remove InfoPanel, QuickView, VirtualJoystick imports

**Checkpoint**: Build passes with interactive components removed. 3D scene renders without physics.

---

## Phase 2: Scroll Infrastructure

**Purpose**: Set up GSAP ScrollTrigger, scrollable page structure, and camera system

- [x] S001 Update app/globals.css — change body overflow from hidden to auto, add scroll-section utilities
- [x] S002 Create components/ui/ScrollSections.tsx — main scroll container with 5 pinned sections (Hero 0-100vh, Projects 100-250vh, Experience 250-400vh, Skills 400-550vh, Contact 550-650vh)
- [x] S003 Create hooks/useScrollProgress.ts — GSAP ScrollTrigger hook tracking global scroll progress (0-1) and active section index, writes to useUIStore
- [x] S004 Update store/useUIStore.ts — add scrollProgress (number 0-1), activeSection (number 0-4), setScrollProgress, setActiveSection
- [x] S005 Create components/canvas/ScrollCamera.tsx — camera that moves along a predefined path synced to scrollProgress, replacing IsometricCamera
- [x] S006 Create components/canvas/ScrollCharacter.tsx — character mesh that walks along a spline path synced to scrollProgress, replacing CharacterController
- [x] S007 Update NeonDistrictScene.tsx — replace IsometricCamera with ScrollCamera, remove Physics, add ScrollCharacter
- [x] S008 Update NeonDistrictShell.tsx — render ScrollSections as sibling to canvas, wire scroll hooks

**Checkpoint**: Scrolling moves the camera through the city and character walks along path. Sections pin correctly.

---

## Phase 3: Content Sections with GSAP Animations

**Purpose**: Build the 5 scroll-driven content sections with cinematic GSAP animations

- [x] S009 Create components/ui/sections/HeroSection.tsx — name in glitch text effect, title/tagline animate with gsap.from({y:30, opacity:0}), neon city parallax layers
- [x] S010 Create components/ui/sections/ProjectsSection.tsx — 6 project cards staggering in from left/right with gsap.from({x: direction, opacity:0, rotateY:8}), SVG neon border draw animation, tech tag cascade
- [x] S011 Create components/ui/sections/ExperienceSection.tsx — timeline pillars growing upward on scroll, role cards sliding in with scale animation, glowing timeline connector line draws between entries, current role pulses magenta
- [x] S012 Create components/ui/sections/SkillsSection.tsx — skill nodes floating in as constellation with elastic.out ease, animated SVG connecting lines between related nodes, categories stagger in
- [x] S013 Create components/ui/sections/ContactSection.tsx — contact links with typewriter effect, antenna pulse animation, inline ContactForm, CV download link
- [x] S014 Create lib/animations.ts — shared GSAP animation presets (textReveal, cardEntrance, neonBorderDraw, nodeFloat, typewriter, numberCounter)
- [x] S015 Wire section transitions — background color shifts (void→purple→blue→void), fog density changes, rain intensity variation per section

**Checkpoint**: All 5 sections animate cinematically on scroll. Content fully visible without clicks.

---

## Phase 4: 3D World Scroll Integration

**Purpose**: Sync 3D world with scroll position for parallax and atmosphere

- [x] S016 Update district components — make buildings/structures shift positions based on scrollProgress for parallax effect
- [x] S017 Create neon sign text system — signs change text per active section ("NEON DISTRICT" → "PROJECTS" → "ARCHIVE" → "MAINFRAME" → "SIGNAL")
- [x] S018 Wire atmospheric changes — rain intensity, fog density, ambient color shift driven by scrollProgress
- [x] S019 Update gamification — award XP on section enter (scroll-based) instead of district walk-in

**Checkpoint**: 3D world responds to scroll. Atmosphere shifts per section. XP awards on scroll progress.

---

## Phase 5: Polish & Integration

- [x] S020 Update HUD — scroll progress indicator (thin neon line at top), section dots navigation
- [x] S021 Wire achievement system to scroll events — "First Steps" on first scroll, "The Builder" on projects section complete, etc.
- [x] S022 Ensure mobile touch scroll works smoothly with pinned sections
- [x] S023 Verify prefers-reduced-motion disables animations, shows content immediately
- [x] S024 Final build + lint pass

**Checkpoint**: Complete scroll-driven portfolio. All content visible on scroll. Gamification works. Build passes.

---

## Preserved from V2 (no changes needed)

These components carry over unchanged:

- Data layer: personal.ts, projects.ts, experience.ts, skills.ts, achievements.ts, districts.ts, gamification.ts, meta.ts
- Stores: useGameStore.ts, useSettingsStore.ts (useUIStore updated)
- Effects: PostFX, RainSystem, DataParticles, NeonSignFlicker, Buildings, CityLighting, CityGround
- UI: LoadingScreen, AchievementToast, AchievementBadges, LevelUpCelebration, XPBar, SoundToggle, Minimap
- API: app/api/contact/route.ts, ContactForm
- Hooks: useKonamiCode, useTimeOfDay, useSoundManager, usePerformanceTier, useWebGLSupport, useLocalProgress, useReducedMotion
- Config: tailwind.config.ts, globals.css, layout.tsx, constants.ts, logger.ts
- Shaders: grid.frag.glsl, grid.vert.glsl, neonGlow.frag.glsl
