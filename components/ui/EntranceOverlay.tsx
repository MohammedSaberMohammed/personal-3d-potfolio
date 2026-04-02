'use client';

/**
 * EntranceOverlay — 4-phase cinematic boot sequence controller.
 *
 * Phase timeline:
 *   darkness  (0–500ms)    — total blackout
 *   grid      (500–2000ms) — PerspectiveGrid draws in from centre
 *   shapes    (2000–3200ms)— WireframeSculptures glitch-fade in
 *   hud       (3200–3800ms)— HUD elements assemble
 *   complete  (≥3800ms)    — calls onComplete, overlay unmounts
 *
 * If skipAnimation=true OR prefers-reduced-motion: jumps to complete instantly.
 *
 * Per T018 and spec US1 "Site Entrance" requirements.
 */

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type EntrancePhase = 'darkness' | 'grid' | 'shapes' | 'hud' | 'complete';

interface EntranceOverlayProps {
  onComplete: () => void;
  onPhaseChange?: (phase: EntrancePhase) => void;
  skipAnimation?: boolean;
}

const PHASE_DURATIONS: Record<Exclude<EntrancePhase, 'complete'>, number> = {
  darkness: 500,
  grid: 1500, // ends at 2000ms
  shapes: 1200, // ends at 3200ms
  hud: 600, // ends at 3800ms
};

const TOTAL_MS = Object.values(PHASE_DURATIONS).reduce((a, b) => a + b, 0);

export default function EntranceOverlay({
  onComplete,
  onPhaseChange,
  skipAnimation = false,
}: EntranceOverlayProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<EntrancePhase>('darkness');

  const complete = useCallback(() => {
    setPhase('complete');
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    // Skip to complete immediately if requested or accessibility setting active
    if (skipAnimation || prefersReduced) {
      complete();
      return;
    }

    const notify = (p: EntrancePhase) => {
      setPhase(p);
      onPhaseChange?.(p);
    };

    // Phase 1: darkness → grid
    const t1 = setTimeout(() => notify('grid'), PHASE_DURATIONS.darkness);
    // Phase 2: grid → shapes
    const t2 = setTimeout(() => notify('shapes'), PHASE_DURATIONS.darkness + PHASE_DURATIONS.grid);
    // Phase 3: shapes → hud
    const t3 = setTimeout(
      () => notify('hud'),
      PHASE_DURATIONS.darkness + PHASE_DURATIONS.grid + PHASE_DURATIONS.shapes
    );
    // Phase 4: hud → complete
    const t4 = setTimeout(complete, TOTAL_MS);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [skipAnimation, prefersReduced, complete, onPhaseChange]);

  if (phase === 'complete') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="entrance-overlay"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'darkness' ? 1 : 0 }}
        transition={{ duration: 0.5, delay: phase === 'grid' ? 0.3 : 0 }}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 100,
          background: '#000000',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />
    </AnimatePresence>
  );
}
