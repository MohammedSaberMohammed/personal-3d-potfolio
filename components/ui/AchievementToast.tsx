'use client';

/**
 * Achievement unlock notification — slides in from top, auto-dismisses after 3s.
 */

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { achievementMap } from '@/data/achievements';
import { TIMING } from '@/lib/constants';

export function AchievementToast() {
  const achievementId = useUIStore((s) => s.showAchievementToast);
  const dismiss = useUIStore((s) => s.dismissAchievement);
  const achievement = achievementId ? achievementMap.get(achievementId) : null;

  useEffect(() => {
    if (!achievementId) return;
    const timer = setTimeout(dismiss, TIMING.ACHIEVEMENT_TOAST_MS);
    return () => clearTimeout(timer);
  }, [achievementId, dismiss]);

  return (
    <AnimatePresence>
      {achievement && (
        <motion.div
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed top-16 left-1/2 -translate-x-1/2 z-40
                     glass-panel px-6 py-3 flex items-center gap-3
                     border border-neon-amber/40"
          style={{ boxShadow: '0 0 20px rgba(255, 184, 0, 0.2)' }}
        >
          <span className="text-2xl">{achievement.icon}</span>
          <div>
            <p className="font-orbitron text-xs font-bold text-neon-amber tracking-wider">
              ACHIEVEMENT UNLOCKED
            </p>
            <p className="text-sm text-text-primary mt-0.5">{achievement.name}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
