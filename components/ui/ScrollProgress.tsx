'use client';

/**
 * ScrollProgress — right-edge journey indicator.
 *
 * A 220px vertical track with:
 *   - Animated cyan fill line (spring-smoothed)
 *   - Section tick dots (glowing when active)
 *   - Section name labels (bright when active, dim otherwise)
 *
 * Purely decorative (aria-hidden). Does not emit events.
 */

import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import type { SectionName } from '@/lib/constants';

const SECTIONS: { id: SectionName; label: string; pct: number }[] = [
  { id: 'hero', label: 'Origin', pct: 0 },
  { id: 'timeline', label: 'Timeline', pct: 25 },
  { id: 'projects', label: 'Projects', pct: 50 },
  { id: 'skills', label: 'Skills', pct: 75 },
  { id: 'contact', label: 'Contact', pct: 100 },
];

export function ScrollProgress() {
  const scrollProgress = usePortfolioStore((s) => s.scrollProgress);
  const activeScene = usePortfolioStore((s) => s.activeScene);

  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 100, damping: 22 });
  const fill = useTransform(spring, (v) => `${v}%`);

  useEffect(() => {
    mv.set(scrollProgress * 100);
  }, [scrollProgress, mv]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        right: '1.5rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        height: 220,
      }}
    >
      {/* Section labels */}
      <div style={{ position: 'relative', height: '100%', width: 64 }}>
        {SECTIONS.map((s) => (
          <div
            key={s.id}
            style={{
              position: 'absolute',
              top: `${s.pct}%`,
              right: 0,
              transform: 'translateY(-50%)',
              textAlign: 'right',
              transition: 'opacity 0.4s',
            }}
          >
            <span
              style={{
                fontFamily: '"JetBrains Mono", "Fira Code", monospace',
                fontSize: '0.5rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: s.id === activeScene ? '#00d4ff' : 'rgba(255,255,255,0.18)',
                transition: 'color 0.5s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Track */}
      <div
        style={{
          position: 'relative',
          width: 1,
          height: '100%',
          background: 'rgba(255,255,255,0.07)',
          flexShrink: 0,
        }}
      >
        {/* Spring-animated fill */}
        <motion.div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: fill,
            background: 'linear-gradient(to bottom, #00d4ff, rgba(0,212,255,0.4))',
            boxShadow: '0 0 6px rgba(0,212,255,0.7)',
          }}
        />

        {/* Section tick dots */}
        {SECTIONS.map((s) => {
          const active = s.id === activeScene;
          return (
            <div
              key={s.id}
              style={{
                position: 'absolute',
                top: `${s.pct}%`,
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: active ? 7 : 4,
                height: active ? 7 : 4,
                borderRadius: '50%',
                background: active ? '#00d4ff' : 'rgba(255,255,255,0.22)',
                boxShadow: active ? '0 0 8px #00d4ff, 0 0 14px rgba(0,212,255,0.4)' : 'none',
                transition: 'all 0.4s ease',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
