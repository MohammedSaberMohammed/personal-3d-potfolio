'use client';

/**
 * XP progress bar + level display in the HUD (top-right).
 * Neon amber fill, animated on XP change.
 */

import { motion } from 'framer-motion';
import { useGameStore } from '@/store/useGameStore';
import { getLevelProgress } from '@/data/gamification';

export function XPBar() {
  const xp = useGameStore((s) => s.xp);
  const level = useGameStore((s) => s.level);
  const levelTitle = useGameStore((s) => s.levelTitle);
  const { progress } = getLevelProgress(xp);

  return (
    <div className="flex items-center gap-2">
      <div className="text-right">
        <span className="font-orbitron text-[10px] font-bold text-neon-amber neon-text-amber">
          LV.{level}
        </span>
        <span className="text-[10px] text-text-muted ml-1">{levelTitle}</span>
      </div>
      <div className="w-24 h-2 bg-surface/80 border border-neon-amber/30 rounded-sm overflow-hidden">
        <motion.div
          className="h-full bg-neon-amber"
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          style={{
            boxShadow: '0 0 8px rgba(255, 184, 0, 0.5)',
          }}
        />
      </div>
      <span className="font-mono text-[10px] text-text-muted">{xp}XP</span>
    </div>
  );
}
