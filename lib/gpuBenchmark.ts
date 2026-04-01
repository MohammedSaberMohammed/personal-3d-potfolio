/**
 * Brief GPU performance benchmark.
 * Renders BENCHMARK_FRAMES frames of a simple rotating cube and measures avg FPS.
 * Used as a secondary check when detect-gpu classification is borderline.
 * Per research.md R3 and lib/constants.ts GPU.BENCHMARK_FRAMES.
 *
 * @returns Average FPS measured during the benchmark, or null if WebGL unavailable
 */
import { TIMING } from '@/lib/constants';

export async function runGPUBenchmark(): Promise<number | null> {
  if (typeof window === 'undefined') return null;

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const rawGl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
  if (!rawGl || !(rawGl instanceof WebGLRenderingContext)) return null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gl = rawGl as WebGLRenderingContext;

  const frameCount = TIMING.BENCHMARK_FRAMES;
  const frameTimes: number[] = [];

  // Simple vertex shader — rotating cube approximated as 2 triangles
  const vsSource = `
    attribute vec2 aPos;
    uniform float uAngle;
    void main() {
      float c = cos(uAngle);
      float s = sin(uAngle);
      vec2 rotated = vec2(aPos.x * c - aPos.y * s, aPos.x * s + aPos.y * c);
      gl_Position = vec4(rotated * 0.5, 0.0, 1.0);
    }
  `;
  const fsSource = `
    precision mediump float;
    void main() { gl_FragColor = vec4(0.0, 0.83, 1.0, 1.0); }
  `;

  function compileShader(type: number, source: string): WebGLShader | null {
    const shader = gl!.createShader(type);
    if (!shader) return null;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      gl!.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  const vertices = new Float32Array([-1, -1, 1, -1, 0, 1]);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const angleLoc = gl.getUniformLocation(program, 'uAngle');

  return new Promise((resolve) => {
    let frame = 0;
    let lastTime = performance.now();

    function renderFrame(now: number) {
      frameTimes.push(now - lastTime);
      lastTime = now;
      gl!.clearColor(0, 0, 0, 1);
      gl!.clear(gl!.COLOR_BUFFER_BIT);
      gl!.uniform1f(angleLoc, frame * 0.1);
      gl!.drawArrays(gl!.TRIANGLES, 0, 3);
      frame++;

      if (frame < frameCount) {
        requestAnimationFrame(renderFrame);
      } else {
        const avgMs = frameTimes.slice(1).reduce((a, b) => a + b, 0) / (frameTimes.length - 1);
        const avgFps = Math.round(1000 / avgMs);
        canvas.remove();
        resolve(avgFps);
      }
    }

    requestAnimationFrame(renderFrame);
  });
}
