# Research: Neon District — 3D Cyberpunk Portfolio

**Feature**: 004-neon-district-portfolio | **Date**: 2026-04-09

## R1: Isometric Character Controller with @react-three/rapier

**Decision**: Use `@react-three/rapier` RigidBody with KinematicPositionBased type for the character, combined with a CuboidCollider. Movement is driven by keyboard/joystick input applied as velocity changes via `useFrame`.

**Rationale**: Rapier provides built-in collision detection against static colliders (buildings, world boundaries) without custom raycasting. KinematicPositionBased gives full control over movement while still participating in the physics world for collision response. This is the standard pattern for top-down RPG controllers in R3F (used by bruno-simon.com and similar projects).

**Alternatives Considered**:

- **Manual raycasting**: Lower overhead but requires implementing collision detection from scratch for every building and boundary. Error-prone.
- **cannon-es (@react-three/cannon)**: Less maintained than rapier, worse TypeScript support, and slower for complex collision meshes.
- **No physics (pure position math)**: Simplest but collision detection would need custom AABB/SAT implementation.

**Key Implementation Notes**:

- Character collider: CuboidCollider with half-extents matching the character mesh bounding box.
- World boundaries: Static CuboidColliders forming the city perimeter.
- Building collisions: TrimeshCollider or CuboidCollider per building from the GLB collision mesh layer.
- Movement speed: ~5 units/sec (tunable). Diagonal movement normalized to prevent faster diagonal speed.

---

## R2: Isometric Camera Setup (45° Top-Down)

**Decision**: Custom isometric camera component using Three.js OrthographicCamera (not PerspectiveCamera) positioned at 45° elevation, following the character with configurable lag via GSAP-interpolated lerp.

**Rationale**: True isometric projection uses orthographic rendering which eliminates perspective distortion, giving the classic RPG feel. The camera follows the character with a slight delay (smooth damp) for a polished feel. GSAP handles smooth district transition zooms.

**Alternatives Considered**:

- **PerspectiveCamera at high distance**: Approximates isometric but introduces subtle perspective distortion. Less authentic.
- **drei's OrbitControls**: Designed for orbiting around a point, not following a moving character. Would require heavy customization.

**Key Implementation Notes**:

- Camera position: `[10, 14, 10]` relative to character (creates ~45° angle).
- Orthographic frustum: Calculated from viewport size, zoom factor ~15-20.
- Follow smoothing: GSAP `quickTo` or manual lerp in `useFrame` with damping factor 0.05-0.1.
- District transitions: GSAP timeline that adjusts zoom and position offset over 0.8s with `power2.inOut` ease.

---

## R3: Performance Tier Detection Strategy

**Decision**: Multi-signal detection on mount combining WebGL renderer info, `navigator.hardwareConcurrency`, `navigator.deviceMemory`, screen resolution, and a brief GPU benchmark (render 1000 triangles, measure frame time).

**Rationale**: No single signal reliably predicts GPU performance. Combining multiple heuristics with a quick benchmark gives a composite score that maps to one of 4 tiers. This is the approach used by production WebGL sites like Awwwards winners.

**Alternatives Considered**:

- **WebGL renderer string only**: GPU vendor/model strings are unreliable (often report "Google SwiftShader" or generic names).
- **User-agent sniffing**: Too coarse and unmaintainable.
- **Let user choose**: Adds friction. Auto-detect with manual override is better.

**Tier Mapping**:

| Signal                   | Tier 1 (High) | Tier 2 (Mid) | Tier 3 (Mobile) | Tier 4 (Fallback)  |
| ------------------------ | ------------- | ------------ | --------------- | ------------------ |
| hardwareConcurrency      | >= 8          | >= 4         | >= 2            | any                |
| deviceMemory (GB)        | >= 8          | >= 4         | >= 2            | any                |
| GPU benchmark (ms/frame) | < 4ms         | < 8ms        | < 16ms          | > 16ms or no WebGL |
| Screen width             | >= 1440       | >= 1024      | >= 360          | any                |

