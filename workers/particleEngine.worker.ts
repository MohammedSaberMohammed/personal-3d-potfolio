/**
 * Particle Engine Web Worker
 * Off-thread computation for particle position sampling.
 * Per constitution Art III §3.4, tasks.md T031.
 *
 * Messages in:
 *   { type: 'GENERATE_SCATTER',      count, radius }
 *   { type: 'GENERATE_DELAYS',       count }
 *   { type: 'GENERATE_TEXT_TARGETS', count, text, canvasWidth, canvasHeight }
 *
 * Messages out:
 *   { type: 'SCATTER_READY',      positions: Float32Array }
 *   { type: 'DELAYS_READY',       delays:    Float32Array }
 *   { type: 'TEXT_TARGETS_READY', positions: Float32Array }
 */

interface GenerateScatterMessage {
  type: 'GENERATE_SCATTER';
  count: number;
  radius: number;
}

interface GenerateDelaysMessage {
  type: 'GENERATE_DELAYS';
  count: number;
}

interface GenerateTextTargetsMessage {
  type: 'GENERATE_TEXT_TARGETS';
  count: number;
  text: string;
  canvasWidth: number;
  canvasHeight: number;
}

type WorkerMessage = GenerateScatterMessage | GenerateDelaysMessage | GenerateTextTargetsMessage;

self.onmessage = (event: MessageEvent<WorkerMessage>) => {
  const { data } = event;

  switch (data.type) {
    case 'GENERATE_SCATTER': {
      const { count, radius } = data;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        let x, y, z;
        do {
          x = (Math.random() * 2 - 1) * radius;
          y = (Math.random() * 2 - 1) * radius;
          z = (Math.random() * 2 - 1) * radius;
        } while (x * x + y * y + z * z > radius * radius);
        positions[i3] = x;
        positions[i3 + 1] = y;
        positions[i3 + 2] = z;
      }
      self.postMessage({ type: 'SCATTER_READY', positions }, { transfer: [positions.buffer] });
      break;
    }

    case 'GENERATE_DELAYS': {
      const { count } = data;
      const delays = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        delays[i] = Math.pow(Math.random(), 1.5) * 0.7;
      }
      self.postMessage({ type: 'DELAYS_READY', delays }, { transfer: [delays.buffer] });
      break;
    }

    case 'GENERATE_TEXT_TARGETS': {
      const { count, text, canvasWidth, canvasHeight } = data;
      const positions = new Float32Array(count * 3);

      // Rasterize text using OffscreenCanvas (available in modern web workers)
      const litPixels: [number, number][] = [];

      if (typeof OffscreenCanvas !== 'undefined') {
        const canvas = new OffscreenCanvas(canvasWidth, canvasHeight);
        const ctx = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D | null;

        if (ctx) {
          // Black background, white text
          ctx.fillStyle = '#000000';
          ctx.fillRect(0, 0, canvasWidth, canvasHeight);

          // Scale font to fill ~80% of canvas height, centered
          const fontSize = Math.floor(canvasHeight * 0.75);
          ctx.font = `bold ${fontSize}px sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#ffffff';
          ctx.fillText(text, canvasWidth / 2, canvasHeight / 2);

          // Collect lit pixels (red channel > 128 since text is white)
          const imageData = ctx.getImageData(0, 0, canvasWidth, canvasHeight);
          const pixels = imageData.data;
          for (let y = 0; y < canvasHeight; y++) {
            for (let x = 0; x < canvasWidth; x++) {
              if (pixels[(y * canvasWidth + x) * 4] > 128) {
                litPixels.push([x, y]);
              }
            }
          }
        }
      }

      // Fallback: generate a grid pattern if OffscreenCanvas unavailable or text rendered nothing
      if (litPixels.length === 0) {
        const cols = Math.ceil(Math.sqrt(count));
        for (let i = 0; i < count; i++) {
          const col = i % cols;
          const row = Math.floor(i / cols);
          litPixels.push([
            Math.round((col / cols) * canvasWidth),
            Math.round((row / Math.ceil(count / cols)) * canvasHeight),
          ]);
        }
      }

      // Map pixel positions to 3D world space
      // x: [-10, 10] world units across canvas width
      // y: [-2, 2]   world units across canvas height (flipped — canvas y is down)
      // z: small random depth for visual depth
      const worldW = 20;
      const worldH = 5;
      for (let i = 0; i < count; i++) {
        const [px, py] = litPixels[Math.floor(Math.random() * litPixels.length)];
        const i3 = i * 3;
        positions[i3] = (px / canvasWidth) * worldW - worldW / 2 + (Math.random() - 0.5) * 0.15;
        positions[i3 + 1] =
          -(py / canvasHeight) * worldH + worldH / 2 + (Math.random() - 0.5) * 0.15;
        positions[i3 + 2] = (Math.random() - 0.5) * 0.6;
      }

      self.postMessage({ type: 'TEXT_TARGETS_READY', positions }, { transfer: [positions.buffer] });
      break;
    }
  }
};
