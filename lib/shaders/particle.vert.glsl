/*
 * Particle Vertex Shader (Text Formation)
 * =========================================
 * Effect: Interpolates particle positions from random scatter to
 * target text positions. Creates the name assembly animation.
 * Per research.md R2 — Pattern C (single GSAP tween on uProgress uniform).
 *
 * Attributes:
 *   position        (vec3) — current position (random scatter, used as base)
 *   aTargetPosition (vec3) — target position on text surface
 *   aRandomPosition (vec3) — initial random position in space
 *   aSize           (float) — per-particle size multiplier
 *   aDelay          (float) — per-particle stagger delay [0.0 - 1.0]
 *
 * Uniforms:
 *   uProgress (float) — global animation progress [0.0 = scatter, 1.0 = assembled]
 *   uSize     (float) — base particle size in pixels
 *
 * Varyings (to fragment shader):
 *   vProgress (float) — per-particle progress for color/opacity transitions
 */

attribute vec3 aTargetPosition;
attribute vec3 aRandomPosition;
attribute float aSize;
attribute float aDelay;

uniform float uProgress;
uniform float uSize;

varying float vProgress;

void main() {
  // Per-particle progress: staggered wave-like assembly effect
  // Particles with higher aDelay start assembling later
  float perParticleProgress = clamp((uProgress - aDelay) / (1.0 - aDelay + 0.001), 0.0, 1.0);

  // Smoothstep easing for per-particle motion
  float easedProgress = smoothstep(0.0, 1.0, perParticleProgress);
  vProgress = easedProgress;

  // Lerp from random scatter position to text target position
  vec3 pos = mix(aRandomPosition, aTargetPosition, easedProgress);

  // Transform to clip space
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  // Size attenuation: particles appear smaller when far from camera
  // Final size blends between small (scattered) and intended size (assembled)
  float sizeMultiplier = mix(0.3, 1.0, easedProgress);
  gl_PointSize = uSize * aSize * sizeMultiplier * (300.0 / -mvPosition.z);
}
