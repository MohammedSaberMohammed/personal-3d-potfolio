'use client';

/**
 * HeaderNav — fixed top navigation bar.
 *
 * - Left: name/logo
 * - Right: section links (desktop) + hamburger (mobile)
 * - Transparent at hero, adds blur/backdrop after scrolling
 * - Active link driven by activeScene from store (set by useSectionObserver)
 * - Click → smooth scroll to section element
 */

import { useEffect, useState } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SECTION_LABELS, type SectionName } from '@/lib/constants';

const NAV_SECTIONS: SectionName[] = ['hero', 'timeline', 'projects', 'skills', 'contact'];

export function HeaderNav() {
  const activeScene = usePortfolioStore((s) => s.activeScene);
  const scrollToSection = usePortfolioStore((s) => s.scrollToSection);
  const setMobileNavOpen = usePortfolioStore((s) => s.setMobileNavOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '1.25rem clamp(1.5rem, 6vw, 4rem)',
        transition: 'background 0.3s, backdrop-filter 0.3s',
        background: scrolled ? 'rgba(0,0,0,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
      }}
    >
      {/* Logo / Name */}
      <button
        onClick={() => scrollToSection('hero')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          fontFamily: 'var(--font-syne)',
          fontSize: '0.9rem',
          fontWeight: 700,
          color: '#ffffff',
          letterSpacing: '-0.01em',
        }}
        aria-label="Go to top"
      >
        MS
      </button>

      {/* Desktop nav links */}
      <nav
        aria-label="Main navigation"
        style={{ display: 'flex', gap: '2.5rem' }}
        className="hidden-mobile"
      >
        {NAV_SECTIONS.map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px 0',
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.7rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: activeScene === section ? '#ffffff' : 'var(--text-muted)',
              transition: 'color 0.2s',
              position: 'relative',
            }}
            aria-current={activeScene === section ? 'page' : undefined}
          >
            {SECTION_LABELS[section]}
            {activeScene === section && (
              <span
                style={{
                  position: 'absolute',
                  bottom: -2,
                  left: 0,
                  right: 0,
                  height: 1,
                  background: '#ffffff',
                }}
              />
            )}
          </button>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileNavOpen(true)}
        className="show-mobile"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '8px',
          color: '#ffffff',
          display: 'none', // controlled by CSS class
        }}
        aria-label="Open menu"
      >
        <svg
          width="22"
          height="16"
          viewBox="0 0 22 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <line x1="0" y1="1" x2="22" y2="1" />
          <line x1="0" y1="8" x2="22" y2="8" />
          <line x1="0" y1="15" x2="22" y2="15" />
        </svg>
      </button>

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
