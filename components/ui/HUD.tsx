'use client';

/**
 * V3 HUD overlay — scroll-driven version.
 * Top-left: Name + title. Top-right: XP bar.
 * Bottom-left: Achievement badges. Bottom-right: Sound toggle.
 * Top: Scroll progress indicator.
 */

import { DistrictLabel } from './DistrictLabel';
import { XPBar } from './XPBar';
import { AchievementBadges } from './AchievementBadges';
import { SoundToggle } from './SoundToggle';
import { ScrollProgressBar } from './ScrollProgressBar';
import { personal } from '@/data/personal';

export function HUD() {
  return (
    <div className="fixed inset-0 pointer-events-none z-10 font-mono text-text-primary">
      {/* Top: Scroll progress bar */}
      <ScrollProgressBar />

      {/* Top-left: Name + title */}
      <div className="absolute top-4 left-4">
        <h1 className="font-orbitron text-sm font-bold tracking-widest text-neon-cyan neon-text-cyan">
          {personal.fullName.toUpperCase()}
        </h1>
        <p className="text-xs text-text-muted mt-0.5">{personal.title}</p>
      </div>

      {/* Top-center: District/section label */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2">
        <DistrictLabel />
      </div>

      {/* Top-right: XP bar */}
      <div className="absolute top-4 right-4">
        <XPBar />
      </div>

      {/* Bottom-left: Achievement badges */}
      <div className="absolute bottom-4 left-4">
        <AchievementBadges />
      </div>

      {/* Bottom-right: Sound toggle */}
      <div className="absolute bottom-4 right-4">
        <SoundToggle />
      </div>
    </div>
  );
}
