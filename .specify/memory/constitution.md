<!--
  ============================================================
  SYNC IMPACT REPORT
  ============================================================
  Version change: 1.0.0 -> 1.1.0 (added Phase Validation Gates)

  Modified principles: N/A (initial creation)

  Added sections:
    - Article I: Project Identity & Mission
    - Article II: Technology Stack (Non-Negotiable)
    - Article III: Architecture Principles
    - Article IV: Visual & Creative Principles
    - Article V: Content & Narrative Principles
    - Article VI: Accessibility & Quality Standards
    - Article VII: Documentation Standards
    - Article VIII: Security & Privacy
    - Article IX: Amendment Process
    - Appendix A: Glossary
    - Appendix B: File Structure Reference

  Removed sections: N/A (initial creation)

  Templates requiring updates:
    - .specify/templates/plan-template.md ............ OK (no changes needed;
      Constitution Check section dynamically references this file)
    - .specify/templates/spec-template.md ............ OK (no changes needed;
      spec focuses on product perspective per Article VII S7.3)
    - .specify/templates/tasks-template.md ........... OK (no changes needed;
      task phases align with constitution architecture)
    - .specify/templates/constitution-template.md .... OK (base template retained
      for reference; this file is the active constitution)

  Follow-up TODOs: None. All placeholders resolved.
  ============================================================
-->

# Mohammed Saber's 3D Portfolio Website Constitution

> **Version**: 1.1.0 | **Ratified**: 2025-01-01 | **Last Amended**: 2026-04-01
> **Author**: Mohammed Saber Mohammed -- Senior Frontend Engineer & Tech Lead

---

## Core Principles

### I. Project Identity & Mission

**1.1 Project Overview**

This project is the personal portfolio website of **Mohammed Saber Mohammed**,
a Senior Frontend Engineer and Tech Lead with 8+ years of experience. The site
serves as a living showcase of technical excellence, creative leadership, and
engineering maturity -- targeting recruiters, hiring managers, and fellow
engineers in the MENA tech ecosystem (primarily Saudi Arabia and the broader
Gulf region).

**1.2 Core Mission**

Build a **cinematic, 3D-first portfolio experience** using WebGL, Three.js, and
React Three Fiber that demonstrates the owner's frontend mastery through the
medium itself. The portfolio is not just a display of work -- it IS the work.
Visitors MUST leave with no doubt about Mohammed's capability at the elite level.

**1.3 Target Audience**

- **Primary**: Senior engineering recruiters and hiring managers at tech companies
  and government digital transformation initiatives in KSA and MENA.
- **Secondary**: CTO-level decision makers evaluating Tech Lead candidates.
- **Tertiary**: Peers and the frontend engineering community.

**1.4 Success Criteria**

- The 3D scene MUST load under 3 seconds on a modern desktop with a mid-tier GPU.
- The site MUST be fully interactive and navigable on all modern browsers (Chrome,
  Safari, Firefox, Edge -- latest 2 versions).
- Mobile devices MUST receive a graceful, performant fallback -- never a broken
  experience.
- Every section of Mohammed's career, projects, and skills MUST be represented
  with clarity and depth.
- The site MUST score 90+ on Lighthouse Performance, Accessibility, and Best
  Practices.

---

### II. Technology Stack (Non-Negotiable)

**2.1 Core Framework**

- **Next.js 14 (App Router)** -- primary framework. Use Server Components for
  static data, Client Components for all interactive and 3D canvas elements.
- **TypeScript (strict mode)** -- all files MUST be typed. No `any` unless
  absolutely unavoidable and explicitly commented with justification.
- **React 18** -- leverage concurrent features where appropriate (Suspense for
  lazy-loaded 3D).

**2.2 3D Rendering Stack**

- **Three.js** -- base 3D engine. Never manipulate the DOM directly for 3D --
  always via Three.js scene graph.
- **@react-three/fiber (R3F)** -- React renderer for Three.js. All scene elements
  MUST be expressed as R3F components, not raw Three.js imperative code, unless
  inside a `useEffect` or `useFrame` callback where imperative updates are
  required for performance.
