# Quickstart: 3D Portfolio Universe

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01

## Prerequisites

- **Node.js** >= 18.17 (LTS recommended)
- **pnpm** >= 8.0 (`npm install -g pnpm`)
- **Git** >= 2.30
- A browser with WebGL 2.0 support (Chrome, Firefox, Safari, Edge)

## Initial Setup

```bash
# Clone and checkout feature branch
git clone <repo-url> cv-project
cd cv-project
git checkout 001-3d-portfolio-universe

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your values (see Environment Variables below)

# Start development server
pnpm dev
```

The site will be available at `http://localhost:3000`.

## Environment Variables

Create `.env.example` with:

```env
# Site URL (used for OG tags and canonical URLs)
NEXT_PUBLIC_SITE_URL=

# Optional: Analytics (out of scope for initial build)
# NEXT_PUBLIC_ANALYTICS_ID=
```

No API keys or secrets are required — the site is entirely static.

## Key Commands

```bash
# Development
pnpm dev              # Start Next.js dev server (port 3000)
pnpm build            # Production build
pnpm start            # Start production server
pnpm lint             # Run ESLint
pnpm format           # Run Prettier
pnpm typecheck        # Run TypeScript compiler check

# Testing
pnpm test             # Run Vitest unit/integration tests
pnpm test:e2e         # Run Playwright E2E tests
pnpm test:coverage    # Run tests with coverage report

# Analysis
pnpm analyze          # Bundle size analysis
```

## Project Structure Overview

```
app/                   → Next.js App Router pages
components/canvas/     → 3D scene components (R3F only)
components/ui/         → 2D overlay components (HTML/CSS only)
data/                  → Portfolio content (TypeScript data files)
hooks/                 → Custom React hooks
lib/                   → Utilities, materials, shaders
lib/shaders/           → GLSL vertex/fragment shaders
store/                 → Zustand global state
public/models/         → Draco-compressed GLTF 3D models
public/textures/       → WebP/KTX2 textures
public/audio/          → Ambient audio files
workers/               → Web Workers for off-thread computation
```

**Critical rule**: `components/canvas/` and `components/ui/` MUST never
cross-import. Canvas components use R3F/Three.js only. UI components use
Tailwind/Framer Motion only. They communicate exclusively via the Zustand
store.

## Updating Content

All portfolio content lives in `/data/`. To update:

1. Edit the relevant file (`experience.ts`, `projects.ts`, `skills.ts`,
   `personal.ts`, or `meta.ts`).
2. Follow the TypeScript interfaces — the compiler will catch type errors.
3. No component files need to change for content updates.

## Development Workflow

1. Create a feature branch from `main`
2. Implement changes following the constitution
3. Run `pnpm lint && pnpm typecheck && pnpm test` before committing
4. Use Conventional Commits: `feat:`, `fix:`, `perf:`, `refactor:`, etc.
5. Push and create a PR for review

## Deployment

The project deploys to **Vercel** automatically on push to `main`.

```bash
# Manual deployment (if needed)
pnpm build
vercel --prod
```

## Troubleshooting

**3D scene not rendering**: Ensure your browser supports WebGL 2.0. Check
the browser console for Three.js errors. The site should automatically
fall back to 2D mode if WebGL is unsupported.

**Fonts not loading**: Fonts are loaded via `next/font/google`. Ensure
you have internet connectivity on first build. Fonts are self-hosted
after build.

**GSAP scroll not working**: Ensure the scroll container has the correct
height. The main page uses a tall scrollable container with the Canvas
fixed behind it.
