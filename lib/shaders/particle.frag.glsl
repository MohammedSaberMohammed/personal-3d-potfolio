/*
 * Particle Fragment Shader (Text Formation)
 * ==========================================
 * Colors particles from muted blue (scattered) to bright cyan (assembled).
 *
 * Varyings:
 *   vProgress (float) — per-particle assembly progress [0 = scatter, 1 = assembled]
 */

precision mediump float;
varying float vProgress;

void main() {
  // Circular point shape — discard outside radius
  vec2 center = gl_PointCoord - vec2(0.5);
  float dist = length(center);
  if (dist > 0.5) discard;

  // Soft edge
  float alpha = 1.0 - smoothstep(0.35, 0.5, dist);

  // Color: muted blue when scattered → bright cyan when assembled
  vec3 scatterColor = vec3(0.1, 0.2, 0.4);
  vec3 assembledColor = vec3(0.0, 0.83, 1.0); // accent cyan
  vec3 color = mix(scatterColor, assembledColor, vProgress);

  gl_FragColor = vec4(color, alpha * mix(0.3, 1.0, vProgress));
}
