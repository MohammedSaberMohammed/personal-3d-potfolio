'use client';

/**
 * Level-up celebration overlay — full-screen animation on level change.
 * Shows new level title, auto-dismisses after 2.5s.
 */

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { LEVEL_TITLES, TIMING } from '@/lib/constants';

export function LevelUpCelebration() {
  const showLevel = useUIStore((s) => s.showLevelUp);
  const dismiss = useUIStore((s) => s.dismissLevelUp);

  useEffect(() => {
    if (showLevel === null) return;
    const timer = setTimeout(dismiss, TIMING.LEVEL_UP_MS);
    return () => clearTimeout(timer);
  }, [showLevel, dismiss]);

  const title = showLevel !== null ? LEVEL_TITLES[showLevel - 1] : '';

  return (
    <AnimatePresence>
      {showLevel !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-40 flex items-center justify-center pointer-events-none"
        >
          {/* Background flash */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.15, 0] }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0 bg-neon-amber"
          />

          {/* Level text */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.5, 1.2, 1], opacity: [0, 1, 1] }}
            exit={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="text-center"
          >
            <p className="font-mono text-sm text-neon-amber tracking-[0.3em] neon-text-amber">
              LEVEL UP
            </p>
            <h2 className="font-orbitron text-4xl md:text-6xl font-black text-white mt-2 tracking-wider">
              LV.{showLevel}
            </h2>
            <p className="font-orbitron text-lg text-neon-cyan neon-text-cyan mt-2 tracking-[0.2em]">
              {title?.toUpperCase()}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
