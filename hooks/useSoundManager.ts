'use client';

/**
 * Howler.js sound manager — ambient loop + SFX sprites.
 * Mute state from useSettingsStore. Sound OFF by default per spec.
 */

import { useEffect, useRef, useCallback } from 'react';
import { Howl } from 'howler';
import { useSettingsStore } from '@/store/useSettingsStore';

const SFX_PATHS: Record<string, string> = {
  terminalHack: '/audio/terminal-hack.mp3',
  levelUp: '/audio/level-up.mp3',
  signalSend: '/audio/signal-send.mp3',
};

let ambientHowl: Howl | null = null;
const sfxCache = new Map<string, Howl>();

export function useSoundManager() {
  const isSoundEnabled = useSettingsStore((s) => s.isSoundEnabled);
  const masterVolume = useSettingsStore((s) => s.masterVolume);
  const initializedRef = useRef(false);

  // Initialize ambient loop on first enable
  useEffect(() => {
    if (!isSoundEnabled) {
      ambientHowl?.pause();
      return;
    }

    if (!ambientHowl) {
      ambientHowl = new Howl({
        src: ['/audio/ambient-cyberpunk.mp3'],
        loop: true,
        volume: masterVolume * 0.3,
        html5: true,
      });
    }

    ambientHowl.volume(masterVolume * 0.3);
    if (!ambientHowl.playing()) {
      ambientHowl.play();
    }
    initializedRef.current = true;
  }, [isSoundEnabled, masterVolume]);

  const playSFX = useCallback(
    (name: string) => {
      if (!isSoundEnabled) return;

      const path = SFX_PATHS[name];
      if (!path) return;

      let howl = sfxCache.get(name);
      if (!howl) {
        howl = new Howl({ src: [path], volume: masterVolume * 0.6 });
        sfxCache.set(name, howl);
      }

      howl.volume(masterVolume * 0.6);
      howl.play();
    },
    [isSoundEnabled, masterVolume]
  );

  return { playSFX };
}
