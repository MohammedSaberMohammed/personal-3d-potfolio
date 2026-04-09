'use client';

/**
 * V6 HUD Tech Ring — pixel-perfect 7-layer Saad-style HUD frame.
 *
 * Layer order (back → front):
 *   1. Background watermark — geometric "<>" chevron + slash SVG paths
 *   2. Outer thick arcs (CW 14s) — two asymmetric ~145° arcs, triple-stroke track look
 *   3. Dashed ring (CW 25s) — full circle, dashed
 *   4. Inner medium arcs (CCW 16s) — asymmetric ~80° + ~150°, double-stroke
 *   5. 3 white concentric rings at 29.5% / 25.5% / 21.5% radii
 *   6. 5 orbital dots (CCW 30s) — 3 outer + 2 middle
 *   7. Center radial glow
 *
 * Center accepts arbitrary children — typically a TypewriterCycle.
 *
 * Each rotating layer uses transform-box: fill-box so it spins around the
 * geometric center of the SVG.
 */

import React from 'react';

interface HudFrameProps {
  size?: number;
  /** Primary color for arcs/rings/glow. Defaults to neon green. */
  color?: string;
  /** Center content (typically TypewriterCycle, label, or icon). */
  children?: React.ReactNode;
  className?: string;
}

/** Build SVG arc path. Angles in degrees, 0° = right, clockwise. */
function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const start = (startDeg * Math.PI) / 180;
  const end = (endDeg * Math.PI) / 180;
  const x1 = cx + r * Math.cos(start);
  const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);
  const y2 = cy + r * Math.sin(end);
  const sweep = endDeg - startDeg;
  const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
  const sweepFlag = sweep > 0 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} ${sweepFlag} ${x2} ${y2}`;
}

export default function HudFrame({
  size = 320,
  color = '#00FF41',
  children,
  className = '',
}: HudFrameProps) {
  const cx = size / 2;
  const cy = size / 2;
  const outerR = size * 0.46;
  const innerR = size * 0.36;
  const dashedR = size * 0.41;

  // Triple-stroke widths (Layer 2 — outer thick arcs)
  const outerBaseW = size * 0.065;
  const outerMidW = size * 0.04;
  const outerTopW = 1.5;

  // Double-stroke widths (Layer 4 — inner medium arcs)
  const innerBaseW = size * 0.045;
  const innerMidW = size * 0.025;

  const ring1R = size * 0.295;
  const ring2R = size * 0.255;
  const ring3R = size * 0.215;

  // Orbital dot positions (angle in degrees, radius in px)
  const dots: { a: number; r: number; size: number; opacity: number }[] = [
    { a: 45, r: ring1R, size: 3.5, opacity: 0.8 },
    { a: 155, r: ring1R, size: 3, opacity: 0.7 },
    { a: 260, r: ring1R, size: 3.5, opacity: 0.75 },
    { a: 100, r: ring2R, size: 3, opacity: 0.65 },
    { a: 310, r: ring2R, size: 3, opacity: 0.7 },
  ];

  return (
    <div
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="hudCenterGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="60%" stopColor={color} stopOpacity="0.04" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Layer 1 — Background watermark: chevron + slash */}
        <g opacity="0.06" stroke={color} fill="none" strokeWidth={size * 0.012}>
          {/* Left chevron < */}
          <path
            d={`M ${cx - size * 0.18} ${cy - size * 0.13} L ${cx - size * 0.27} ${cy} L ${
              cx - size * 0.18
            } ${cy + size * 0.13}`}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right chevron > */}
          <path
            d={`M ${cx + size * 0.18} ${cy - size * 0.13} L ${cx + size * 0.27} ${cy} L ${
              cx + size * 0.18
            } ${cy + size * 0.13}`}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Diagonal slash / */}
          <path
            d={`M ${cx - size * 0.07} ${cy + size * 0.16} L ${cx + size * 0.07} ${cy - size * 0.16}`}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 2 — Outer thick arcs (CW 14s) — triple-stroke technique */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'hudRotate 14s linear infinite',
          }}
        >
          {/* Arc A: 200° → 340° (~140°) */}
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke={color}
            strokeOpacity="0.75"
            strokeWidth={outerBaseW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke="#000814"
            strokeOpacity="0.9"
            strokeWidth={outerMidW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke={color}
            strokeOpacity="0.4"
            strokeWidth={outerTopW}
            strokeLinecap="round"
          />

          {/* Arc B: 30° → 160° (~130°), asymmetric */}
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke={color}
            strokeOpacity="0.75"
            strokeWidth={outerBaseW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke="#000814"
            strokeOpacity="0.9"
            strokeWidth={outerMidW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke={color}
            strokeOpacity="0.4"
            strokeWidth={outerTopW}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 3 — Dashed ring (CW 25s) */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'hudRotate 25s linear infinite',
          }}
        >
          <circle
            cx={cx}
            cy={cy}
            r={dashedR}
            fill="none"
            stroke={color}
            strokeOpacity="0.3"
            strokeWidth="1.5"
            strokeDasharray="10 7"
          />
        </g>

        {/* Layer 4 — Inner medium arcs (CCW 16s) — double-stroke, asymmetric */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'hudRotate 16s linear infinite reverse',
          }}
        >
          {/* Arc A: short ~80° */}
          <path
            d={arcPath(cx, cy, innerR, 70, 150)}
            fill="none"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth={innerBaseW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, innerR, 70, 150)}
            fill="none"
            stroke="#000814"
            strokeOpacity="0.9"
            strokeWidth={innerMidW}
            strokeLinecap="round"
          />

          {/* Arc B: long ~150° */}
          <path
            d={arcPath(cx, cy, innerR, 200, 350)}
            fill="none"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth={innerBaseW}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, innerR, 200, 350)}
            fill="none"
            stroke="#000814"
            strokeOpacity="0.9"
            strokeWidth={innerMidW}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 5 — White concentric rings */}
        <circle
          cx={cx}
          cy={cy}
          r={ring1R}
          fill="none"
          stroke="white"
          strokeOpacity="0.18"
          strokeWidth="0.8"
        />
        <circle
          cx={cx}
          cy={cy}
          r={ring2R}
          fill="none"
          stroke="white"
          strokeOpacity="0.13"
          strokeWidth="0.7"
        />
        <circle
          cx={cx}
          cy={cy}
          r={ring3R}
          fill="none"
          stroke="white"
          strokeOpacity="0.09"
          strokeWidth="0.5"
        />

        {/* Layer 6 — Orbital dots (CCW 30s) */}
        <g
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'hudRotate 30s linear infinite reverse',
          }}
        >
          {dots.map((d, i) => {
            const a = (d.a * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={cx + d.r * Math.cos(a)}
                cy={cy + d.r * Math.sin(a)}
                r={d.size}
                fill="white"
                fillOpacity={d.opacity}
              />
            );
          })}
        </g>

        {/* Layer 7 — Center radial glow */}
        <circle cx={cx} cy={cy} r={size * 0.18} fill="url(#hudCenterGlow)" />
      </svg>

      {/* Center content slot — typewriter, label, etc. */}
      {children && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ color }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
