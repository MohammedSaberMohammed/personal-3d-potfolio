# CLAUDE.md — Portfolio V7

## Project Overview

Scroll-driven cinematic portfolio for Mohammed Saber Mohammed, Senior Frontend Engineer & Tech Lead.
Soft luxury aesthetic: warm dark base, muted gold accent, editorial typography, elegant transitions.
NO 3D, NO WebGL, NO canvas, NO particles, NO rain, NO gamification, NO neon, NO glitch.
Pure HTML/CSS/GSAP scroll animations.

## Stack

- Next.js 14+ (App Router, TypeScript strict)
- GSAP 3 + ScrollTrigger (manual char splitting — no SplitText club plugin)
- Tailwind CSS v3
- Zustand (minimal — activeSection tracking only)
- Deployed to Vercel

## CRITICAL RULES

1. NO React Three Fiber. NO @react-three/drei. NO Three.js. NO Howler.js.
2. Every animation MUST serve content. No decoration-only effects.
3. No loading screen. Page renders instantly with SSR.
4. No horizontal scroll. Vertical scroll only.
5. ONE accent color (`--accent: #C9A96E`) used consistently everywhere. No per-section colors.
6. All components are `'use client'` only when they need GSAP or mouse tracking.
7. Font loading: Orbitron (Google, weights 400/700/900), JetBrains Mono (Google, weights 300/400/500/700).
8. Keep bundle small. No unused dependencies.
9. No neon glow, no glitch effects, no multi-color sections.
10. Animate only transform and opacity for 60fps performance.

## File Structure

```
app/
  layout.tsx
  page.tsx
  globals.css
components/
  sections/
    HeroSection.tsx       — Calm, confident intro with metrics
    ProjectsSection.tsx   — Pinned full-screen project scenes (3 projects)
    ExperienceSection.tsx — Timeline with scroll-drawn line
    SkillsSection.tsx     — Skill pills with elastic pop-in
    ContactSection.tsx    — SVG icons, CV download
  ui/
    GlassCard.tsx         — Frosted glass card with subtle tilt
    HudTechRing.tsx       — Spinning SVG ring visual (keep)
    TypewriterCycle.tsx   — Typing animation for HudTechRing
    MetricCounter.tsx     — Animated number counter
    ScrollReveal.tsx      — Generic scroll-triggered reveal
data/
  projects.ts
  experience.ts
  skills.ts
  personal.ts
lib/
  constants.ts
store/
  useUIStore.ts
```

## Color Tokens (globals.css)

```css
:root {
  --void: #0f0f10;
  --surface: #1a1a1c;
  --text: #e8e6e1;
  --text-muted: #6b6b6b;
  --accent: #c9a96e;
  --accent-rgb: 201, 169, 110;
}
```

## Visual Direction

- Soft luxury: warm dark base, not cold blue
- Single muted gold accent used sparingly (CTAs, links, small highlights)
- Strong typography hierarchy with generous spacing
- No glow, no neon, no gradients with multiple hues
- Editorial layout: structured, typography-driven
- Calm and premium — "a cinematic walkthrough, not a list of cards"

## Animation Timing Reference

- Char stagger: 0.02s per char, power3.out
- Card entrance: x:60, rotateY:-6deg, opacity 0→1, 0.7s, power3.out, stagger 0.15
- Metric counter: 1.5s roll-up, easeOutCubic via rAF
- Skill pill pop: scale 0→1, elastic.out(1,0.5), stagger 0.03
- Mouse tilt: max 6deg, spring-back 0.5s elastic.out(1,0.4)
- Projects: pinned full-screen, scrub:1, enter/hold/exit phases

## Project Section Architecture

- 3 featured projects shown as pinned full-screen scenes
- Two-column layout: text left, HudTechRing right (alternating)
- ScrollTrigger pin with scrub — enter (0-30%), hold (30-70%), exit (70-100%)
- end: '+=150%' for comfortable scroll pacing

## Commands

- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm lint` — lint
