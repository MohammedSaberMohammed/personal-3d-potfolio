/**
 * ContactDock — floating contact links dock rendered above the contact scene.
 * Displays email, LinkedIn, and GitHub links sourced from data/personal.ts.
 *
 * Layout: centered horizontal flex row with icon-letter placeholders and link labels.
 * Each link animates on hover (scale 1.1) and is fully keyboard accessible.
 * External links use target="_blank" rel="noopener noreferrer" per security best practices.
 *
 * Styling uses inline styles (not Tailwind) to remain compatible with the canvas overlay layer.
 */

'use client';

import { motion } from 'framer-motion';
import { personal } from '@/data/personal';
import type { SocialLink } from '@/data/types';

// ─── Icon placeholder map ─────────────────────────────────────────────────

const PLATFORM_ABBREV: Record<SocialLink['platform'], string> = {
  github: 'GH',
  linkedin: 'LI',
  email: 'EM',
  twitter: 'TW',
};

const PLATFORM_COLOR: Record<SocialLink['platform'], string> = {
  github: '#e2e8f0',
  linkedin: '#00d4ff',
  email: '#10b981',
  twitter: '#00d4ff',
};

// ─── Sub-component: single link ───────────────────────────────────────────

interface DockLinkProps {
  link: SocialLink;
}

function DockLink({ link }: DockLinkProps) {
  const abbrev = PLATFORM_ABBREV[link.platform];
  const accentColor = PLATFORM_COLOR[link.platform];
  const isEmail = link.platform === 'email';

  return (
    <motion.a
      href={link.url}
      aria-label={link.label}
      tabIndex={0}
      target={isEmail ? undefined : '_blank'}
      rel={isEmail ? undefined : 'noopener noreferrer'}
      whileHover={{ scale: 1.1 }}
      whileFocus={{ scale: 1.05 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.375rem',
        padding: '0.5rem 0.75rem',
        borderRadius: '0.5rem',
        textDecoration: 'none',
        color: '#e2e8f0',
        outline: 'none',
        cursor: 'pointer',
      }}
    >
      {/* Icon placeholder */}
      <span
        aria-hidden="true"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '2.25rem',
          height: '2.25rem',
          borderRadius: '0.5rem',
          background: 'rgba(255, 255, 255, 0.06)',
          border: `1px solid ${accentColor}33`,
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.7rem',
          fontWeight: 700,
          letterSpacing: '0.05em',
          color: accentColor,
        }}
      >
        {abbrev}
      </span>

      {/* Link label */}
      <span
        style={{
          fontFamily: '"JetBrains Mono", "Fira Code", monospace',
          fontSize: '0.6rem',
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#4a6080',
          whiteSpace: 'nowrap',
        }}
      >
        {link.platform}
      </span>
    </motion.a>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────

function DockDivider() {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        width: '1px',
        height: '2rem',
        background: 'rgba(255, 255, 255, 0.08)',
        alignSelf: 'center',
      }}
    />
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function ContactDock() {
  // Filter to the three primary contact links: email, linkedin, github
  const dockLinks = personal.socialLinks.filter((l) =>
    (['email', 'linkedin', 'github'] as SocialLink['platform'][]).includes(l.platform)
  );

  return (
    <motion.nav
      aria-label="Contact links"
      data-testid="contact-dock"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'inline-flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: '0.25rem',
        padding: '0.75rem 2rem',
        background: 'rgba(10, 15, 28, 0.9)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '1rem',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(0, 212, 255, 0.05)',
      }}
    >
      {dockLinks.map((link, i) => (
        <span key={link.platform} style={{ display: 'contents' }}>
          {i > 0 && <DockDivider />}
          <DockLink link={link} />
        </span>
      ))}
    </motion.nav>
  );
}
