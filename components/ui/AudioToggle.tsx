/**
 * AudioToggle — mute/unmute ambient audio button.
 * Per tasks.md T063, constitution Art VI §6.1 (keyboard accessible).
 *
 * Reads isAudioEnabled / toggleAudio from Zustand store.
 * Calls useAudio() to manage the Web Audio API singleton.
 * Fixed bottom-right corner, WCAG 2.1 AA compliant.
 */
'use client';

import { motion } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { useAudio } from '@/hooks/useAudio';

// ─── Sub-components ──────────────────────────────────────────────────────────

/** Animated speaker icon that visually indicates audio state. */
function AudioIcon({ enabled }: { enabled: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Speaker body */}
      <path d="M11 5L6 9H2v6h4l5 4V5z" fill="currentColor" />
      {enabled ? (
        <>
          {/* Sound waves when enabled */}
          <path
            d="M15.54 8.46a5 5 0 0 1 0 7.07"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M19.07 4.93a10 10 0 0 1 0 14.14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      ) : (
        /* X mark when muted */
        <>
          <line
            x1="23"
            y1="9"
            x2="17"
            y2="15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="17"
            y1="9"
            x2="23"
            y2="15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </>
      )}
    </svg>
  );
}

// ─── Component ────────────────────────────────────────────────────────────────

/**
 * Fixed bottom-right button that toggles ambient audio on/off.
 * Activating the button is the user gesture that initialises AudioContext.
 */
export function AudioToggle() {
  const isAudioEnabled = usePortfolioStore((s) => s.isAudioEnabled);
  const toggleAudio = usePortfolioStore((s) => s.toggleAudio);

  // Register Web Audio API singleton — reacts to isAudioEnabled changes
  useAudio();

  const ariaLabel = isAudioEnabled ? 'Mute ambient audio' : 'Enable ambient audio';

  return (
    <motion.button
      type="button"
      data-testid="audio-toggle"
      onClick={toggleAudio}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleAudio();
        }
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      aria-label={ariaLabel}
      aria-pressed={isAudioEnabled}
      tabIndex={0}
      className={[
        'fixed bottom-4 right-4 z-50',
        'flex items-center justify-center',
        'w-10 h-10 rounded-full',
        'bg-bg-surface/80 backdrop-blur',
        'border border-white/10',
        'transition-colors duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-bg-deep',
        isAudioEnabled ? 'text-accent-cyan' : 'text-text-muted',
      ].join(' ')}
    >
      <AudioIcon enabled={isAudioEnabled} />
    </motion.button>
  );
}