**Tier Effect Configs**:

- Tier 1: Full postprocessing (Bloom, ChromaticAberration, Vignette, Noise), 1000 rain particles, SSR reflections, high-res textures, shadow maps.
- Tier 2: Bloom only, 500 rain particles, baked reflections (cubemap), compressed textures, no shadows.
- Tier 3: No postprocessing, 100 rain particles, no reflections, LOD models, baked lighting.
- Tier 4: No WebGL — static 2D cyberpunk page with CSS parallax, all content in HTML.

---

## R4: District Zone Detection System

**Decision**: AABB (axis-aligned bounding box) trigger volumes for each district. Character position is tested against district bounds every frame in `useFrame`. District entry/exit events fire when the active district changes.

**Rationale**: Simple AABB checks are extremely fast (6 comparisons per district = 30 total per frame). The city layout is a grid, so axis-aligned boxes perfectly match district boundaries with no need for complex polygon tests.

**Alternatives Considered**:

- **Rapier sensor colliders**: Would work but adds physics overhead for something that's just a position check. Rapier sensors are better for dynamic objects.
- **Raycasting downward**: Requires a ground-plane material ID per district. More complex setup for no benefit.

**Key Implementation Notes**:

- Each district defined in `data/districts.ts` with `bounds: { min: [x,z], max: [x,z] }`.
- A `useDistrictDetection` hook runs in `useFrame`, compares character.position against all 5 district bounds.
- On district change: dispatch to Zustand store (`setActiveDistrict`), trigger GSAP camera transition, award XP if first visit.

---

## R5: Holographic Terminal Interaction System

**Decision**: Proximity-based interaction with E-key/tap activation. Interactive elements display a floating prompt icon when the character is within interaction radius (2 units). Pressing E opens the InfoPanel overlay via Zustand state.

**Rationale**: This is the standard RPG interaction pattern. The proximity radius prevents accidental activation and the prompt icon provides clear affordance. Separating the 3D prompt (canvas layer) from the content panel (UI layer) maintains the Canvas/UI boundary per constitution S3.1.

**Alternatives Considered**:

- **Click/tap directly on 3D object**: Requires raycasting and doesn't work well with isometric view (overlapping objects). Also harder on mobile.
- **Auto-activate on enter radius**: Too aggressive — visitors may walk through areas without wanting to read every terminal.

**Key Implementation Notes**:

- Each interactable has a `interactionRadius: number` and `contentKey: string` in its data definition.
- `useInteraction` hook: In `useFrame`, measure distance from character to all nearby interactables. If any within radius, show prompt. On E press, set `activeContent` in Zustand.
- The UI layer's `InfoPanel` reads `activeContent` from Zustand and renders the corresponding data.
- Panel enters with Framer Motion `AnimatePresence` (slide from right, 300ms, `ease`).

---

## R6: Gamification State Architecture

**Decision**: Zustand store with persistence middleware (zustand/middleware `persist` with `localStorage` adapter). Single `useGameStore` managing XP, level, achievements, visited districts, interacted elements, and discovered easter eggs.

**Rationale**: Zustand's persist middleware handles serialization/deserialization automatically, making localStorage persistence trivial. A single store for all game state simplifies XP calculations and achievement condition checks.

**Alternatives Considered**:

- **Multiple stores**: Adds complexity with cross-store subscriptions for achievement conditions that depend on multiple state domains.
- **React Context**: No persistence middleware; would require manual localStorage logic.
- **IndexedDB**: Overkill for < 1KB of state data.

**Key Implementation Notes**:

