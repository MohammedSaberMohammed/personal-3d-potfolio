/*
 * Sun Core Plasma Effect
 * ======================
 * Effect: Animated plasma/fire surface for the central identity orb.
 * Uses layered simplex noise to create organic, living motion.
 *
 * Uniforms:
 *   uTime      (float) — elapsed time in seconds, drives animation
 *   uColor1    (vec3)  — primary color (#00d4ff accent cyan)
 *   uColor2    (vec3)  — secondary color (#7c3aed accent violet)
 *   uIntensity (float) — overall brightness multiplier [0.5 - 2.0]
 *
 * Varyings (from vertex shader):
 *   vUv        (vec2)  — UV coordinates [0,1]
 *   vNormal    (vec3)  — world normal for edge glow
 *   vPosition  (vec3)  — world position for noise sampling
 */

precision highp float;

uniform float uTime;
uniform vec3 uColor1;
uniform vec3 uColor2;
uniform float uIntensity;

varying vec2 vUv;
varying vec3 vNormal;
varying vec3 vPosition;

// ─── Simplex Noise (2D) ─────────────────────────────────────────────────────
// Classic simplex noise implementation for organic plasma effect

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

// ─── Main ────────────────────────────────────────────────────────────────────

void main() {
  vec2 uv = vUv * 2.0 - 1.0; // remap to [-1, 1]

  // Layered noise for plasma turbulence
  float t = uTime * 0.4;
  float n1 = snoise(uv * 3.0 + vec2(t * 0.7, t * 0.5));
  float n2 = snoise(uv * 6.0 + vec2(-t * 0.4, t * 0.8) + vec2(n1 * 0.5));
  float n3 = snoise(uv * 12.0 + vec2(t * 0.3, -t * 0.6) + vec2(n2 * 0.3));

  // Combine noise layers with different weights
  float plasma = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
  plasma = plasma * 0.5 + 0.5; // remap to [0, 1]

  // Color mix between primary and secondary accent colors
  vec3 color = mix(uColor2, uColor1, plasma);

  // Edge glow — Fresnel-like effect using normal facing camera
  vec3 viewDir = normalize(-vPosition);
  float rim = 1.0 - max(dot(vNormal, viewDir), 0.0);
  rim = pow(rim, 2.5);

  // Add rim glow
  color += uColor1 * rim * 0.8;

  // Pulse — gentle brightness oscillation
  float pulse = 0.9 + 0.1 * sin(uTime * 1.2);

  gl_FragColor = vec4(color * uIntensity * pulse, 1.0);
}
