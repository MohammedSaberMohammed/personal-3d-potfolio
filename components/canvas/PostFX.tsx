'use client';

/**
 * PostFX.tsx — Cinematic post-processing pipeline for the Wireframe Gallery.
 *
 * Effects (in order):
 * 1. Bloom (0.4 intensity, luminance-threshold 0.3) — neon glow into void
 * 2. DepthOfField — static bokeh scale; bokeh 0 during dive
 * 3. ChromaticAberration — driven by scroll velocity + exit spike (T050)
 * 4. Vignette — constant dark corners
 * 5. FilmGrainEffect — analogue noise overlay (T046)
 * 6. ScanlineEffect — periodic horizontal sweep bar (T047)
 *
 * Critical: NO mipmapBlur on Bloom — causes black screen (bug from feature 001).
 * PerformanceMonitor in Universe.tsx controls postFXEnabled guard.
 *
 * Per T048–T050, spec POST-PROCESSING section.
 */

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
  wrapEffect,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { POST_FX } from '@/lib/constants';
import { FilmGrainEffect } from '@/lib/effects/FilmGrainEffect';
import { ScanlineEffect } from '@/lib/effects/ScanlineEffect';

// Wrap custom effects for use as JSX
const FilmGrain = wrapEffect(FilmGrainEffect);
const Scanline = wrapEffect(ScanlineEffect);

/** Inner component — runs useFrame inside Canvas context */
function PostFXInner() {
  const chromaticOffsetRef = useRef(
    new THREE.Vector2(POST_FX.CHROMATIC_OFFSET, POST_FX.CHROMATIC_OFFSET)
  );

  // T050: lerp chromatic offset toward velocity-driven + exit-spike target each frame
  useFrame(() => {
    const state = usePortfolioStore.getState();
    const velocity = Math.abs(state.targetProgress - state.galleryProgress);
    const exitBoost = state.chromaticStrength * 0.015;
    const velBoost = velocity * 0.008;
    const target = POST_FX.CHROMATIC_OFFSET + velBoost + exitBoost;
    const current = chromaticOffsetRef.current.x;
    const lerped = current + (target - current) * 0.15;
    chromaticOffsetRef.current.set(lerped, lerped);
  });

  return (
    <EffectComposer multisampling={0}>
      {/* Bloom — NO mipmapBlur (causes black screen issue from feature 001) */}
      <Bloom
        intensity={POST_FX.BLOOM_INTENSITY}
        luminanceThreshold={0.3}
        luminanceSmoothing={POST_FX.BLOOM_SMOOTHING}
        mipmapBlur={false}
      />

      {/* Chromatic Aberration — velocity + exit-spike driven (mutated ref each frame) */}
      <ChromaticAberration
        offset={chromaticOffsetRef.current}
        radialModulation={false}
        modulationOffset={0}
      />

      {/* Vignette — constant dark corners */}
      <Vignette
        offset={POST_FX.VIGNETTE_OFFSET}
        darkness={0.6}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* Film grain — analogue noise overlay */}
      <FilmGrain grainAmount={0.15} />

      {/* Scanline — periodic horizontal bright bar sweep */}
      <Scanline intensity={0.08} />
    </EffectComposer>
  );
}

export default function PostFX() {
  return <PostFXInner />;
}
