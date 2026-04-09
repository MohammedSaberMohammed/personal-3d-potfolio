/**
 * Performance tier detection — multi-signal heuristic.
 * Combines hardwareConcurrency, deviceMemory, screen size, and WebGL info.
 * Per research.md R3 tier mapping table.
 */

export function detectPerformanceTier(): 1 | 2 | 3 | 4 {
  if (typeof window === 'undefined') return 4;

  // Check WebGL support first
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return 4;
  } catch {
    return 4;
  }

  let score = 0;

  // Hardware concurrency (logical cores)
  const cores = navigator.hardwareConcurrency || 2;
  if (cores >= 8) score += 3;
  else if (cores >= 4) score += 2;
  else if (cores >= 2) score += 1;

  // Device memory (GB) — not available in all browsers
  const memory = (navigator as { deviceMemory?: number }).deviceMemory;
  if (memory) {
    if (memory >= 8) score += 3;
    else if (memory >= 4) score += 2;
    else if (memory >= 2) score += 1;
  } else {
    score += 1; // Assume mid-range if unavailable
  }

  // Screen width as a proxy for device class
  const width = window.screen.width * (window.devicePixelRatio || 1);
  if (width >= 2560) score += 2;
  else if (width >= 1440) score += 1;

  // Touch device detection (likely mobile/tablet)
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) score -= 2;

  // Map score to tier
  if (score >= 7) return 1;
  if (score >= 4) return 2;
  if (score >= 1) return 3;
  return 4;
}
