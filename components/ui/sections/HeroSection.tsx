'use client';

/**
 * HeroSection — full-height landing section.
 *
 * 100vh, large Syne typography, staggered entrance animation.
 * Transparent background — 3D canvas visible through.
 */

import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HeroSection() {
  const reduced = useReducedMotion();
  const dur = reduced ? 0 : 0.7;
  const ease = [0.25, 0.46, 0.45, 0.94] as const;

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 clamp(1.5rem, 6vw, 6rem)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: 800 }}>
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: 0, ease }}
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: 'clamp(0.65rem, 1.2vw, 0.8rem)',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '1.25rem',
          }}
        >
          Sr. Frontend Engineer &amp; Tech Lead
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: reduced ? 0 : 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduced ? 0 : 0.12, ease }}
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(3rem, 8vw, 7rem)',
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            marginBottom: '2rem',
          }}
        >
          Mohammed
          <br />
          Saber
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: dur, delay: reduced ? 0 : 0.24, ease }}
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            lineHeight: 1.6,
            color: 'var(--text-muted)',
            maxWidth: 520,
            marginBottom: '3rem',
          }}
        >
          8+ years crafting scalable frontend systems. Currently leading 3 squads at the Ministry of
          Justice, KSA.
        </motion.p>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: dur, delay: reduced ? 0 : 0.4 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
          }}
        >
          <motion.span
            animate={reduced ? {} : { y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ fontSize: '1.1rem' }}
          >
            ↓
          </motion.span>
          Scroll to explore
        </motion.div>
      </div>
    </section>
  );
}
