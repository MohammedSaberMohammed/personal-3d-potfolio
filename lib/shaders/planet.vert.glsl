/*
 * Planet Vertex Shader (Standard)
 * ================================
 * Effect: Standard vertex shader for planet geometry.
 * Passes UV, normal, and position to the fragment shader for surface effects.
 *
 * Varyings (to fragment shader):
 *   vUv       (vec2) — UV texture coordinates
 *   vNormal   (vec3) — world-space normal for Fresnel calculation
 *   vPosition (vec3) — view-space position for rim glow direction
 */

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

void main() {
  vUv = uv;
  // Transform normal to world space for correct rim glow
  vNormal = normalize(normalMatrix * normal);
  // View-space position for Fresnel direction
  vPosition = (modelViewMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
