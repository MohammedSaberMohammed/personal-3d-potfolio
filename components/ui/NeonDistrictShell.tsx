'use client';

/**
 * V3 Neon District shell — scroll-driven orchestrator.
 * Fixed 3D canvas background + scrollable HTML content sections.
 */

import { useState, useEffect } from 'react';
import { NeonDistrictScene } from '@/components/canvas/NeonDistrictScene';
import { HUD } from './HUD';
import { AchievementToast } from './AchievementToast';
import { LevelUpCelebration } from './LevelUpCelebration';
import LoadingScreen from './LoadingScreen';
import { usePerformanceTier } from '@/hooks/usePerformanceTier';
import { useLocalProgress } from '@/hooks/useLocalProgress';
import { useKonamiCode } from '@/hooks/useKonamiCode';
import { useTimeOfDay } from '@/hooks/useTimeOfDay';

// Lazy import scroll sections to keep initial bundle small
import dynamic from 'next/dynamic';
const ScrollSections = dynamic(() => import('./ScrollSections'), { ssr: false });
const MeshBlobs = dynamic(() => import('./MeshBlobs'), { ssr: false });
const CursorParticles = dynamic(() => import('./CursorParticles'), { ssr: false });
const ZoneFlash = dynamic(() => import('./ZoneFlash'), { ssr: false });

function GameHooks() {
  usePerformanceTier();
  useLocalProgress();
  useKonamiCode();
  useTimeOfDay();
  return null;
}

export default function NeonDistrictShell() {
  const [isReady, setIsReady] = useState(false);
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setSupportsWebGL(false);
    } catch {
      setSupportsWebGL(false);
    }
    const timer = setTimeout(() => setIsReady(true), 800);
    return () => clearTimeout(timer);
  }, []);

  if (!supportsWebGL) {
    return (
      <div className="min-h-screen bg-void text-text-primary flex items-center justify-center">
        <div className="text-center max-w-md px-4">
          <h1 className="font-orbitron text-xl text-neon-cyan neon-text-cyan mb-4">
            NEON DISTRICT
          </h1>
          <p className="font-exo text-sm text-text-muted">
            Your browser does not support WebGL. Please use a modern browser.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <LoadingScreen isComplete={isReady} />
      {isReady && (
        <>
          <GameHooks />
          {/* Layer 1 ambient — never stops (V6 rule) */}
          <div className="ambient-breathing" aria-hidden="true" />
          <MeshBlobs />
          <CursorParticles />
          {/* V4 zone transition flash overlay */}
          <ZoneFlash />
          {/* Fixed 3D canvas background */}
          <NeonDistrictScene />
          {/* Scrollable HTML content on top */}
          <ScrollSections />
          {/* Persistent overlays */}
          <HUD />
          <AchievementToast />
          <LevelUpCelebration />
        </>
      )}
    </>
  );
}
