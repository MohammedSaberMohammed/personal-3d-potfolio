/**
 * hologram.frag.glsl — Holographic container fragment shader.
 *
 * Per spec:
 * - Corner-bright pulsing stroke: corners at full intensity, midpoints at ~0.3
 * - Glow intensifies as cursor approaches (via uGlowIntensity)
 * - Pulsing at ~2 Hz
 *
 * Uses barycentric-coordinate-like trick via UV coords to identify corners.
 */

uniform float uTime;
uniform float uGlowIntensity;   // 0–1, driven by cursor proximity
uniform vec3  uColor;           // Stroke colour

varying vec2 vUv;

void main() {
  // Compute distance from nearest UV edge corner (0,0), (1,0), (0,1), (1,1)
  float dx = min(vUv.x, 1.0 - vUv.x);
  float dy = min(vUv.y, 1.0 - vUv.y);
  float edgeDist = min(dx, dy); // 0 at edge, 0.5 at center

  // Corner brightness: brightest where both dx and dy are near 0
  float cornerProx = (1.0 - smoothstep(0.0, 0.15, dx)) * (1.0 - smoothstep(0.0, 0.15, dy));
  float edgeGlow   = 1.0 - smoothstep(0.0, 0.02, edgeDist); // 1px edge

  // Pulse
  float pulse = sin(uTime * 2.0) * 0.15 + 0.85;

  // Combine: edge is 0.3 opacity, corners spike to 1.0
  float opacity = edgeGlow * (0.3 + cornerProx * 0.7) * pulse * uGlowIntensity;

  if (opacity < 0.01) discard;

  gl_FragColor = vec4(uColor, opacity);
}
