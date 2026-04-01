/*
 * Planet Fragment Shader (Rim Glow)
 * ===================================
 * Effect: Planet surface with Fresnel-based edge rim glow on hover.
 * The rim glow brightens the silhouette edges of the planet when hovered,
 * providing a clear interactive affordance per constitution Art IV §4.5.
 *
 * Uniforms:
 *   uBaseColor (vec3)  — planet base color (unique per project planet)
 *   uRimColor  (vec3)  — rim glow color (accent cyan #00d4ff)
 *   uRimPower  (float) — Fresnel exponent, controls rim width [1.0 - 5.0]
 *   uHovered   (float) — hover interpolation factor [0.0 = idle, 1.0 = hovered]
 *
 * Varyings (from vertex shader):
 *   vUv       (vec2) — UV coordinates
 *   vNormal   (vec3) — world-space normal
 *   vPosition (vec3) — view-space position
 */

precision mediump float;

uniform vec3 uBaseColor;
uniform vec3 uRimColor;
uniform float uRimPower;
uniform float uHovered;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  // Fresnel rim glow — stronger at grazing angles
  vec3 viewDir = normalize(-vPosition);
  float rimFactor = 1.0 - max(dot(vNormal, viewDir), 0.0);
  float rim = pow(rimFactor, uRimPower);

  // Idle state: subtle base glow; Hovered: full rim glow
  float rimIntensity = mix(0.15, 1.0, uHovered);
  vec3 rimContribution = uRimColor * rim * rimIntensity;

  // Surface color with slight brightness boost on hover
  float surfaceBrightness = mix(1.0, 1.3, uHovered * 0.4);
  vec3 surfaceColor = uBaseColor * surfaceBrightness;

  // Combine surface and rim
  vec3 finalColor = surfaceColor + rimContribution;

  gl_FragColor = vec4(finalColor, 1.0);
}
