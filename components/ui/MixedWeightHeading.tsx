'use client';

/**
 * V5/V6 Mixed-weight typography heading.
 *
 * Renders a heading where filler words use a thin weight (300) and keywords
 * use an extra-bold weight (900) with an optional colored neon glow.
 *
 * V6 calls for stacked one-word-per-line variant — set `stacked` to true.
 *
 * Example:
 *   <MixedWeightHeading
 *     stacked
 *     segments={[
 *       { text: 'Which', weight: 300 },
 *       { text: 'Tech', weight: 900, color: '#00F0FF', glow: true },
 *       { text: 'I', weight: 300 },
 *       { text: 'Used', weight: 900, color: '#00FF41', glow: true },
 *     ]}
 *   />
 */

import React from 'react';

interface Segment {
  text: string;
  weight?: 300 | 400 | 700 | 900;
  color?: string;
  glow?: boolean;
}

interface MixedWeightHeadingProps {
  segments: Segment[];
  stacked?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export default function MixedWeightHeading({
  segments,
  stacked = false,
  className = '',
  as: Tag = 'h2',
}: MixedWeightHeadingProps) {
  return (
    <Tag className={`font-orbitron leading-[0.95] ${className}`}>
      {segments.map((seg, i) => {
        const style: React.CSSProperties = {
          fontWeight: seg.weight ?? 300,
          color: seg.color ?? 'currentColor',
        };
        if (seg.glow && seg.color) {
          style.textShadow = `0 0 8px ${seg.color}, 0 0 24px ${seg.color}88, 0 0 48px ${seg.color}44`;
        }
        return (
          <span
            key={`${seg.text}-${i}`}
            style={style}
            className={stacked ? 'block' : 'inline-block mr-3 last:mr-0'}
          >
            {seg.text}
          </span>
        );
      })}
    </Tag>
  );
}