- **@react-three/drei** -- utility library for R3F. Prefer Drei helpers (Stars,
  Float, Text3D, OrbitControls, Environment, useGLTF) over reimplementing
  equivalents.
- **@react-three/postprocessing** -- all visual post-processing effects (bloom,
  depth-of-field, chromatic aberration, vignette) MUST go through this library.
- **@react-three/rapier** -- physics for particle interactions if used. Do not
  over-engineer; use only when physics meaningfully enhances the experience.

**2.3 Animation**

- **GSAP (GreenSock)** -- camera fly-throughs, scroll-driven sequences, timeline
  animations. All camera transitions MUST use GSAP timelines -- no raw Three.js
  camera manipulation.
- **Framer Motion** -- 2D UI overlay animations only (modals, panels, navigation).
  Framer Motion MUST NOT be used inside the R3F canvas.
- **useFrame (R3F)** -- per-frame animations within the 3D scene (rotation,
  oscillation, shader uniforms). Frame callbacks MUST be lean; no heavy
  computation inside useFrame.

**2.4 Styling**

- **Tailwind CSS** -- UI overlay layer only. Tailwind MUST NOT be used inside
  canvas/3D components.
- **CSS Modules** -- for component-specific styles that require fine control
  beyond Tailwind.
- **No CSS-in-JS** (styled-components, emotion) -- performance overhead is not
  acceptable.
- Font stack: **Syne** (display/headings) + **JetBrains Mono** (code/labels/UI)
  loaded via `next/font/google` for optimized loading.

**2.5 State Management**

- **Zustand** -- global state (active scene, selected project, camera target, UI
  panel visibility). No Redux; overkill for this project.
- **React Context** -- for theme and audio preference only.
- **URL state (Next.js router)** -- deep-linkable scenes where appropriate
  (e.g., `/projects/najiz`).

**2.6 Tooling & Infrastructure**

- **pnpm** -- package manager. Use pnpm workspaces if monorepo is introduced.
- **Vercel** -- deployment target. Use edge functions for any dynamic API routes.
- **ESLint + Prettier** -- enforced via pre-commit hooks (Husky + lint-staged).
- **Vitest** -- unit/integration tests for utility functions and data layers.
- **Playwright** -- end-to-end tests for critical user flows (landing, project
  navigation, contact).

---

### III. Architecture Principles

**3.1 Separation of Concerns (Non-Negotiable)**

The codebase is divided into two distinct layers that MUST never be mixed:

**3D Canvas Layer** (`/components/canvas/`):

- All R3F components, Three.js scene elements, shaders, and post-processing.
- No Tailwind classes. No Framer Motion. No DOM manipulation.
- Communicates with the UI layer exclusively via Zustand store.

**2D UI Overlay Layer** (`/components/ui/`):

- All HTML/CSS components that float above the canvas.
- No Three.js imports. No R3F imports.
- Reads scene state from Zustand; never drives the camera directly.

Violation of this boundary is a critical architecture error and MUST be flagged
in every code review.

**3.2 Component Design**

- Every component MUST have a single, clear responsibility.
- Props interfaces MUST be explicitly typed -- no implicit `any` props.
- Components exceeding 200 lines of JSX MUST be decomposed.
- All 3D scene "sections" (Hero, Timeline, Projects, Skills, Contact) MUST be
  independent, lazy-loadable components.
- Custom hooks are preferred over logic embedded in components. Any stateful
  logic exceeding 15 lines belongs in a custom hook under `/hooks/`.

**3.3 Data Layer**

All portfolio content (experience, projects, skills, personal info) lives in
`/data/` as TypeScript data files with strict interfaces. No hardcoded strings
in components.

```
/data
  experience.ts   -> WorkExperience[]
  projects.ts     -> Project[]
  skills.ts       -> SkillGroup[]
  personal.ts     -> PersonalInfo
  meta.ts         -> SiteMeta
```

Content updates MUST NOT require touching component files. Updating `/data/`
MUST be the only change needed to update portfolio content.

**3.4 Performance Architecture**

- **Canvas `frameloop="demand"`** -- the R3F canvas only re-renders when state
  changes, not on every animation frame by default. Components that need
  continuous animation MUST explicitly use `useFrame`.
