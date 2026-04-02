'use client';

/**
 * ProjectsSection — full-width project cards.
 *
 * Each project gets a large card with glassmorphism border.
 * Scroll-triggered stagger reveal using Framer Motion whileInView.
 */

import { motion } from 'framer-motion';
import { projects } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const VIEWPORT = { once: true, margin: '-60px' };

export function ProjectsSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="projects"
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
          Selected work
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
          Projects
        </h2>
      </motion.div>

      {/* Project cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: 860 }}>
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            id={project.slug}
            initial={{ opacity: 0, y: reduced ? 0 : 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.55, delay: reduced ? 0 : i * 0.08 }}
            viewport={VIEWPORT}
            style={{
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderLeft: '2px solid rgba(255,255,255,0.25)',
              borderRadius: '0 6px 6px 0',
              background: 'rgba(0,0,0,0.5)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            {/* Header row */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                marginBottom: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-syne)',
                  fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
                  fontWeight: 700,
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}
              >
                {project.name}
              </h3>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono)',
                    fontSize: '0.7rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    border: '1px solid rgba(255,255,255,0.15)',
                    padding: '4px 12px',
                    borderRadius: 3,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  View ↗
                </a>
              )}
            </div>

            {/* Role */}
            <p
              style={{
                fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.4)',
                marginBottom: '1rem',
                fontStyle: 'italic',
              }}
            >
              {project.role}
            </p>

            {/* Description */}
            <p
              style={{
                fontSize: '0.9rem',
                lineHeight: 1.7,
                color: 'var(--text-muted)',
                marginBottom: '1.25rem',
              }}
            >
              {project.description}
            </p>

            {/* Achievements */}
            {project.achievements.length > 0 && (
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.3rem',
                }}
              >
                {project.achievements.map((a, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: '0.8rem',
                      color: 'rgba(255,255,255,0.55)',
                      paddingLeft: '1rem',
                      position: 'relative',
                      lineHeight: 1.5,
                    }}
                  >
                    <span style={{ position: 'absolute', left: 0, color: 'rgba(255,255,255,0.3)' }}>
                      ›
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            )}

            {/* Tech tags */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontSize: '0.65rem',
                    padding: '2px 8px',
                    borderRadius: 3,
                    border: '1px solid rgba(255,255,255,0.1)',
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-jetbrains-mono)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
