/*
 * City ground grid shader — neon cyan lines on void black.
 * Uniforms: uTime (float), uColor (vec3), uFadeDistance (float)
 * Creates a cyberpunk ground plane with pulsing grid lines.
 */

precision mediump float;

varying vec2 vUv;
varying vec3 vWorldPos;

uniform float uTime;
uniform vec3 uColor;
uniform float uFadeDistance;

float grid(vec2 p, float spacing, float thickness) {
  vec2 g = abs(fract(p / spacing - 0.5) - 0.5) * spacing;
  float d = min(g.x, g.y);
  return 1.0 - smoothstep(0.0, thickness, d);
}

void main() {
  // Major grid (every 4 units)
  float majorGrid = grid(vWorldPos.xz, 4.0, 0.04);
  // Minor grid (every 1 unit)
  float minorGrid = grid(vWorldPos.xz, 1.0, 0.02);

  // Distance fade
  float dist = length(vWorldPos.xz);
  float fade = 1.0 - smoothstep(uFadeDistance * 0.5, uFadeDistance, dist);

  // Subtle pulse on major lines
  float pulse = 0.85 + 0.15 * sin(uTime * 0.5 + dist * 0.1);

  // Combine grids
  float intensity = majorGrid * 0.8 * pulse + minorGrid * 0.2;
  intensity *= fade;

  vec3 color = uColor * intensity;
  float alpha = intensity * 0.7;

  gl_FragColor = vec4(color, alpha);
}