- **Lazy loading** -- the 3D canvas itself is lazy-loaded via `next/dynamic`
  with `{ ssr: false }`. The user sees a styled 2D loading screen while WebGL
  initializes.
- **Code splitting** -- each scene section is a dynamic import. The initial
  bundle MUST NOT include all 3D geometry.
- **Asset optimization** -- GLTF models compressed with Draco. Textures in WebP
  or KTX2 format. All static assets served from Vercel CDN.
- **LOD (Level of Detail)** -- planets and complex geometries MUST swap to
  low-poly versions when the camera is far away.
- **Web Worker** -- heavy computations (particle position generation, path
  calculations) MUST run off the main thread via a Web Worker.

**3.5 WebGL Fallback Strategy**

- Detect `WebGLRenderingContext` support on mount.
- If WebGL is unavailable or the device performance score is below threshold
  (measured via `navigator.hardwareConcurrency` and a brief benchmark), render
  the **2D Fallback Mode** -- a fully functional, elegantly designed 2D version
  of the portfolio.
- The 2D fallback is not an afterthought. It MUST be polished, complete, and
  independently designed.
- The site MUST never show a broken canvas or a blank page.

---

### IV. Visual & Creative Principles

**4.1 Design Direction (Non-Negotiable)**

**"The Code Universe"** -- the portfolio is a navigable galaxy. Mohammed's
identity sits at the center as a glowing stellar core. Career eras are orbital
rings. Projects are planets in those orbits. Skills are a nebula zone. Contact
is a quiet docking station.

The aesthetic is **dark cinematic luxury** -- think NASA control room meets
modern dev tooling (Linear, Vercel, Raycast). Every visual decision MUST
reinforce technical sophistication and creative confidence.

**4.2 Color System**

```
Core Palette:
  --bg-deep:       #080c14   Deep space background
  --bg-surface:    #0d1420   Panel surfaces
  --accent-cyan:   #00d4ff   Primary accent -- energy, interactivity
  --accent-violet: #7c3aed   Secondary accent -- depth, creativity
  --accent-green:  #10b981   Success, live indicators
  --text-primary:  #e2e8f0   Body text
  --text-muted:    #4a6080   Secondary text, labels
```

No arbitrary colors outside this palette without explicit justification. All new
colors MUST be added to the design token system first.

**4.3 Typography Rules**

- `Syne 800` -- hero text, section titles, planet labels in 3D.
- `Syne 600` -- card titles, modal headings.
- `JetBrains Mono 400/500` -- all UI labels, code snippets, stat values, metadata.
- Minimum text size: 11px. No font below this threshold.
- Line height: 1.5 minimum for body text, 1.2 for headings.

**4.4 Motion Principles**

- **Purposeful** -- every animation communicates meaning, not decoration. Camera
  moves tell a story.
- **Smooth** -- use `ease` curves, never linear transitions. GSAP's `power2.out`
  is the default.
- **Respectful** -- all non-essential animations MUST be disabled when
  `prefers-reduced-motion` is detected. The site MUST be fully usable without
  motion.
- **Performant** -- animations that cause layout shifts are forbidden. Prefer
  `transform` and `opacity`. In 3D, prefer uniform updates over geometry rebuilds.

**4.5 3D Scene Guidelines**

- **Lighting**: Three-point lighting setup -- ambient (soft blue), directional
  (warm key), and rim light (accent cyan). No flat unlit scenes.
- **Depth**: Always maintain a sense of depth. Use depth-of-field post-processing
  to guide focus. Background stars SHOULD be slightly out of focus when
  foreground is active.
- **Interactivity**: Every clickable 3D object MUST have a hover state (rim glow
  shader), a cursor change, and a clear affordance that it is interactive.
- **GLSL Shaders**: Custom shaders are encouraged for planet surfaces and the
  central core. Shaders MUST be documented with a comment block explaining
  uniforms and the effect.

---

### V. Content & Narrative Principles

**5.1 Career Representation**

All four of Mohammed's substantive roles MUST be represented in the timeline
orbit system:

