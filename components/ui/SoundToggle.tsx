'use client';

/**
 * Sound on/off toggle — bottom-right HUD.
 * Sound defaults to OFF per spec.
 */

import { useSettingsStore } from '@/store/useSettingsStore';

export function SoundToggle() {
  const isEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const toggle = useSettingsStore((s) => s.toggleSound);

  return (
    <button
      onClick={toggle}
      className="pointer-events-auto text-[10px] font-mono text-text-muted
                 hover:text-neon-cyan transition-colors"
      title={isEnabled ? 'Mute sound' : 'Enable sound'}
    >
      {isEnabled ? '\u{1F50A}' : '\u{1F507}'}
    </button>
  );
}
