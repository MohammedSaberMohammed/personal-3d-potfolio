'use client';

/**
 * V6 pixel-perfect HUD Tech Ring.
 * 7 SVG layers: watermark, outer arcs (CW 14s), dashed ring (CW 25s),
 * inner arcs (CCW 16s), white concentric rings, orbital dots (CCW 30s),
 * center radial glow.
 */

import TypewriterCycle from './TypewriterCycle';

interface HudTechRingProps {
  size?: number;
  color?: string;
  techs?: string[];
}

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const x1 = cx + r * Math.cos(toRad(startDeg));
  const y1 = cy + r * Math.sin(toRad(startDeg));
  const x2 = cx + r * Math.cos(toRad(endDeg));
  const y2 = cy + r * Math.sin(toRad(endDeg));
  const large = endDeg - startDeg > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export default function HudTechRing({
  size = 360,
  color = '#C9A96E',
  techs = [],
}: HudTechRingProps) {
  const cx = size / 2;
  const cy = size / 2;

  // Layer radii as percentages of size/2
  const outerR = size * 0.44;
  const dashedR = size * 0.41;
  const innerR = size * 0.35;
  const ring1R = size * 0.295;
  const ring2R = size * 0.255;
  const ring3R = size * 0.215;

  const rotStyle = (duration: number, reverse = false): React.CSSProperties => ({
    transformBox: 'fill-box',
    transformOrigin: 'center',
    animation: `hudRotate ${duration}s linear infinite ${reverse ? 'reverse' : ''}`,
  });

  return (
    <div style={{ width: size, height: size, position: 'relative', flexShrink: 0 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: 'absolute', inset: 0 }}
        aria-hidden="true"
      >
        {/* Layer 1: Geometric <> watermark */}
        <g opacity={0.06} fill="none" stroke={color} strokeWidth={size * 0.008}>
          <path
            d={`M ${cx - size * 0.12} ${cy - size * 0.05} L ${cx - size * 0.2} ${cy} L ${cx - size * 0.12} ${cy + size * 0.05}`}
          />
          <path
            d={`M ${cx + size * 0.12} ${cy - size * 0.05} L ${cx + size * 0.2} ${cy} L ${cx + size * 0.12} ${cy + size * 0.05}`}
          />
          <line
            x1={cx + size * 0.07}
            y1={cy - size * 0.08}
            x2={cx - size * 0.07}
            y2={cy + size * 0.08}
          />
        </g>

        {/* Layer 7: Center radial glow (rendered first so it's behind text) */}
        <defs>
          <radialGradient id={`centerGlow-${color.replace('#', '')}`} cx="50%" cy="50%" r="18%">
            <stop offset="0%" stopColor={color} stopOpacity={0.15} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle
          cx={cx}
          cy={cy}
          r={size * 0.18}
          fill={`url(#centerGlow-${color.replace('#', '')})`}
        />

        {/* Layer 2: Outer thick arcs (CW 14s) — triple-stroke technique */}
        <g style={rotStyle(14)}>
          {/* Base thick stroke */}
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke={color}
            strokeWidth={size * 0.065}
            opacity={0.75}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke={color}
            strokeWidth={size * 0.065}
            opacity={0.75}
            strokeLinecap="round"
          />
          {/* Middle erase stroke */}
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke="#0F0F10"
            strokeWidth={size * 0.04}
            opacity={0.9}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke="#0F0F10"
            strokeWidth={size * 0.04}
            opacity={0.9}
            strokeLinecap="round"
          />
          {/* Top thin border */}
          <path
            d={arcPath(cx, cy, outerR, 200, 340)}
            fill="none"
            stroke={color}
            strokeWidth={1.5}
            opacity={0.4}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, outerR, 30, 160)}
            fill="none"
            stroke={color}
            strokeWidth={1.5}
            opacity={0.4}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 3: Dashed ring (CW 25s) */}
        <g style={rotStyle(25)}>
          <circle
            cx={cx}
            cy={cy}
            r={dashedR}
            fill="none"
            stroke={color}
            strokeWidth={1.5}
            strokeDasharray="10 7"
            opacity={0.3}
          />
        </g>

        {/* Layer 4: Inner medium arcs (CCW 16s) — double-stroke */}
        <g style={rotStyle(16, true)}>
          {/* Base */}
          <path
            d={arcPath(cx, cy, innerR, 70, 150)}
            fill="none"
            stroke={color}
            strokeWidth={size * 0.045}
            opacity={0.7}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, innerR, 200, 350)}
            fill="none"
            stroke={color}
            strokeWidth={size * 0.045}
            opacity={0.7}
            strokeLinecap="round"
          />
          {/* Erase center */}
          <path
            d={arcPath(cx, cy, innerR, 70, 150)}
            fill="none"
            stroke="#0F0F10"
            strokeWidth={size * 0.025}
            opacity={0.9}
            strokeLinecap="round"
          />
          <path
            d={arcPath(cx, cy, innerR, 200, 350)}
            fill="none"
            stroke="#0F0F10"
            strokeWidth={size * 0.025}
            opacity={0.9}
            strokeLinecap="round"
          />
        </g>

        {/* Layer 5: Three white concentric rings */}
        <circle
          cx={cx}
          cy={cy}
          r={ring1R}
          fill="none"
          stroke="white"
          strokeWidth={0.8}
          opacity={0.18}
        />
        <circle
          cx={cx}
          cy={cy}
          r={ring2R}
          fill="none"
          stroke="white"
          strokeWidth={0.7}
          opacity={0.13}
        />
        <circle
          cx={cx}
          cy={cy}
          r={ring3R}
          fill="none"
          stroke="white"
          strokeWidth={0.5}
          opacity={0.09}
        />

        {/* Layer 6: Orbital dots (CCW 30s) */}
        <g style={rotStyle(30, true)}>
          {/* 3 on outer ring (45°, 155°, 260°) */}
          {[45, 155, 260].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={cx + ring1R * Math.cos(rad)}
                cy={cy + ring1R * Math.sin(rad)}
                r={i === 1 ? 3 : 3.5}
                fill="white"
                opacity={0.7}
              />
            );
          })}
          {/* 2 on middle ring (100°, 310°) */}
          {[100, 310].map((deg, i) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={cx + ring2R * Math.cos(rad)}
                cy={cy + ring2R * Math.sin(rad)}
                r={3}
                fill="white"
                opacity={0.65}
              />
            );
          })}
        </g>
      </svg>

      {/* Center content */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center select-none"
        style={{ gap: size * 0.04 }}
      >
        <span
          className="font-mono font-bold"
          style={{
            fontSize: size * 0.075,
            color,
            textShadow: `0 0 15px ${color}40`,
          }}
        >
          {'</>'}
        </span>
        <div
          className="font-orbitron font-bold"
          style={{
            fontSize: size * 0.072,
            color,
            minHeight: '1.4em',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {techs.length > 0 && <TypewriterCycle words={techs} cursorColor={color} />}
        </div>
        <span
          className="font-mono font-bold"
          style={{
            fontSize: size * 0.075,
            color,
            textShadow: `0 0 15px ${color}40`,
          }}
        >
          {'</>'}
        </span>
      </div>
    </div>
  );
}