| Orbit     | Role                                   | Organization             | Period       |
| --------- | -------------------------------------- | ------------------------ | ------------ |
| Inner     | Frontend Developer Trainee / Freelance | SheenValue / Independent | 2016-2019    |
| Mid-inner | Frontend Developer                     | TVTC                     | 2019-2020    |
| Mid       | Senior Frontend Engineer               | Tamkeen Technologies     | 2020-2022    |
| Outer     | Senior FE Engineer -> Frontend Lead    | Ministry of Justice, KSA | 2022-Present |

Orbit speed increases with recency. The MoJ orbit is the most prominent --
brightest, largest, most detailed.

**5.2 Project Representation (Non-Negotiable)**

The following projects MUST each be represented as a dedicated planet node
with full detail:

| Project           | Planet Character              | Key Highlight                                           |
| ----------------- | ----------------------------- | ------------------------------------------------------- |
| **Najiz**         | Largest -- government blue    | 20+ microfrontend apps, 140 e-services, 177 courts      |
| **SAIP**          | Gold -- intellectual property | IP hub for MENA, international compliance               |
| **Mnar**          | Teal -- training marketplace  | KSA-wide training platform, React Native integration    |
| **Tanafos**       | Orange -- procurement         | Electronic procurement platform, B2B/non-profit         |
| **GDPT Licenses** | Grey-green -- regulatory      | Government e-services, TVTC compliance                  |
| **NPM Packages**  | Purple -- tools               | react-infinite-scroll, protected-react-routes-generator |

Each planet's detail modal MUST include: project description, tech stack used,
key achievements, Mohammed's specific role, and a link if publicly available.

**5.3 Skills Nebula**

Skills MUST be grouped into meaningful clusters displayed as floating labels
in the nebula scene:

- **Frontend Core** -- JS/TS, React, Vue, Next.js
- **State Management** -- Redux, Zustand, Jotai, Pinia, Vuex
- **Architecture** -- Micro-Frontend, Design Systems, Component Libraries
- **Styling** -- SCSS, Tailwind, MUI, Vuetify, Quasar
- **Backend Awareness** -- Node.js, Express, MongoDB, .NET, EF
- **Performance** -- PWA, Bundle Optimization, Core Web Vitals
- **Leadership** -- Squad Lead, Mentoring, Code Review, Stakeholder Management

**5.4 Key Achievements -- MUST Be Prominently Featured**

These quantified achievements MUST NOT be buried. They deserve visual emphasis:

- **40% reduction** in production support tickets via shared frontend packages.
- **3 cross-functional squads** led simultaneously at MoJ.
- **20+ microfrontend apps** under the Najiz platform.
- **40+ shared components** in the Najiz core-ui library.
- Enhanced CI/CD pipeline reliability via pre-merge test enforcement.
- Standardized micro-frontend architecture adopted across multiple teams.

**5.5 Language & Tone**

- All copy MUST be in **English** (primary) -- the target audience for elite
  roles in KSA tech reads English professionally.
- Tone: confident, specific, evidence-driven. No vague claims like "passionate
  developer." Every statement MUST be backed by a metric or concrete example.
- Headlines are punchy. Body text is direct. No fluff.

---

### VI. Accessibility & Quality Standards

**6.1 Accessibility**

- All 2D UI overlays MUST meet **WCAG 2.1 AA** compliance.
- All interactive elements MUST be keyboard-navigable.
- All images and 3D labels MUST have appropriate `aria-label` or `alt` attributes.
- Focus states MUST be visible and not removed with `outline: none` without a
  custom replacement.
- The 2D fallback mode MUST be fully screen-reader compatible.

**6.2 Performance Budgets**

| Metric                   | Target          |
| ------------------------ | --------------- |
| First Contentful Paint   | < 1.5s          |
| Time to Interactive      | < 3.0s          |
| 3D Scene First Render    | < 3.0s          |
| Lighthouse Performance   | >= 90           |
| Lighthouse Accessibility | >= 90           |
| Core Web Vitals (LCP)    | < 2.5s          |
| Bundle Size (initial JS) | < 200KB gzipped |

**6.3 Browser & Device Support**

- **Desktop** (primary): Full 3D experience. Chrome, Safari, Firefox, Edge
  (latest 2 versions).
