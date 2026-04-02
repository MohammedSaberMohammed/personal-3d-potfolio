'use client';

/**
 * SkillsSection — skill group grid.
 *
 * Cards per skill group, proficiency indicators per skill.
 * Scroll-triggered stagger reveal.
 */

import { motion } from 'framer-motion';
import { skillGroups } from '@/data/skills';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { Skill } from '@/data/types';

const VIEWPORT = { once: true, margin: '-60px' };

const LEVEL_OPACITY: Record<Skill['level'], number> = {
  master: 1,
  expert: 0.75,
  proficient: 0.5,
  learning: 0.3,
};

export function SkillsSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="skills"
      style={{
        minHeight: '100vh',
        padding: 'clamp(5rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem)',
      }}
    >
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.6 }}
        viewport={VIEWPORT}
        style={{ marginBottom: '4rem' }}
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
          Toolkit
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
          Expertise
        </h2>
      </motion.div>

      {/* Skill groups grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.25rem',
          maxWidth: 1080,
        }}
      >
        {skillGroups.map((group, i) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * 0.07 }}
            viewport={VIEWPORT}
            style={{
              padding: '1.5rem',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: 6,
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: '0.95rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '1rem',
                letterSpacing: '-0.01em',
              }}
            >
              {group.name}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8rem',
                      color: `rgba(226,232,240,${LEVEL_OPACITY[skill.level]})`,
                      lineHeight: 1.3,
                    }}
                  >
                    {skill.name}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontSize: '0.6rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: `rgba(85,85,85,${LEVEL_OPACITY[skill.level] * 1.3})`,
                      flexShrink: 0,
                    }}
                  >
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
