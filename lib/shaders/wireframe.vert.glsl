/**
 * wireframe.vert.glsl — Neon wireframe vertex shader.
 *
 * Applies:
 * - 24fps quantized jitter (cinematic shimmer)
 * - Cursor magnetic pull (GPU-side)
 * - Stroke-draw reveal via uRevealProgress (T037)
 *
 * vDist: distance from vertex to edge midpoint (0 at midpoint, 1 at vertex)
 * Used in fragment shader for edge-glow falloff.
 */

uniform float uTime;
uniform float uQuantizedTime;   // Math.floor(t * 24.0) / 24.0
uniform float uJitterAmp;       // 0 when clicked, 0.02 idle, 0.04 hover
uniform float uJitterFreq;      // 0.5 Hz idle, 5.0 Hz hover, 0 clicked
uniform vec3  uCursorPos;       // World-space cursor position

// Reveal progress for stroke-draw effect (0=hidden, 1=fully drawn)
// T037: used to implement left-to-right text reveal; for geometry, keeps at 1.0
uniform float uRevealProgress;

varying float vDist;

// Simple hash for pseudo-random noise
float hash(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vec3 pos = position;

  // ── 24fps quantized jitter ──────────────────────────────────────────────
  if (uJitterAmp > 0.001) {
    float phase = hash(float(gl_VertexID) * 0.37 + uQuantizedTime * uJitterFreq);
    float jitter = sin(uQuantizedTime * uJitterFreq * 6.2831 + phase) * uJitterAmp;
    pos += normal * jitter;
  }

  // ── Magnetic cursor pull ────────────────────────────────────────────────
  vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
  float dist = distance(worldPos, uCursorPos);
  float pull = smoothstep(5.0, 0.0, dist) * 0.08;
  vec3 toCursor = normalize(uCursorPos - worldPos) * pull;
  pos += (modelMatrix == mat4(1.0) ? toCursor : inverse(mat3(modelMatrix)) * toCursor);

  // ── Edge midpoint distance (for glow falloff) ───────────────────────────
  // Pass normalized UV.x as a proxy for position along edge (0=vertex, 1=midpoint)
  vDist = abs(uv.x - 0.5) * 2.0; // 0 at edge midpoint, 1 at vertex ends

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