- **Mobile** (secondary): Optimized 3D or 2D fallback depending on device
  capability detection.
- **Tablet**: Treated as mobile for 3D complexity budget.
- **No IE support** whatsoever.

**6.4 Code Quality Standards**

- All components MUST have JSDoc comments describing purpose, props, and any
  non-obvious behavior.
- No `console.log` in production code -- use a structured logger utility.
- No commented-out dead code in committed files.
- All magic numbers MUST be named constants with explanatory names.
- Git commits MUST follow **Conventional Commits** specification:
  `feat:`, `fix:`, `perf:`, `refactor:`, `docs:`, `style:`, `test:`, `chore:`

**6.5 Phase Validation Gates**

After completing each implementation phase, the Playwright browser
automation plugin MUST be used to visually verify the phase's acceptance
criteria before proceeding to the next phase. This ensures incremental
quality through live browser inspection:

- **Phase completion** -- all tasks in the phase are implemented.
- **Browser verification** -- use the Playwright MCP plugin to navigate
  the running dev server, take screenshots, inspect the DOM/canvas, and
  validate acceptance scenarios (Given/When/Then from spec.md).
- **Gate pass** -- all acceptance scenarios for the phase MUST be visually
  confirmed before the next phase begins. Failures MUST be resolved in
  the current phase.
- **Cumulative** -- later phases MUST NOT break earlier phase behavior.
  Re-verify critical prior-phase scenarios when adding new functionality.

---

## Documentation Standards

### 7.1 Required Documentation

The following documentation MUST exist and be kept current:

- `README.md` -- project overview, local setup, environment variables, deployment.
- `ARCHITECTURE.md` -- canvas/UI layer boundary, scene structure, state flow.
- `CONTENT.md` -- how to update portfolio content (data files only).
- `PERFORMANCE.md` -- bundle analysis results, optimization decisions, baselines.
- `.specify/memory/constitution.md` -- this document.

### 7.2 Inline Documentation

- All GLSL shader files MUST have a header comment block: effect name, uniforms
  list, and a brief description of the visual result.
- All custom hooks MUST have a JSDoc block with `@param`, `@returns`, and
  `@example`.
- All Zustand store slices MUST be documented with their intended state shape
  and update patterns.

### 7.3 Spec/Plan Separation

Following spec-kit's Separation of Concerns principle:

- **spec.md files** -- product perspective only. What the feature does and why.
  No tech stack details, no implementation specifics, no framework names.
- **plan.md files** -- engineering perspective only. All technical decisions,
  library choices, file paths, component names, data shapes.
- The `/speckit.analyze` command MUST be run before every `/speckit.implement`
  to validate this boundary.

---

## Security & Privacy

### 8.1 No Sensitive Data in Repository

- No API keys, tokens, or credentials committed to version control. Use
  `.env.local` for local development and Vercel environment variables for
  production.
- The `.env.example` file MUST list all required environment variables with
  descriptions but no values.

### 8.2 Contact Form Security

- Any contact form MUST include rate limiting and honeypot field protection.
- Form submissions go through a Next.js API route -- never expose third-party
  email service credentials to the client.

### 8.3 Third-Party Scripts

- Minimize third-party scripts. Each MUST be justified by a clear benefit and
  loaded with `strategy="lazyOnload"` in Next.js `<Script>`.
- No tracking or analytics without explicit user consent mechanism.

---

## Governance

### 9.1 Amending This Constitution

Modifications to this constitution require:

1. **Explicit rationale** -- document why the change is needed and what problem
   it solves.
2. **Impact assessment** -- identify which existing specs, plans, and tasks are
   affected.
3. **Version bump** -- increment the version number (semantic versioning:
   MAJOR.MINOR.PATCH).
4. **Update the "Last Amended" date** in the header.

### 9.2 Non-Negotiable Articles

The following MUST NOT be amended without a full project restart justification:

- Article II S2.1 -- Next.js as the framework.
- Article II S2.2 -- Three.js + R3F as the 3D stack.
- Article III S3.1 -- Canvas/UI separation of concerns.
- Article IV S4.1 -- The "Code Universe" design concept.
- Article V S5.2 -- All six major projects MUST be represented.

