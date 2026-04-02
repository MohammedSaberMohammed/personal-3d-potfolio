/**
 * wireframe.frag.glsl — Neon wireframe fragment shader.
 *
 * Per spec:
 * - Front faces: full opacity
 * - Back faces: 20% opacity (hidden line removal)
 * - Edge glow: brighter at edges, fading toward midpoints
 * - Additive blending creates neon-line look in the dark void
 */

uniform float uGlowIntensity;   // 0.15 ghost, 0.3 idle, 0.8 hover, 1.0 clicked
uniform vec3  uColor;           // Hex color as normalised RGB

varying float vDist;

void main() {
  // Hidden line removal: back faces are dimmed
  float faceMult = gl_FrontFacing ? 1.0 : 0.2;

  // Edge glow: brightest at vertex ends (vDist=1), softest at midpoint (vDist=0)
  float edgeGlow = smoothstep(0.0, 1.0, vDist) * uGlowIntensity + 0.15;

  float alpha = faceMult * clamp(edgeGlow, 0.0, 1.0);

  gl_FragColor = vec4(uColor * (1.0 + edgeGlow * 0.8), alpha);
}
