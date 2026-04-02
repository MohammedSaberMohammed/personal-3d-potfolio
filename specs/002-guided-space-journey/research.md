# Research: Guided Space Journey Portfolio

**Branch**: `002-guided-space-journey` | **Date**: 2026-04-02

## R1: Section-Snap Scroll vs. Free Scroll in R3F

**Decision**: Replace GSAP ScrollTrigger free-scroll (500vh) with a **hybrid section-snap system** using programmatic scroll interception (wheel/touch events) rather than CSS `scroll-snap-type`.

**Rationale**: CSS `scroll-snap-type: y mandatory` fights with R3F's canvas render loop — the browser's native scroll snap animation doesn't coordinate with GSAP camera transitions, causing jarring visual disconnects where the scroll position "snaps" but the camera is still mid-flight. A programmatic approach intercepts `wheel` and `touchmove` events, debounces them into section increments, and drives camera transitions via GSAP — giving full control over timing and easing.

**Alternatives considered**:

- **CSS scroll-snap-type**: Simpler, but browser-controlled snap timing conflicts with GSAP camera fly-to. Rejected.
- **drei ScrollControls**: Provides scroll-driven camera but doesn't support section snapping or click-to-fly. Rejected.
- **Full page libraries (fullPage.js)**: Heavy dependency, not designed for R3F integration. Rejected.

**Implementation approach**:

- Remove the 500vh `<main>` element entirely. The page is a single viewport (100vh).
- Intercept `wheel` events: accumulate delta, threshold at ±80px → trigger section change.
- Intercept `keydown` events: ArrowDown/PageDown → next section, ArrowUp/PageUp → prev section.
- Intercept `touchstart`/`touchend`: delta Y > 50px → trigger section change.
- Section changes call `store.flyToSection(sectionIndex)` which triggers a GSAP camera timeline.
- Debounce: ignore new section changes while a transition is in-flight (1.2s cooldown).
- CameraRig reads `targetSection` from store, animates camera position + lookAt via GSAP `gsap.to()`.

---

## R2: Spiral Galaxy Shader Technique

**Decision**: Use a **custom GLSL fragment shader on a large plane** with procedural spiral arm generation via polar coordinate math + layered simplex noise.

**Rationale**: Loading an HDR texture for a galaxy backdrop is expensive (2-8MB) and doesn't animate. A procedural shader generates a convincing spiral galaxy with animated dust lanes, arms, and color variation — all at zero texture cost. The shader runs on a single full-screen quad, making it GPU-efficient.

**Alternatives considered**:

- **HDR equirectangular skybox**: Photographic quality but static, heavy (4-8MB), no animation. Rejected.
- **Particle-based galaxy**: Authentic approach but requires 50K+ particles for a convincing spiral, too heavy. Rejected.
- **Static texture on sphere**: Cheap but looks flat, no depth parallax. Rejected.

**Implementation approach**:

- Large plane (400x400 units) positioned at z=-150, facing the camera
- Vertex shader: standard pass-through with UV
- Fragment shader:
  - Convert UV to polar coordinates (r, theta)
  - Apply logarithmic spiral formula: `theta_offset = log(r) * arm_tightness`
  - Generate 2-4 spiral arms using `sin(theta * arms + theta_offset)`
  - Layer simplex3D noise for dust lane variation
  - Color gradient: core (warm white/amber) → arms (soft cyan/violet) → void (transparent)
  - Animate via `uTime` uniform for slow rotation and dust shimmer
- AdditiveBlending, depthWrite: false, transparent: true

---

## R3: Nebula Cloud Rendering

**Decision**: Use **3-5 billboard planes** with a procedural noise-based opacity shader, positioned at various depths around the galaxy.

**Rationale**: Volumetric rendering (ray marching) is too expensive for a portfolio site that needs 30+ fps on mid-range hardware. Billboard planes with noise shaders give a convincing nebula appearance at minimal cost — each is a single draw call.

**Alternatives considered**:

- **Ray-marched volumetrics**: Beautiful but 10-50ms per frame per cloud. Rejected for performance.
- **Particle clouds**: Requires thousands of particles per cloud, many draw calls. Rejected.
- **Static texture billboards**: No animation, looks dead. Rejected.

**Implementation approach**:

- Each nebula cloud is a `<Plane>` with `<Billboard>` from drei (always faces camera)
- Custom fragment shader: layered 2D simplex noise with time-based drift
- Color: warm purple/violet center → cool blue edges → transparent
- Opacity: 0.15-0.25 max (subtle, not overwhelming)
- Positioned at various z-depths (-80 to -120) for parallax during camera movement
- AdditiveBlending for glow effect

---

## R4: Safe Post-Processing Configuration

**Decision**: Reintroduce `@react-three/postprocessing` EffectComposer with **specific safe settings** that avoid the previous black screen issue.

**Rationale**: The black screen in the previous implementation was caused by `mipmapBlur={true}` on the Bloom effect, which creates a mipmap chain that can fail silently on some GPU/driver combinations. Setting `mipmapBlur={false}` (or omitting it) uses a simple gaussian blur instead, which is universally supported.

**Alternatives considered**:

- **No post-processing**: Safe but the site lacks cinematic polish. Rejected — post-processing is essential for Active Theory-level quality.
- **Custom shader-based post-processing**: Full control but requires writing/maintaining a multi-pass render pipeline. Rejected for complexity.

**Implementation approach**:

- `EffectComposer` with `multisampling={0}` (we handle AA in the renderer)
- `Bloom`: `intensity={0.3}`, `luminanceThreshold={0.9}`, `luminanceSmoothing={0.1}`, NO `mipmapBlur`
- `ChromaticAberration`: `offset={[0.0008, 0.0008]}`, animated during transitions
- `Vignette`: `darkness={0.35}`, `offset={0.5}`
- `PerformanceMonitor` from drei: if FPS < 30 for 3 consecutive seconds → disable EffectComposer entirely via a boolean state flag
- Wrap EffectComposer in `{postFXEnabled && <EffectComposer>...}` pattern

---

## R5: Constellation Star Map Rendering

**Decision**: Use **InstancedMesh for stars** + **BufferGeometry lines** for connections, with drei `Text` for labels.

**Rationale**: InstancedMesh renders all stars in a single draw call regardless of count. BufferGeometry lines are rendered in one draw call per constellation. This is far more efficient than individual `<mesh>` elements per skill (which would be 30+ draw calls).

**Alternatives considered**:

- **Individual mesh per star**: Simple but 30+ draw calls for skills alone. Rejected.
- **Points material**: Efficient but circular points can't have glow/custom shapes. Rejected.
- **HTML overlay for everything**: Crisp text but loses 3D depth/parallax. Rejected for immersion.

**Implementation approach**:

- Star positions: Fibonacci sphere distribution within each constellation's region, then offset to form recognizable patterns
- InstancedMesh with `SphereGeometry(0.1, 8, 8)`, emissive material
- Instance color: set per-skill based on group color
- Instance scale: `0.08 + yearsOfExperience * 0.02` (range: 0.08 to 0.28)
- Emissive intensity mapped to proficiency: master=1.0, expert=0.7, proficient=0.4, learning=0.15
- Connection lines: `BufferGeometry` with `LineBasicMaterial`, AdditiveBlending
- Labels: drei `Text` with opacity driven by camera distance (fade in within 15 units)

---

## R6: Camera Transition Effects

**Decision**: Animate `ChromaticAberration.offset` uniform during camera transitions for a "warp speed" feel.

**Rationale**: Active Theory uses post-processing intensity ramps during transitions to create a sense of speed. Chromatic aberration is the cheapest effect to animate (single uniform update) and produces the most visible "cinematic" feel.

**Implementation approach**:

- On transition start: `gsap.to(chromaticRef, { offset: [0.005, 0.005], duration: 0.4, ease: 'power2.in' })`
- On transition end: `gsap.to(chromaticRef, { offset: [0.0008, 0.0008], duration: 0.6, ease: 'power2.out' })`
- Total: 0.4s ramp up + 0.8s hold + 0.6s settle = matches 1.2-1.5s transition window
- CameraRig dispatches a `transitionPhase` flag to the store that PostFX reads

---

## R7: Project Sub-Navigation Within Section

**Decision**: When the Projects section is active, wheel/swipe events cycle through individual planets instead of changing sections. A `planetIndex` state in the store drives per-planet camera positions.

**Rationale**: Treating each project as a stop within the Projects section means the top-level section count stays at 5 (simple nav), but projects get dedicated attention. The camera flies from planet to planet within the section.

**Implementation approach**:

- Store: `activePlanetIndex: number` (0-5 for 6 projects), `flyToPlanet(index)` action
- Camera path: Pre-compute 6 camera positions, one per planet (orbit distance = planetScale \* 3 + 2 units away, same height)
- When `activeScene === 'projects'`, wheel/swipe events call `flyToPlanet(index ± 1)` instead of `flyToSection()`
- When user scrolls past the last planet, transition to the next section (skills)
- When user scrolls before the first planet, transition back to previous section (timeline)
- ProjectPanel (HTML overlay) reads `activePlanetIndex` from store and displays the corresponding project data

---

## R8: Color Palette — Calm & Relaxing

**Decision**: Shift primary accent from electric cyan `#00d4ff` to **softer ocean cyan `#00b4d8`**, add warm amber `#f4a261` as a secondary accent.

**Rationale**: The user explicitly requested "calm and relaxing" over "electric neon." The softer cyan reduces visual aggressiveness while remaining clearly cyan. The warm amber accent (used sparingly for CTAs and highlights) adds warmth that balances the cold space theme, creating a more inviting feel.

**Alternatives considered**:

- **Keep #00d4ff**: User explicitly rejected the electric feel. Rejected.
- **Switch to teal #14b8a6**: Too green, loses the "tech" identity. Rejected.
- **Gradient accents only**: No single accent color breaks visual consistency. Rejected.

**Constitution impact**: Art IV §4.2 specifies `--accent-cyan: #00d4ff`. This is a deliberate evolution — document in Complexity Tracking with justification: "User-directed design evolution for calmer aesthetic."

---

## R9: Instant Particle Name Display

**Decision**: Replace the progressive `uProgress` tween (scatter → text over 2s) with an **instant formation with scale-in**: particles start at their text target positions at scale 0, then scale to 1.0 over 0.8s.

**Rationale**: The user explicitly stated "it shows in one go, not spelling." The scatter-to-text animation implied a spelling effect. Instant formation with a gentle scale-in still provides visual interest while feeling immediate.

**Implementation approach**:

- Remove the scatter → text interpolation from the vertex shader
- Particles start at target text positions immediately
- Use a `uScale` uniform: 0 → 1 over 0.8s with `power2.out` easing
- Apply scale in vertex shader: `gl_PointSize *= uScale`
- Keep the worker-based text rasterization (still needed to generate target positions)
- Add a subtle opacity fade-in: `gl_FragColor.a *= uScale` for a softer appearance