- Store shape: `{ xp: number, level: number, visitedDistricts: Set<string>, interactedElements: Set<string>, achievements: Set<string>, easterEggs: Set<string> }`
- XP award function: `addXP(amount, source)` — deduplicates district/element sources, calculates level threshold crossings, triggers achievement checks.
- Achievement engine: After each XP award, run all achievement condition functions. Conditions are pure functions: `(state) => boolean`.
- Level thresholds: [0, 300, 700, 1200, 2000] mapping to [Visitor, Explorer, Investigator, Agent, Architect].

---

## R7: Sound Design with Howler.js

**Decision**: Howler.js for all audio — one ambient loop (cyberpunk soundtrack) and multiple SFX sprites (terminal hack, level-up, signal send, footsteps). Sound defaults to OFF; user toggles via SoundToggle component. Mute state persisted in Zustand settings store.

**Rationale**: Howler.js handles Web Audio API complexity (autoplay policies, format fallbacks, sprite sheets) and is the standard for game-like web audio. It's lightweight (7KB gzipped) and well-maintained.

**Alternatives Considered**:

- **Web Audio API directly**: Full control but significant boilerplate for managing playback, sprites, and browser compatibility.
- **Tone.js**: Designed for music synthesis, overkill for playback-only use.
- **use-sound (React hook)**: Thin wrapper over Howler.js but less control over sprites and global mute.

---

## R8: Contact Form Backend

**Decision**: Next.js API Route (`app/api/contact/route.ts`) with rate limiting (in-memory store for Vercel serverless, 3 submissions per IP per hour) and honeypot field. Sends email via Resend API (free tier: 100 emails/day).

**Rationale**: Resend has the simplest API, best DX, generous free tier, and Vercel-native integration. Rate limiting + honeypot is sufficient spam protection for a personal portfolio (no CAPTCHA friction). Constitution S8.2 requires rate limiting + honeypot.

**Alternatives Considered**:

- **SendGrid**: More complex setup, heavier SDK.
- **Formspree/Formspark**: Third-party form service — loses control over the submission flow and breaks the in-game animation trigger.
- **Netlify Forms**: Not using Netlify for deployment.

---

## R9: Quick View Fallback Implementation

**Decision**: Full-screen overlay component (`QuickView.tsx`) rendered as a portal above the canvas. Contains all portfolio sections in a clean, scrollable, cyberpunk-styled (but traditional) layout. Opens via Framer Motion `AnimatePresence`, closes and restores 3D state.

**Rationale**: A portal overlay ensures the 3D scene stays mounted (no lost state). The overlay uses the same data files as the 3D experience, guaranteeing content parity. This is critical for the HR recruiter audience.

**Key Implementation Notes**:

- Sections: Hero (name/title/tagline), Projects (6 cards), Experience (timeline), Skills (grouped list), Contact (form + links), CV download.
- Styling: Tailwind, cyberpunk tokens (void bg, neon cyan accents), but traditional scrollable layout.
- When open: pause character movement, mute ambient audio if playing.
- When closed: resume from exact game state.

---

## R10: 3D Asset Pipeline (Blender → GLB)

**Decision**: All city models created in Blender, exported as Draco-compressed GLB. Each district is a separate GLB file to enable lazy loading. Collision meshes are simplified low-poly versions exported as a separate "collision" mesh layer within each GLB.

**Rationale**: Per-district splitting allows code-splitting and lazy loading as the player approaches. Draco compression typically achieves 80-90% size reduction. Separate collision meshes prevent physics calculations on high-detail visual geometry.

**Asset Budget**:

| Asset                 | Estimated Size (Draco) |
| --------------------- | ---------------------- |
| character.glb         | ~200KB                 |
| neon-plaza.glb        | ~800KB                 |
| the-forge.glb         | ~600KB                 |
| the-archive.glb       | ~500KB                 |
| the-mainframe.glb     | ~600KB                 |
| signal-tower.glb      | ~400KB                 |
| Textures (WebP total) | ~2MB                   |
| Audio files total     | ~3MB                   |
| **Total**             | **~8.1MB**             |

All under the 10MB budget. Audio lazy-loaded after scene interaction.
