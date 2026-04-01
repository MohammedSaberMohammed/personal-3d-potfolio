/**
 * AchievementBadge — compact stat badge displaying a quantified achievement metric.
 * Used in the hero overlay and achievement constellation sections.
 *
 * Renders a metric (large, accent-cyan) above a label (mono, muted).
 * Entrance animation: slides up from y:20, fades in — staggered via `index` prop.
 * Per constitution Art V §5.5 — all metrics must be evidence-driven; data comes from
 * data/achievements.ts and is never fabricated inline.
 */

'use client';

import { motion } from 'framer-motion';
import type { Achievement } from '@/data/types';

// ─── Types ───────────────────────────────────────────────────────────────────

interface AchievementBadgeProps {
  /** The achievement data to display */
  achievement: Achievement;
  /** Optional stagger index — multiplied by 0.1s to delay the entrance animation */
  index?: number;
}

// ─── Component ───────────────────────────────────────────────────────────────

export function AchievementBadge({ achievement, index = 0 }: AchievementBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.6,
        delay: 0.4 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      title={achievement.context}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.3rem',
        padding: '0.875rem 1.25rem',
        background: 'rgba(15, 23, 42, 0.8)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        border: '1px solid rgba(0, 212, 255, 0.2)',
        borderRadius: '0.75rem',
        minWidth: '100px',
        cursor: achievement.context ? 'help' : 'default',
      }}
    >
      {/* Metric */}
      <span
        style={{
          fontFamily: '"Syne", sans-serif',
          fontSize: '1.875rem',
          fontWeight: 800,
          lineHeight: 1,
          color: '#00d4ff',
          letterSpacing: '-0.02em',
        }}
      >
        {achievement.metric}
      </span>

      {/* Label */}
      <span
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.65rem',
          fontWeight: 500,
          lineHeight: 1.4,
          color: '#4a6080',
          textAlign: 'center',
          maxWidth: '120px',
          letterSpacing: '0.01em',
        }}
      >
        {achievement.label}
      </span>
    </motion.div>
  );
}
