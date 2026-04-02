'use client';

/**
 * AchievementsSection — quantified achievement stat cards.
 *
 * Grid of large metric numbers with labels.
 * Scroll-triggered fade-in stagger.
 */

import { motion } from 'framer-motion';
import { achievements } from '@/data/achievements';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const VIEWPORT = { once: true, margin: '-60px' };

export function AchievementsSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="achievements"
      style={{
        padding: 'clamp(4rem, 8vh, 7rem) clamp(1.5rem, 6vw, 6rem)',
      }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.6 }}
        viewport={VIEWPORT}
        style={{ marginBottom: '3rem' }}
      >
        <p
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '0.7rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
            marginBottom: '0.75rem',
          }}
        >
          Impact
        </p>
        <h2
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: '#ffffff',
          }}
        >
          By the Numbers
        </h2>
      </motion.div>

      {/* Stats grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1rem',
          maxWidth: 900,
        }}
      >
        {achievements.map((ach, i) => (
          <motion.div
            key={ach.id}
            initial={{ opacity: 0, y: reduced ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * 0.08 }}
            viewport={VIEWPORT}
            style={{
              padding: '1.5rem',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 6,
              background: 'rgba(0,0,0,0.3)',
            }}
            title={ach.context}
          >
            <p
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(2rem, 4vw, 2.8rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1,
                marginBottom: '0.5rem',
              }}
            >
              {ach.metric}
            </p>
            <p
              style={{
                fontSize: '0.78rem',
                color: 'var(--text-muted)',
                lineHeight: 1.4,
              }}
            >
              {ach.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
