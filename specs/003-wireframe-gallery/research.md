# Research: 3D Wireframe Gallery Portfolio

**Branch**: `003-wireframe-gallery` | **Date**: 2026-04-02
**Status**: Complete — all NEEDS CLARIFICATION resolved

---

## Decision 1: Wireframe Neon-Line Shader with Hidden-Line Removal

**Decision**: Custom `ShaderMaterial` applied to `EdgesGeometry` (LineSegments). Fragment shader uses `gl_FrontFacing` to apply 20% opacity to back-facing edges and 100% to front-facing. Glow effect achieved via `vDistance` attribute (0 at endpoints → 1 at midpoint), feeding a `smoothstep` for center-bright falloff. Bloom post-processing amplifies the neon effect.

**Rationale**: `EdgesGeometry` extracts clean topology edges (not every triangle edge). `LineBasicMaterial` lacks per-face opacity and glow. Barycentric coordinate trick works on triangle faces, not line primitives. Raw Three.js `gl_FrontFacing` is the cleanest approach for edge-facing detection on LineSegments.

**Alternatives considered**:

- MeshLine library — adds 70KB+ for no benefit over ShaderMaterial
- WireframeGeometry — too many edges (all triangle edges, not just topology)
- Barycentric coordinate trick — works on triangles, not lines; wrong primitive

---

## Decision 2: 24fps Draft Shader (Jitter + Breathing)

**Decision**: CPU-side time quantization (`Math.floor(t * 24) / 24`) passed as a uniform `uQuantizedTime`, combined with sinusoidal breathing (0.5 Hz, ±0.02 units) and hover jitter (5 Hz simplex noise via glsl-noise). Vertex shader applies normal-direction displacement from these uniforms. GSAP drives the hover→click transition (jitter amplitude → 0 instantly on click).

**Rationale**: Quantizing time in CPU (JS) is cleaner and easier to control/tune than in the shader. Separate uniforms for breathing vs jitter allow GSAP to tween them independently. glsl-noise is already available in the dependency tree. Clicked state sets `uJitterAmp = 0.0` → lines perfectly straight.

**Alternatives considered**:

- Fragment shader quantization — doesn't affect vertex positions (wrong stage)
- Texture-based noise — overhead for something Perlin noise in shader handles cleanly
- Morphtargets — pre-baked, cannot respond to real-time jitter frequency

---

## Decision 3: Magnetic Cursor (Vertex Pull)

**Decision**: GPU-side vertex shader displacement. Cursor world-space position passed as `uCursorPos` uniform (updated in `useFrame` from Zustand `mousePosition`). Fragment shader computes `dist = length(position - uCursorPos)` and applies `smoothstep(0.0, 5.0, dist) * 0.1` pull toward cursor along the inverted distance vector.

**Rationale**: EdgesGeometry can have hundreds of vertices; CPU recalculation per frame causes main-thread stutter. GPU vertex shader is O(1) per vertex and runs in parallel. Mouse position is already tracked in the Zustand store (`mousePosition`). Falloff radius of ~5 units gives subtle effect without visual breakage.

**Alternatives considered**:

- CPU vertex mutation + `needsUpdate = true` — main-thread bottleneck at 60fps
- Raycasting to nearest vertex + selective displacement — complex; GPU is simpler

---

## Decision 4: Container Shatter Animation

**Decision**: `InstancedMesh` with 8 small `BoxGeometry` fragments + GSAP timeline. Each fragment is a corner of the holographic box. On shatter trigger, a GSAP timeline drives 8 dummy `Object3D` instances (position, rotation, scale) with staggered outward animation; `instanceMatrix` is updated in `onUpdate` callbacks. Fragments fade out over the final 300ms via opacity uniform.

**Rationale**: One draw call for all 8 fragments. GSAP provides choreographed, deterministic shattering — no physics engine needed. `InstancedMesh.setMatrixAt()` is the standard Three.js API for this pattern. GSAP is already in the stack.

**Alternatives considered**:

- Cannon.js / Rapier physics — overkill, non-deterministic, adds bundle weight
- Individual meshes (8 separate draw calls) — performance regression
- Keyframe animation — less expressive than GSAP ease curves + stagger

---

## Decision 5: Film Grain + Scanline Post-Processing

**Decision**: Two custom Effect classes extending `postprocessing.Effect`. `FilmGrainEffect` samples procedural noise via a hash function in the fragment shader, adds grain amount as uniform. `ScanlineEffect` uses `sin(uv.y * scanlineCount * PI)` modulated by `uTime` for the periodic sweep. Both composed in `EffectComposer` after Bloom and Vignette.

**Rationale**: `postprocessing` v6.39.0 (already installed) provides the `Effect` base class specifically for composable custom effects. Order matters: grain and scanline go after tone-mapping operators (Bloom, Vignette). `BlendFunction.OVERLAY` for grain gives natural look; multiplicative scanline keeps it subtle.