### 9.3 Governance Authority

This is a solo project. Mohammed Saber is the sole maintainer and constitution
authority. AI agents (Claude, Copilot, or others) MUST treat this document as
the highest authority, above any default patterns or training-data conventions,
when generating code for this project.

### 9.4 Versioning Policy

- **MAJOR** bump: backward-incompatible governance/principle removals or
  redefinitions.
- **MINOR** bump: new principle/section added or materially expanded guidance.
- **PATCH** bump: clarifications, wording, typo fixes, non-semantic refinements.

### 9.5 Compliance Review

Every `/speckit.plan` invocation MUST validate the plan against this
constitution's principles via the Constitution Check gate. Any violations MUST
be documented and justified in the plan's Complexity Tracking table.

---

## Appendix A -- Glossary

| Term              | Definition                                                    |
| ----------------- | ------------------------------------------------------------- |
| **Canvas Layer**  | All R3F/Three.js components inside the WebGL canvas           |
| **UI Layer**      | HTML/CSS components overlaid on top of the canvas             |
| **Orbit Ring**    | A 3D ring in the scene representing a career era              |
| **Planet Node**   | A 3D sphere in the scene representing a specific project      |
| **Nebula Zone**   | The 3D region representing the skills cluster                 |
| **2D Fallback**   | The non-WebGL version of the site for unsupported devices     |
| **Scene Section** | A logical segment of the 3D experience (Hero, Timeline, etc.) |

## Appendix B -- File Structure Reference

```
my-3d-portfolio/
+-- .specify/
|   +-- memory/
|       +-- constitution.md          <- This file
+-- app/
|   +-- layout.tsx                   <- Root layout, fonts, metadata
|   +-- page.tsx                     <- Entry point, loads Universe
|   +-- projects/[slug]/page.tsx     <- Deep-linkable project pages
+-- components/
|   +-- canvas/                      <- 3D Layer (R3F only)
|   |   +-- Universe.tsx             <- Main R3F <Canvas> scene
|   |   +-- CameraRig.tsx            <- GSAP-controlled camera
|   |   +-- Galaxy.tsx               <- Star background
|   |   +-- SunCore.tsx              <- Central identity orb
|   |   +-- OrbitRing.tsx            <- Career era rings
|   |   +-- PlanetNode.tsx           <- Project planet (clickable)
|   |   +-- SkillsNebula.tsx         <- Floating skill labels
|   |   +-- ParticleField.tsx        <- Ambient particles
|   |   +-- PostFX.tsx               <- Bloom, DOF, vignette
|   +-- ui/                          <- 2D Layer (HTML/CSS only)
|       +-- LoadingScreen.tsx         <- Shown while WebGL initializes
|       +-- NavOverlay.tsx            <- Floating navigation
|       +-- ProjectModal.tsx          <- Project detail panel
|       +-- SkillsPanel.tsx           <- Skills overlay
|       +-- HeroText.tsx              <- Name and title reveal
|       +-- ContactDock.tsx           <- Contact links dock
+-- data/
|   +-- experience.ts
|   +-- projects.ts
|   +-- skills.ts
|   +-- personal.ts
|   +-- meta.ts
+-- hooks/
|   +-- useScrollCamera.ts
|   +-- usePlanetClick.ts
|   +-- useWebGLSupport.ts
|   +-- useReducedMotion.ts
+-- lib/
|   +-- cameraPath.ts
|   +-- materials.ts
|   +-- shaders/
|   |   +-- planet.vert.glsl
|   |   +-- planet.frag.glsl
|   |   +-- core.frag.glsl
|   +-- logger.ts
+-- store/
|   +-- usePortfolioStore.ts         <- Zustand global state
+-- public/
|   +-- models/                      <- Draco-compressed GLTF files
|   +-- textures/                    <- WebP/KTX2 textures
+-- workers/
    +-- particleEngine.worker.ts     <- Off-thread computation
```

---

**Version**: 1.1.0 | **Ratified**: 2025-01-01 | **Last Amended**: 2026-04-01
_Mohammed Saber Mohammed -- Frontend Team Lead | Ministry of Justice, KSA_
