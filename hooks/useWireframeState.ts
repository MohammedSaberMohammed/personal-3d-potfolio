/**
 * useWireframeState — per-WireframeSculpture interaction state.
 *
 * Local hook (not global store). Each sculpture instance owns its own state.
 * Returns shader uniform values derived from the current interaction mode.
 *
 * Per data-model.md WireframeState entity and contracts/component-interfaces.md.
 */

import { useState, useCallback } from 'react';
import { WIREFRAME } from '@/lib/constants';

type InteractionMode = 'idle' | 'hover' | 'clicked';

interface WireframeStateValues {
  jitterFreq: number;
  jitterAmp: number;
  glowIntensity: number;
}

const MODE_VALUES: Record<InteractionMode, WireframeStateValues> = {
  idle: {
    jitterFreq: WIREFRAME.JITTER_IDLE_HZ,
    jitterAmp: WIREFRAME.JITTER_AMP,
    glowIntensity: 0.3,
  },
  hover: {
    jitterFreq: WIREFRAME.JITTER_HOVER_HZ,
    jitterAmp: WIREFRAME.JITTER_AMP * 2,
    glowIntensity: 0.8,
  },
  clicked: {
    jitterFreq: 0,
    jitterAmp: 0,
    glowIntensity: 1.0,
  },
};

interface UseWireframeStateResult extends WireframeStateValues {
  mode: InteractionMode;
  setMode: (mode: InteractionMode) => void;
}

export function useWireframeState(): UseWireframeStateResult {
  const [mode, setModeState] = useState<InteractionMode>('idle');

  const setMode = useCallback((next: InteractionMode) => {
    setModeState(next);
  }, []);

  return {
    mode,
    setMode,
    ...MODE_VALUES[mode],
  };
}
