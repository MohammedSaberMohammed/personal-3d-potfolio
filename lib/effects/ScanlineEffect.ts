/**
 * ScanlineEffect — custom postprocessing Effect for periodic scanline sweep.
 *
 * Renders a faint 1px horizontal bright bar that sweeps downward over time.
 * Intensity 0.08 to keep it subliminal.
 *
 * Per T047, spec "POST-PROCESSING — Scanline: horizontal 1px light bar sweeps periodically".
 */

import { Effect, BlendFunction } from 'postprocessing';
import * as THREE from 'three';

const fragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    // Static scanline pattern
    float scanline = sin(uv.y * 300.0) * 0.5 + 0.5;
    scanline = smoothstep(0.45, 0.55, scanline) * 0.04;

    // Moving bright sweep bar
    float sweep = mod(uv.y - uTime * 0.15, 1.0);
    float bar = step(1.0 - 0.002, sweep) * uIntensity;

    outputColor = vec4(inputColor.rgb + scanline + bar, inputColor.a);
  }
`;

export class ScanlineEffect extends Effect {
  constructor({ intensity = 0.08 }: { intensity?: number } = {}) {
    super('ScanlineEffect', fragmentShader, {
      blendFunction: BlendFunction.ADD,
      uniforms: new Map<string, THREE.Uniform>([
        ['uTime', new THREE.Uniform(0)],
        ['uIntensity', new THREE.Uniform(intensity)],
      ]),
    });
  }

  update(_renderer: THREE.WebGLRenderer, _inputBuffer: THREE.WebGLRenderTarget, deltaTime: number) {
    const u = this.uniforms.get('uTime');
    if (u) u.value += deltaTime;
  }
}
