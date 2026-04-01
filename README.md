# The Code Universe — Mohammed Saber's Portfolio

A cinematic 3D portfolio built with Next.js 14, React Three Fiber, and Three.js. The portfolio renders as a galaxy-themed solar system: career eras are orbital rings, projects are planets, skills form a nebula, and achievements float as markers in space.

## Features

- Cinematic 3D scene using React Three Fiber with post-processing (Bloom, Vignette, Chromatic Aberration)
- Particle name formation effect for the hero section
- Scroll-driven camera movement via GSAP ScrollTrigger
- Project detail modal with slide-in animation (Framer Motion)
- Skills nebula with golden-angle spherical particle layout
- Contact docking station section
- WebGL capability detection with full 2D fallback portfolio
- Ambient audio toggle (Web Audio API)
- LOD for planet meshes (swaps to low-poly at distance > 20 units)
- Keyboard accessible: all interactive elements reachable via Tab / Enter / Space
- `prefers-reduced-motion` respected across all animation layers
- SEO: JSON-LD Person schema, Open Graph, and Twitter Card metadata

## Requirements

- Node.js >= 18.17
- pnpm >= 8

## Local Setup

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local and set NEXT_PUBLIC_SITE_URL

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable               | Description                              | Example                     |
| ---------------------- | ---------------------------------------- | --------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin URL (no trailing slash) | `https://mohammedsaber.dev` |

## Available Scripts

```bash
pnpm dev          # Development server with hot reload
pnpm build        # Production build
pnpm start        # Serve production build
pnpm lint         # ESLint + Prettier check
pnpm type-check   # TypeScript strict type check (tsc --noEmit)
```

## Bundle Analysis

```bash
ANALYZE=true pnpm build
```

Opens interactive treemap reports for client and server bundles.

## Deployment

The project is optimised for **Vercel**:

1. Push to GitHub
2. Import the repository in the Vercel dashboard
3. Set `NEXT_PUBLIC_SITE_URL` in Project Settings → Environment Variables
4. Deploy — Vercel detects Next.js automatically

All static pages (including 6 project deep-link routes `/projects/[slug]`) are pre-rendered at build time.

## Architecture

```
app/
  layout.tsx          — Root layout: fonts, metadata, JSON-LD schema
  page.tsx            — Entry: dynamic import of Universe (ssr: false)
  globals.css         — Tailwind base + CSS custom properties

components/
  canvas/             — R3F / Three.js components (no Tailwind, no Framer Motion)
    Universe.tsx      — Scene root: composes all canvas + UI layers
    Galaxy.tsx        — Background star field (drei Stars)
    SunCore.tsx       — Central glowing sun
    HeroParticles.tsx — Particle name formation effect (GLSL shader)
    ParticleField.tsx — Ambient floating particles
    CameraRig.tsx     — Scroll-driven camera with GSAP ScrollTrigger
    OrbitRing.tsx     — Career era orbital rings (torus geometry)
    PlanetNode.tsx    — Project planets with LOD and hover shader
    AchievementMarker.tsx — Floating achievement badges (drei Float)
    SkillsNebula.tsx  — Skills particle cloud (golden-angle layout)
    ContactScene.tsx  — Contact docking station geometry
    PostFX.tsx        — Post-processing pipeline

  ui/                 — HTML/CSS overlay components (no Three.js / R3F)
    LoadingScreen.tsx — Animated loading overlay
    HeroText.tsx      — Staggered name + title reveal
    NavOverlay.tsx    — Left-side section navigation dots
    ProjectModal.tsx  — Project detail slide-in panel
    FallbackPortfolio.tsx — Full 2D fallback for non-WebGL devices
    AudioToggle.tsx   — Ambient audio mute/unmute button
    ContactDock.tsx   — Social link dock

data/                 — Static content (single source of truth)
  personal.ts         — Name, title, bio, social links
  experience.ts       — 4 career eras (WorkExperience)
  projects.ts         — 6 portfolio projects
  skills.ts           — 7 skill groups
  achievements.ts     — 6 achievement metrics
  meta.ts             — SEO metadata and canonical URL

hooks/
  useWebGLSupport.ts  — WebGL detection + GPU benchmark
  useReducedMotion.ts — prefers-reduced-motion media query
  usePlanetClick.ts   — Planet click handler (store + router)
  useAudio.ts         — Web Audio API singleton manager

lib/
  constants.ts        — All magic numbers and design tokens
  materials.ts        — createPlanetMaterial (ShaderMaterial factory)
  gpuBenchmark.ts     — WebGL FPS benchmark
  cameraPath.ts       — Scroll-to-camera-position mapping
  logger.ts           — Structured logger (no console.log in production)

store/
  usePortfolioStore.ts — Zustand global state (sole canvas↔UI channel)

workers/
  particleEngine.worker.ts — Off-thread particle position generation
```

### Key Architectural Constraints

- **Canvas/UI separation**: `components/canvas/` never imports Tailwind or Framer Motion; `components/ui/` never imports Three.js or R3F.
- **State boundary**: Canvas and UI communicate exclusively through the Zustand store.
- **SSR safety**: `Universe` is loaded via `next/dynamic({ ssr: false })` — no Three.js code runs on the server.
- **Constitution**: `.specify/memory/constitution.md` is the authoritative design and engineering specification for this project.
