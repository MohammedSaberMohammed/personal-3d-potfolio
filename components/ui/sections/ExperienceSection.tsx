'use client';

/**
 * ExperienceSection — vertical timeline of work experience.
 *
 * Scroll-triggered stagger reveal using Framer Motion whileInView.
 * Transparent background — 3D canvas visible through.
 */

import { motion } from 'framer-motion';
import { experience } from '@/data/experience';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { WorkExperience } from '@/data/types';

const VIEWPORT = { once: true, margin: '-80px' };

function formatPeriod(period: WorkExperience['period']): string {
  const fmt = (d: string) => {
    const [y, m] = d.split('-');
    const date = new Date(Number(y), Number(m) - 1);
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };
  return `${fmt(period.start)} — ${period.end === 'present' ? 'Present' : fmt(period.end)}`;
}

export function ExperienceSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="timeline"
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
          Career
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
          Experience
        </h2>
      </motion.div>

      {/* Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0', maxWidth: 720 }}>
        {[...experience].reverse().map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, x: reduced ? 0 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : i * 0.1 }}
            viewport={VIEWPORT}
            style={{
              display: 'grid',
              gridTemplateColumns: '1px 1fr',
              gap: '0 2rem',
              paddingBottom: '3rem',
            }}
          >
            {/* Timeline spine */}
            <div
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: '#ffffff',
                  flexShrink: 0,
                  marginLeft: -3.5,
                  marginTop: 6,
                }}
              />
              {i < experience.length - 1 && (
                <div
                  style={{
                    width: 1,
                    flex: 1,
                    background: 'rgba(255,255,255,0.1)',
                    marginTop: 8,
                  }}
                />
              )}
            </div>

            {/* Content */}
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginBottom: '0.4rem',
                }}
              >
                {formatPeriod(exp.period)}
              </p>

              <h3
                style={{
                  fontFamily: 'var(--font-syne)',
                  fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '0.2rem',
                  lineHeight: 1.2,
                }}
              >
                {exp.role}
              </h3>

              <p
                style={{
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.5)',
                  marginBottom: '1rem',
                }}
              >
                {exp.organization}
              </p>

              <p
                style={{
                  fontSize: '0.875rem',
                  lineHeight: 1.7,
                  color: 'var(--text-muted)',
                  marginBottom: '1rem',
                }}
              >
                {exp.description}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      fontSize: '0.68rem',
                      padding: '2px 8px',
                      borderRadius: 3,
                      border: '1px solid rgba(255,255,255,0.12)',
                      color: 'var(--text-muted)',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
