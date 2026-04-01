/**
 * useAudio — Web Audio API singleton for ambient space audio.
 * Creates AudioContext on first user gesture, loads and loops audio.
 * Per tasks.md T062, research.md R7.
 *
 * Design principles:
 * - AudioContext is NEVER created on mount — only in response to user action
 *   (store toggle) to comply with browser autoplay policies.
 * - All errors are caught and logged gracefully; the store state is the
 *   source of truth, not Web Audio API state.
 * - Gain ramping (0.5s linear) prevents audio clicks on play/pause.
 */
'use client';

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

// ─── Constants ────────────────────────────────────────────────────────────────

const AUDIO_SRC = '/audio/ambient.mp3';
const GAIN_TARGET_PLAY = 0.7;
const GAIN_TARGET_MUTE = 0;
const GAIN_RAMP_DURATION = 0.5; // seconds

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Manages a Web Audio API singleton for looping ambient audio.
 * Reads isAudioEnabled from the Zustand store and reacts to changes.
 * Returns void — all state lives in the store.
 */
export function useAudio(): void {
  const isAudioEnabled = usePortfolioStore((s) => s.isAudioEnabled);

  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const audioBufferRef = useRef<AudioBuffer | null>(null);
  const isInitializedRef = useRef<boolean>(false);

  useEffect(() => {
    // Guard: do nothing until user has interacted (i.e. toggled audio on)
    if (!isAudioEnabled && !isInitializedRef.current) {
      return;
    }

    if (isAudioEnabled) {
      void initAndPlay();
    } else {
      fadeOut();
    }

    async function initAndPlay(): Promise<void> {
      try {
        // First-time initialisation — create AudioContext only after user gesture
        if (!isInitializedRef.current) {
          const AudioContextClass =
            window.AudioContext ||
            (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

          if (!AudioContextClass) {
            console.warn('[useAudio] Web Audio API not supported in this browser.');
            return;
          }

          const ctx = new AudioContextClass();
          const gainNode = ctx.createGain();
          gainNode.gain.setValueAtTime(0, ctx.currentTime);
          gainNode.connect(ctx.destination);

          audioContextRef.current = ctx;
          gainNodeRef.current = gainNode;

          // Fetch and decode audio only once
          const response = await fetch(AUDIO_SRC);
          if (!response.ok) {
            console.warn(
              `[useAudio] Failed to fetch audio: ${response.status} ${response.statusText}`
            );
            return;
          }
          const arrayBuffer = await response.arrayBuffer();
          audioBufferRef.current = await ctx.decodeAudioData(arrayBuffer);

          isInitializedRef.current = true;
        }

        const ctx = audioContextRef.current;
        const gainNode = gainNodeRef.current;
        const buffer = audioBufferRef.current;

        if (!ctx || !gainNode || !buffer) return;

        // Resume context if suspended (e.g. tab was backgrounded)
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }

        // Stop any existing source before creating a new one
        if (sourceNodeRef.current) {
          try {
            sourceNodeRef.current.stop();
          } catch {
            // Already stopped — ignore
          }
          sourceNodeRef.current.disconnect();
          sourceNodeRef.current = null;
        }

        // Create and start a new looping source node
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.loop = true;
        source.connect(gainNode);
        source.start(0);
        sourceNodeRef.current = source;

        // Fade in
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(
          GAIN_TARGET_PLAY,
          ctx.currentTime + GAIN_RAMP_DURATION
        );
      } catch (error) {
        console.warn('[useAudio] Failed to initialise or play audio:', error);
      }
    }

    function fadeOut(): void {
      const ctx = audioContextRef.current;
      const gainNode = gainNodeRef.current;
      if (!ctx || !gainNode) return;

      try {
        gainNode.gain.cancelScheduledValues(ctx.currentTime);
        gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
        gainNode.gain.linearRampToValueAtTime(
          GAIN_TARGET_MUTE,
          ctx.currentTime + GAIN_RAMP_DURATION
        );
      } catch (error) {
        console.warn('[useAudio] Failed to fade out audio:', error);
      }
    }
  }, [isAudioEnabled]);

  // Cleanup: stop and disconnect on unmount
  useEffect(() => {
    return () => {
      if (sourceNodeRef.current) {
        try {
          sourceNodeRef.current.stop();
        } catch {
          // Already stopped
        }
        sourceNodeRef.current.disconnect();
      }
      if (audioContextRef.current) {
        void audioContextRef.current.close();
      }
    };
  }, []);
}
