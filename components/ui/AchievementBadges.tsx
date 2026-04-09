'use client';

/**
 * Achievement badge row — bottom-left HUD.
 * Shows unlocked badges with tooltips.
 */

import { useGameStore } from '@/store/useGameStore';
import { achievementMap } from '@/data/achievements';

export function AchievementBadges() {
  const unlockedIds = useGameStore((s) => s.achievements);

  if (unlockedIds.length === 0) return null;

  return (
    <div className="flex gap-1.5">
      {unlockedIds.map((id) => {
        const achievement = achievementMap.get(id);
        if (!achievement) return null;
        return (
          <div
            key={id}
            className="glass-panel w-8 h-8 flex items-center justify-center
                       text-base cursor-default group relative"
            title={`${achievement.name}: ${achievement.description}`}
          >
            {achievement.icon}
            {/* Tooltip */}
            <div
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2
                         glass-panel px-2 py-1 text-[10px] text-neon-cyan
                         whitespace-nowrap opacity-0 group-hover:opacity-100
                         transition-opacity pointer-events-none"
            >
              {achievement.name}
            </div>
          </div>
        );
      })}
    </div>
  );
}
