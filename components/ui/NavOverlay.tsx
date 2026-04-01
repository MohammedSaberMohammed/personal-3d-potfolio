/**
 * NavOverlay — floating section navigation.
 * Active section highlight reads from store.activeScene.
 * Click uses GSAP ScrollToPlugin to animate scroll.
 * Per tasks.md T052, research.md R1.
 *
 * No Three.js / R3F imports. Communicates with canvas only via Zustand store.
 */
'use client';

import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollToPlugin from 'gsap/ScrollToPlugin';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import type { SectionName } from '@/lib/constants';

// Register GSAP plugin only in browser
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollToPlugin);
}

// ─── Nav items ────────────────────────────────────────────────────────────────

interface NavItem {
  id: SectionName;
  label: string;
  scrollProgress: number;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'hero', label: 'Origin', scrollProgress: 0 },
  { id: 'timeline', label: 'Timeline', scrollProgress: 0.25 },
  { id: 'projects', label: 'Projects', scrollProgress: 0.5 },
  { id: 'skills', label: 'Skills', scrollProgress: 0.75 },
  { id: 'contact', label: 'Contact', scrollProgress: 1.0 },
];

// ─── Label animation variant ─────────────────────────────────────────────────

const labelVariants = {
  hidden: { opacity: 0, x: -6, pointerEvents: 'none' as const },
  visible: { opacity: 1, x: 0, pointerEvents: 'auto' as const },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

interface NavDotProps {
  item: NavItem;
  isActive: boolean;
  onClick: () => void;
}

function NavDot({ item, isActive, onClick }: NavDotProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      aria-label={`Navigate to ${item.label} section`}
      aria-current={isActive ? 'true' : undefined}
      tabIndex={0}
      whileHover="visible"
      initial="hidden"
      animate="hidden"
      className="group relative flex items-center gap-3 focus:outline-none"
    >
      {/* Dot */}
      <span
        className={[
          'block w-2 h-2 rounded-full transition-all duration-300',
          'focus-visible:ring-2 focus-visible:ring-accent-cyan',
          isActive
            ? 'bg-accent-cyan scale-125 shadow-[0_0_6px_var(--accent-cyan)]'
            : 'bg-text-muted/50',
        ].join(' ')}
        aria-hidden="true"
      />

      {/* Label — visible on hover or when active */}
      <motion.span
        variants={labelVariants}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={[
          'text-xs font-mono whitespace-nowrap select-none',
          isActive ? 'text-text-primary' : 'text-text-muted',
        ].join(' ')}
        aria-hidden="true"
      >
        {item.label}
      </motion.span>

      {/* Active indicator: persistent visible label for active item */}
      {isActive && (
        <motion.span
          layoutId="nav-active-label"
          className="absolute left-5 text-xs font-mono whitespace-nowrap text-text-primary pointer-events-none"
          aria-hidden="true"
        >
          {item.label}
        </motion.span>
      )}
    </motion.button>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Floating left-side navigation dots that highlight the active scene section
 * and scroll to the corresponding position via GSAP on click.
 */
export function NavOverlay() {
  const activeScene = usePortfolioStore((s) => s.activeScene);
  const reducedMotion = useReducedMotion();

  const scrollToSection = (progress: number) => {
    if (typeof window === 'undefined') return;
    const maxScroll = document.body.scrollHeight - window.innerHeight;
    gsap.to(window, {
      scrollTo: { y: progress * maxScroll },
      // Jump instantly when prefers-reduced-motion is active
      duration: reducedMotion ? 0 : 1.5,
      ease: 'power2.inOut',
    });
  };

  return (
    <nav
      aria-label="Portfolio section navigation"
      data-testid="nav-overlay"
      className="fixed left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4 sm:gap-6"
      style={{ position: 'fixed' }}
    >
      {/* Connecting line behind dots */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 3,
          top: 8,
          bottom: 8,
          width: 1,
          background:
            'linear-gradient(to bottom, transparent, rgba(0,212,255,0.15) 20%, rgba(0,212,255,0.15) 80%, transparent)',
          pointerEvents: 'none',
        }}
      />

      {NAV_ITEMS.map((item) => (
        <NavDot
          key={item.id}
          item={item}
          isActive={activeScene === item.id}
          onClick={() => scrollToSection(item.scrollProgress)}
        />
      ))}
    </nav>
  );
}
