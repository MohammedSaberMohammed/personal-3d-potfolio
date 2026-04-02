/**
 * FilmGrainEffect — custom postprocessing Effect for analogue film grain.
 *
 * Adds hash-based noise * uGrainAmount (0.15) to each fragment.
 * BlendFunction.ADD so grain brightens without darkening.
 *
 * Per T046, spec "POST-PROCESSING — Film grain: noise overlay on full scene".
 */

import { Effect, BlendFunction } from 'postprocessing';
import * as THREE from 'three';

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uGrainAmount;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    float grain = hash(uv * 100.0 + uTime) * uGrainAmount;
    outputColor = vec4(inputColor.rgb + grain, inputColor.a);
  }
`;

export class FilmGrainEffect extends Effect {
  constructor({ grainAmount = 0.15 }: { grainAmount?: number } = {}) {
    super('FilmGrainEffect', fragmentShader, {
      blendFunction: BlendFunction.ADD,
      uniforms: new Map<string, THREE.Uniform>([
        ['uTime', new THREE.Uniform(0)],
        ['uGrainAmount', new THREE.Uniform(grainAmount)],
      ]),
    });
  }

  update(_renderer: THREE.WebGLRenderer, _inputBuffer: THREE.WebGLRenderTarget, deltaTime: number) {
    const u = this.uniforms.get('uTime');
    if (u) u.value += deltaTime;
  }
}
