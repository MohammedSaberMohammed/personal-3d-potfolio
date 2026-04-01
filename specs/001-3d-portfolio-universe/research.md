# Research: 3D Portfolio Universe

**Branch**: `001-3d-portfolio-universe` | **Date**: 2026-04-01

## R1: Scroll-Driven Camera with GSAP + R3F

**Decision**: Use a fixed-position R3F Canvas with a tall scrollable HTML
container behind it. GSAP ScrollTrigger reads scroll position and drives
a GSAP timeline that animates the Three.js camera position and lookAt
along a predefined spline path. Do NOT use Drei's `ScrollControls` — it
conflicts with GSAP's scroll ownership.

**Rationale**:

- GSAP ScrollTrigger is purpose-built for scroll-linked animations with
  scrubbing, pinning, and snap. R3F's `ScrollControls` is simpler but
  lacks GSAP's easing, timeline composition, and snap-to-section behavior.
- The constitution mandates GSAP for all camera transitions (Article II
  S2.3). Mixing ScrollControls with GSAP creates two competing scroll
  systems.
- A tall scrollable `<div>` (e.g., `height: 500vh`) provides the scroll
  distance. The Canvas is `position: fixed` behind it. ScrollTrigger's
  `scrub: true` maps scroll position to timeline progress.

**Pattern**:

```
Page layout:
  <main style="height: 500vh">        ← scrollable container
    <div style="position: fixed">     ← fixed canvas wrapper
      <Canvas>
        <CameraRig />                 ← reads scrollProgress from store
        <SceneSections />
      </Canvas>
      <UIOverlays />                  ← fixed nav, modals, etc.
    </div>
  </main>
```

The `useScrollCamera` hook:

1. Creates a GSAP timeline with keyframes for each scene section.
2. Uses `ScrollTrigger.create({ scrub: 1 })` to bind timeline to scroll.
3. On timeline update, writes `scrollProgress` and `activeScene` to
   Zustand store.
4. `CameraRig` reads `cameraTarget` from store and applies position +
   lookAt via `useFrame`.

**`frameloop` setting**: Use `frameloop="always"` given the always-visible
galaxy/star background with ambient animation. The scene is never truly
static — stars twinkle, orbital rings rotate, particles float. If
performance profiling reveals idle-frame overhead on weak devices, switch
to `"demand"` with disciplined `invalidate()` calls from GSAP
ScrollTrigger's `onUpdate` and interactive handlers. Constitution S3.4
allows continuous `useFrame` for animated components.

**Nav-jump integration**: Use GSAP timeline labels
(`tl.addLabel("timeline")`) for each section. The nav overlay calls
`gsap.to(window, { scrollTo: labelToScroll("timeline") })` via GSAP's
ScrollToPlugin to animate browser scroll position, which ScrollTrigger
picks up automatically. This satisfies FR-014 (1.5s transitions).

**Alternatives considered**:

- Drei `ScrollControls`: Rejected — no GSAP timeline integration, limited
  easing control, does not support snap-to-section behavior.
- Raw scroll events + useFrame: Rejected — reinvents what GSAP
  ScrollTrigger already solves, misses scrub smoothing.
- Lenis + GSAP: Considered — Lenis provides smooth scroll normalization.
  Worth adding if default scroll feels jerky. Can layer on top without
  architectural change.

---

## R2: Particle Name Formation Effect

**Decision**: Use a BufferGeometry-based Points system with a custom
ShaderMaterial. Sample target positions from a TextGeometry mesh. Animate
particle positions from random scatter to text positions using GSAP
timeline with `onUpdate` writing to the position BufferAttribute.

**Rationale**:

- TextGeometry from Three.js provides the most reliable position sampling
  for 3D text. Troika (Drei's `<Text>`) renders to SDF — harder to
  extract vertex positions from.
- A custom ShaderMaterial allows per-particle size, color, opacity, and
  smooth interpolation on the GPU. PointsMaterial is too limited for
  cinematic quality.
- GSAP timeline provides precise control over the assembly timing,
  easing, and integration with the overall scene timeline.

**Technique**:

1. Create a `TextGeometry` with the name "Mohammed Saber Mohammed" using
   a loaded font (Syne Bold converted to typeface.json).
2. Sample ~3000–5000 positions from the text mesh vertices using
   `MeshSurfaceSampler` (from three/examples/jsm/math/).
3. Create a BufferGeometry with `position`, `targetPosition`,
   `randomPosition`, `size`, and `progress` attributes.
4. Custom vertex shader interpolates between `randomPosition` and
   `targetPosition` based on `progress` uniform.
5. GSAP tween animates the `progress` uniform from 0 to 1.

**Performance**: 3,000–5,000 particles render well on mid-range GPUs
(GTX 1060 / M1 class). Above 10,000 particles, consider instancing.
The vertex shader does the interpolation (GPU), so CPU load is minimal.
Use `DynamicDrawUsage` hint on BufferAttributes that change per-frame.

**Stagger effect**: Add a per-particle `aDelay` attribute (0.0–1.0).
In the vertex shader, compute per-particle progress as
`clamp((uProgress - aDelay) / (1.0 - aDelay), 0.0, 1.0)` and apply
`smoothstep` for per-particle easing. This creates a wave-like assembly
effect without per-particle GSAP tweens.

**Alternatives considered**:

- Troika Text + position extraction: Rejected — SDF-based rendering
  doesn't expose vertex positions easily. Would need a separate hidden
  TextGeometry anyway.
- Canvas 2D text → pixel sampling: Considered — sample dark pixels from
  a 2D canvas rendering of the text. Simpler but only gives 2D positions
  (flat plane). Acceptable fallback if TextGeometry font loading proves
  problematic.
- Pre-computed positions JSON: Considered — bake text positions at build
  time. Avoids runtime font loading. Good optimization for production but
  adds build complexity. Defer to optimization phase.

---

## R3: WebGL Capability Detection & Fallback Strategy

**Decision**: Use a multi-signal detection approach run client-side during
initial load, behind the loading screen. Check WebGL support first, then
run a brief GPU benchmark. Use the `detect-gpu` library for GPU tier
classification.

**Rationale**:

- `detect-gpu` provides GPU tier classification (0–3) by matching
  `WEBGL_debug_renderer_info` against a benchmark database. Tier 0 = no
  GPU / software renderer, Tier 1 = low-end, Tier 2 = mid-range,
  Tier 3 = high-end.
- A brief benchmark (render 100 frames of a simple scene, measure
  average frame time) catches cases where `detect-gpu` misclassifies
  (e.g., driver issues, thermal throttling on mobile).
- Running detection behind the loading screen avoids flash of wrong
  content.

**Detection flow**:

```
1. Show LoadingScreen (always, immediately — SSR-safe)
2. Client-side mount:
   a. Check WebGLRenderingContext support
      → If no WebGL: set is3DMode=false, render 2D fallback
   b. Run detect-gpu → get GPU tier
      → If tier < 1: set is3DMode=false
   c. Optional: brief fps benchmark (50 frames of rotating cube)
      → If avg fps < 24: set is3DMode=false
3. set isLoading=false → transition to chosen mode
```

**SSR handling**: All detection runs in `useEffect` (client-only). The
loading screen is the SSR-rendered default. This avoids hydration
mismatch — the server always renders the loading screen.

**Package**: `detect-gpu` v5.x (pmndrs collective, ~5KB gzipped). MIT
license, zero peer deps, actively maintained by the same team behind
R3F/drei/zustand. Classifies GPUs by matching `WEBGL_debug_renderer_info`
against ~4,000 benchmarked GPU models. Falls back to internal benchmark
when renderer info is unavailable (Firefox privacy settings).

**Threshold**: Tier ≤ 1 → 2D fallback. Tier ≥ 2 → full 3D. Cache result
in `localStorage` (7-day expiry) to skip detection on repeat visits.

**Alternatives considered**:

- Manual-only detection (no library): Rejected — `detect-gpu` 's
  renderer-info database is hard to replicate and maintain.
- `navigator.hardwareConcurrency` only: Rejected — CPU core count
  doesn't correlate with GPU capability on modern devices.
- User toggle (manual 3D/2D switch): Complementary — add a toggle in the
  UI for users to manually switch, but automatic detection is primary.

---

## R4: Next.js 14 App Router + R3F Integration

**Decision**: The R3F Canvas component is loaded via `next/dynamic` with
`{ ssr: false }`. The root page (`app/page.tsx`) is a Server Component
that renders the loading screen and dynamically imports the Canvas client
component.

**Rationale**:

- Three.js and R3F access `window`, `document`, and WebGL APIs that don't
  exist in Node.js. SSR is impossible for the Canvas.
- `next/dynamic` with `ssr: false` is the established pattern for R3F in
  Next.js App Router projects.
- The loading screen renders immediately from the server (fast FCP), then
  the Canvas mounts client-side.

**Pattern**:

```typescript
// app/page.tsx (Server Component)
import LoadingScreen from '@/components/ui/LoadingScreen';
import dynamic from 'next/dynamic';

const Universe = dynamic(
  () => import('@/components/canvas/Universe'),
  { ssr: false, loading: () => <LoadingScreen /> }
);

export default function Home() {
  return <Universe />;
}
```

Each scene section inside Universe is also dynamically imported for code
splitting:

```typescript
const HeroScene = dynamic(() => import('./HeroScene'));
const TimelineScene = dynamic(() => import('./TimelineScene'));
// etc.
```

---

## R5: Post-Processing Pipeline

**Decision**: Use `@react-three/postprocessing` with EffectComposer for
bloom, depth-of-field, and vignette. Apply selectively — bloom on
emissive objects (sun core, planet glows, skill labels), DOF to blur
background stars when foreground is active.

**Rationale**:

- `@react-three/postprocessing` wraps `postprocessing` (vandeHaar's
  library), which is significantly more performant than Three.js's
  built-in EffectComposer because it merges effects into fewer shader
  passes.
- Selective bloom via `Selection` and `Select` components from
  `@react-three/postprocessing` — only tagged objects get bloom, avoiding
  the common "everything glows" problem.

**Effects configuration**:

- **Bloom**: intensity ~1.5, luminanceThreshold ~0.6, radius ~0.8.
  Applied to: SunCore, planet hover glows, accent-cyan elements.
- **Depth of Field**: bokehScale ~3, focusDistance auto-tracked to
  camera lookAt target. Background stars get mild blur.
- **Vignette**: subtle darkness ~0.3, offset ~0.5. Adds cinematic framing.
- **Chromatic Aberration**: very subtle offset ~0.002. Adds lens realism.

**Performance**: Limit to 2–3 simultaneous effects. Disable DOF on
mobile if performance benchmark is borderline. Use `enabled` prop to
toggle effects based on `prefers-reduced-motion`.

---

## R6: GLSL Shader Strategy

**Decision**: Custom GLSL shaders for the sun core surface and planet
surfaces. Use ShaderMaterial in R3F with uniforms driven by `useFrame`.

**Rationale**:

- The sun core needs a dynamic, animated surface (plasma/fire effect)
  that cannot be achieved with standard materials.
- Planet surfaces benefit from custom shaders for the hover rim-glow
  effect (Fresnel-based edge glow).
- Constitution Article IV S4.5 encourages custom shaders and requires
  documentation comments.

**Shader files** (in `lib/shaders/`):

- `core.frag.glsl` — Sun core plasma effect. Uniforms: `uTime`,
  `uColor1` (#00d4ff), `uColor2` (#7c3aed), `uIntensity`.
  Uses layered simplex noise for organic motion.
- `planet.vert.glsl` + `planet.frag.glsl` — Planet surface with hover
  rim glow. Uniforms: `uBaseColor`, `uRimColor` (#00d4ff), `uRimPower`,
  `uHovered` (0–1 interpolation). Uses Fresnel equation for rim lighting.

---

## R7: Audio Implementation

**Decision**: Use the Web Audio API via a singleton AudioContext manager.
Load a single ambient audio loop (MP3/OGG, ~1–2MB). Control via Zustand
`isAudioEnabled` state. Use `AudioContext.resume()` on user interaction
to comply with browser autoplay policies.

**Rationale**:

- The Web Audio API provides low-level control over playback, volume, and
  fade transitions without requiring a library.
- A single ambient loop keeps the implementation simple and the bundle
  small.
- Browser autoplay policies require `AudioContext.resume()` on a user
  gesture — the unmute toggle button satisfies this requirement.

**Alternatives considered**:

- Howler.js: Rejected — adds ~10KB for functionality we don't need
  (spatial audio, sprite sheets). Web Audio API is sufficient for a
  single loop.
- Multiple context-sensitive tracks: Rejected — overcomplicates the
  implementation for minimal UX benefit. A single ambient loop is
  sufficient for a portfolio site.
