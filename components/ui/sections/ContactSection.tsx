'use client';

/**
 * ContactSection — full-height contact info section.
 *
 * Email, social links, optional CV download.
 * Transparent background — 3D canvas visible through.
 */

import { motion } from 'framer-motion';
import { contactInfo } from '@/data/contact';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const VIEWPORT = { once: true, margin: '-60px' };

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const ICONS: Record<string, React.ReactNode> = {
  github: <GitHubIcon />,
  linkedin: <LinkedInIcon />,
};

export function ContactSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="contact"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 'clamp(5rem, 10vh, 8rem) clamp(1.5rem, 6vw, 6rem)',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.6 }}
        viewport={VIEWPORT}
        style={{ maxWidth: 560 }}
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
          Say hello
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            lineHeight: 0.95,
            marginBottom: '2rem',
          }}
        >
          Get in
          <br />
          Touch
        </h2>

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            marginBottom: '2.5rem',
            lineHeight: 1.6,
          }}
        >
          {contactInfo.location}
        </p>

        {/* Email */}
        <a
          href={`mailto:${contactInfo.email}`}
          style={{
            display: 'inline-block',
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
            fontWeight: 600,
            color: '#ffffff',
            textDecoration: 'none',
            borderBottom: '1px solid rgba(255,255,255,0.3)',
            paddingBottom: '0.2rem',
            marginBottom: '2.5rem',
            letterSpacing: '-0.01em',
          }}
        >
          {contactInfo.email}
        </a>

        {/* Social links */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {contactInfo.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.6rem 1.2rem',
                border: '1px solid rgba(255,255,255,0.15)',
                borderRadius: 4,
                color: 'var(--text-muted)',
                textDecoration: 'none',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-jetbrains-mono)',
                letterSpacing: '0.05em',
                minHeight: 44,
                minWidth: 44,
                transition: 'border-color 0.2s, color 0.2s',
              }}
            >
              {ICONS[link.platform] ?? null}
              {link.label}
            </a>
          ))}
        </div>

        {/* CV download */}
        {contactInfo.resumeUrl && (
          <a
            href={contactInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              padding: '0.7rem 1.8rem',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: 4,
              color: '#ffffff',
              textDecoration: 'none',
              fontSize: '0.8rem',
              fontFamily: 'var(--font-jetbrains-mono)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              minHeight: 44,
            }}
          >
            Download CV ↓
          </a>
        )}
      </motion.div>
    </section>
  );
}