**Alternatives considered**:

- Three.js `ShaderPass` — lower-level; Effect provides better composition API
- Canvas-level CSS filter — only affects DOM element; not composited with WebGL output
- Screen-space texture overlay — requires extra render target; Effect is simpler

---

## Decision 6: 3D Billboarding Text with Stroke-Draw Assembly

**Decision**: drei `Text` (troika-three-text, SDF-based) wrapped in drei `Billboard`. Stroke-draw assembly achieved via a `uRevealProgress` uniform (0→1 animated by GSAP over 500ms) that clips text rendering left-to-right using a `discard` in the shader — characters "plot" in reading order.

**Rationale**: troika-3d-text is the standard for crisp 3D text in R3F. `Billboard` handles camera-facing automatically. SVG + `Html` would break 3D immersion, fight R3F frame timing, and degrade on mobile. `TextGeometry` + morphTargets is heavyweight and can't animate per-stroke.

**Alternatives considered**:

- `Html` + CSS SVG stroke-dashoffset — 2D DOM overlay; breaks perspective; mobile issues
- `TextGeometry` + morphTargets — heavy geometry; can't animate individual strokes
- Canvas texture — complex; troika is purpose-built for this

---

## Decision 7: Leader Lines (Text → Geometry Vertices)

**Decision**: drei `Line` component (wraps THREE.Line2 with `LineMaterial`). `lineWidth={1}` gives consistent 1px width regardless of depth. Points array updated each frame in `useFrame` to track current world positions of both the text anchor and the target vertex (accounting for sculpture jitter displacement).

**Rationale**: `THREE.LineBasicMaterial` line width varies with depth (WebGL limitation). drei `Line` (Line2 with LineMaterial) renders at consistent screen-space width. Simple `points={[start, end]}` API. No z-fighting since lines are thin and have no face normals.

**Alternatives considered**:

- `THREE.LineBasicMaterial` — depth-dependent width; inconsistent appearance
- `TubeGeometry` — heavyweight for thin lines; overkill
- DOM HTML connectors — 2D only; breaks 3D scene

---

## Decision 8: Z-Depth Stacking (Title / Description / Stats)

**Decision**: Explicit Z-position offsets between text layers (minimum 2–5 units apart) combined with `renderOrder` property as a fallback. Each layer in its own `Billboard` component. Title at Z=0 (furthest from camera in orbital depth), description at Z=-5, stats at Z=-10.

**Rationale**: Three.js depth buffer naturally handles draw order based on world Z position. `renderOrder` provides an override when positions overlap. Per-layer `Billboard` ensures independent camera-facing. `depthTest: true` (default) ensures correct occlusion.

**Alternatives considered**:

- `depthWrite: false` for all text — breaks occlusion logic
- Single `Billboard` parent — all children rotate together; separate billboards needed

---

## Decision 9: Virtual Scroll + Inertial Damping + Snap-to-Nearest

**Decision**: Zustand `targetProgress` (event-driven) + Zustand `galleryProgress` (frame-lerped) + `useFrame` lerp at factor 0.06 (heavy inertia). On scroll-stop detection (debounced 300ms), GSAP tweens `targetProgress` to `round(progress * N) / N` with `elastic.out(1.2, 0.3)` ease.

**Rationale**: R3F's `useFrame` is authoritative for frame-rate-locked motion. GSAP is isolated to the discrete snap event only (avoiding frame-timing conflicts). Zustand store bridges DOM events → canvas. The lerp factor 0.06 matches the spec's "lerp 0.05" (slight increase for responsive feel). Debounced stop-detection at 300ms prevents premature snapping during slow scroll.

**Alternatives considered**:

- GSAP for all motion — jitter against `useFrame`; timing conflicts
- Framer Motion — DOM only; doesn't integrate with R3F frame loop
- Smooth Scrollbar library — designed for HTML scroll; this is virtual 3D gallery

---

## Decision 10: Depth of Field Focus Tracking

**Decision**: `@react-three/postprocessing` `DepthOfField` with `target` prop manually updated in `useFrame` to the world position of the nearest/active Specimen Box. Smooth lerp from current `target` to new `target` at 0.1 per frame prevents jarring focus jumps. During dive animation, DOF disabled (set `bokehScale={0}`) so the fly-in is crisp.

**Rationale**: Dynamic focus must follow the active box as the camera moves along the conveyor. Static `focusDistance` would blur the wrong content. Manual tracking via `useFrame` is cheaper than raycasting every frame for a sparse scene (6 boxes on a line). `Autofocus` helper available in postprocessing v2.19+ but manual tracking gives more control during dive/exit transitions.

**Alternatives considered**:

- Static focus distance — wrong content blurred when camera moves
- Per-frame raycasting for focus — unnecessary overhead for predictable box positions
- Disabling DOF — loses cinematic depth cue

---

## Unresolved Items

None. All NEEDS CLARIFICATION items from Technical Context resolved above.
