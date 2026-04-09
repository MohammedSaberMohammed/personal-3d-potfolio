# Quickstart: Neon District — 3D Cyberpunk Portfolio

**Feature**: 004-neon-district-portfolio | **Date**: 2026-04-09

## Prerequisites

- Node.js >= 18.17
- pnpm >= 8.x
- Git

## Setup

```bash
# Clone and checkout feature branch
git checkout 004-neon-district-portfolio

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local and add:
#   RESEND_API_KEY=your_resend_api_key

# Start development server
pnpm dev
```

## Key Dependencies

```bash
# Core
pnpm add next@14 react@18 react-dom@18 typescript

# 3D Engine
pnpm add three @react-three/fiber @react-three/drei @react-three/rapier @react-three/postprocessing

# Animation
pnpm add gsap @gsap/react framer-motion

# State
pnpm add zustand

# Styling
pnpm add tailwindcss postcss autoprefixer

# Sound
pnpm add howler

# Types
pnpm add -D @types/three @types/howler @types/react @types/react-dom @types/node
```

## Development Workflow

1. **3D Components** → `components/canvas/` — R3F only, no Tailwind/Framer Motion
2. **UI Components** → `components/ui/` — HTML/CSS only, no R3F/Three.js
3. **Data Updates** → `data/` — TypeScript data files only
4. **Canvas↔UI Communication** → `store/` — Zustand stores exclusively

## Key Commands

```bash
pnpm dev          # Start dev server (localhost:3000)
pnpm build        # Production build
pnpm lint         # ESLint + Prettier check
pnpm test         # Vitest unit tests
pnpm test:e2e     # Playwright E2E tests
```

## Environment Variables

| Variable         | Required               | Description                  |
| ---------------- | ---------------------- | ---------------------------- |
| `RESEND_API_KEY` | Yes (for contact form) | Resend email service API key |

## Architecture Quick Reference

- **Canvas/UI boundary**: Enforced at directory level. Canvas components MUST NOT import from `components/ui/` and vice versa.
- **State flow**: Canvas writes → Zustand → UI reads. Never direct.
- **Performance tiers**: Auto-detected on mount. Override via `useSettingsStore.setPerformanceTier()` for testing.
- **Data files**: All portfolio content in `/data/`. Update content by editing data files only.

## 3D Asset Workflow

1. Model in Blender
2. Export as GLB with Draco compression enabled
3. Place in `public/models/`
4. Load via `useGLTF('models/filename.glb')` in canvas components
5. Extract collision mesh from GLB for rapier colliders

## Testing Strategy

- **Unit**: Vitest for hooks, store logic, utility functions
- **E2E**: Playwright for critical user flows (navigation, interaction, Quick View, contact form)
- **Phase gates**: Playwright browser verification after each implementation phase
