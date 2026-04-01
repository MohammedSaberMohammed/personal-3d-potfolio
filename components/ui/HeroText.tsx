/**
 * HeroText — 2D overlay component rendered above the Three.js canvas on the hero scene.
 * Displays Mohammed Saber's name, role, tagline, and a scroll hint with staggered
 * Framer Motion entrance animation.
 *
 * Positioning: absolute bottom-left, pointer-events-none.
 * Animation: respects prefers-reduced-motion via useReducedMotion hook.
 * Per constitution Art IV §4.4 — animations must be disabled when reduced motion is preferred.
 */

'use client';

import { motion, useReducedMotion as useFramerReducedMotion } from 'framer-motion';
import { personal } from '@/data/personal';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── Animation constants ────────────────────────────────────────────────────

const STAGGER_DELAY = 0.18;
const ENTRANCE_DELAY = 0.3;
const EASE = [0.16, 1, 0.3, 1] as const;

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: ENTRANCE_DELAY,
      staggerChildren: STAGGER_DELAY,
    },
  },
};

// ─── Component ───────────────────────────────────────────────────────────────

export default function HeroText() {
  const prefersReducedMotion = useReducedMotion();

  const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.9, ease: EASE };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      style={{
        position: 'absolute',
        bottom: '10%',
        left: '6%',
        zIndex: 10,
        pointerEvents: 'none',
        userSelect: 'none',
        maxWidth: '600px',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
      }}
    >
      {/* Eyebrow — role label */}
      <motion.p
        variants={itemVariants}
        transition={transition}
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.75rem',
          fontWeight: 500,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: '#00d4ff',
          margin: 0,
        }}
      >
        {personal.title}
      </motion.p>

      {/* H1 — full name */}
      <motion.h1
        variants={itemVariants}
        transition={transition}
        style={{
          fontFamily: '"Syne", sans-serif',
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          fontWeight: 800,
          lineHeight: 1.05,
          color: '#e2e8f0',
          margin: 0,
          letterSpacing: '-0.02em',
        }}
      >
        {personal.fullName}
      </motion.h1>

      {/* Tagline */}
      <motion.p
        variants={itemVariants}
        transition={transition}
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.925rem',
          lineHeight: 1.65,
          color: '#4a6080',
          margin: 0,
          maxWidth: '540px',
        }}
      >
        {personal.tagline}
      </motion.p>

      {/* Scroll hint */}
      <motion.p
        variants={itemVariants}
        transition={transition}
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.7rem',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: '#4a6080',
          margin: '0.5rem 0 0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            width: '1px',
            height: '24px',
            background: 'linear-gradient(to bottom, #00d4ff, transparent)',
            opacity: 0.5,
          }}
        />
        Scroll to explore the universe
      </motion.p>
    </motion.div>
  );
}
