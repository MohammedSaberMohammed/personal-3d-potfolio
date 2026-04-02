'use client';

/**
 * MobileNav — full-screen mobile navigation overlay.
 *
 * Triggered by hamburger in HeaderNav.
 * Large vertical section links with slide animation.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { SECTION_LABELS, type SectionName } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const NAV_SECTIONS: SectionName[] = ['hero', 'timeline', 'projects', 'skills', 'contact'];

export function MobileNav() {
  const isOpen = usePortfolioStore((s) => s.isMobileNavOpen);
  const setMobileNavOpen = usePortfolioStore((s) => s.setMobileNavOpen);
  const scrollToSection = usePortfolioStore((s) => s.scrollToSection);
  const reduced = useReducedMotion();

  const handleLink = (section: SectionName) => {
    setMobileNavOpen(false);
    setTimeout(() => scrollToSection(section), 150);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: reduced ? 0 : '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: reduced ? 0 : '100%' }}
          transition={{ duration: reduced ? 0 : 0.35, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 60,
            background: '#000000',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '2rem clamp(1.5rem, 8vw, 4rem)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          {/* Close button */}
          <button
            onClick={() => setMobileNavOpen(false)}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: 'clamp(1.5rem, 6vw, 4rem)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#ffffff',
              padding: '8px',
            }}
            aria-label="Close menu"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <line x1="2" y1="2" x2="18" y2="18" />
              <line x1="18" y1="2" x2="2" y2="18" />
            </svg>
          </button>

          {/* Nav links */}
          <nav aria-label="Mobile navigation">
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.25rem',
              }}
            >
              {NAV_SECTIONS.map((section, i) => (
                <motion.li
                  key={section}
                  initial={{ opacity: 0, x: reduced ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : 0.1 + i * 0.07, duration: reduced ? 0 : 0.35 }}
                >
                  <button
                    onClick={() => handleLink(section)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '0.75rem 0',
                      fontFamily: 'var(--font-syne)',
                      fontSize: 'clamp(2rem, 8vw, 3rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      color: '#ffffff',
                      display: 'block',
                      width: '100%',
                      textAlign: 'left',
                    }}
                  >
                    {SECTION_LABELS[section]}
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
