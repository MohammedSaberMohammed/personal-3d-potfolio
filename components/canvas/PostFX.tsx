'use client';

/**
 * PostFX.tsx — Safe post-processing pipeline.
 *
 * Critical: NO mipmapBlur on Bloom — this caused black screens in feature 001.
 * Effects:
 * - Bloom: intensity 0.15, threshold 0.9, NO mipmapBlur
 * - ChromaticAberration: static subtle offset
 * - Vignette: darkness 0.5
 *
 * Reads postFXEnabled from store — unmounts entire EffectComposer when disabled.
 */

import { useRef } from 'react';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { POST_FX } from '@/lib/constants';

export default function PostFX() {
  const postFXEnabled = usePortfolioStore((s) => s.postFXEnabled);
  const offsetRef = useRef(new THREE.Vector2(POST_FX.CHROMATIC_OFFSET, POST_FX.CHROMATIC_OFFSET));

  if (!postFXEnabled) return null;

  return (
    <EffectComposer multisampling={0}>
      {/* Bloom — NO mipmapBlur (causes black screen issue from feature 001) */}
      <Bloom
        intensity={POST_FX.BLOOM_INTENSITY}
        luminanceThreshold={POST_FX.BLOOM_THRESHOLD}
        luminanceSmoothing={POST_FX.BLOOM_SMOOTHING}
        mipmapBlur={false}
      />

      {/* Vignette — subtle cinematic edge darkening */}
      <Vignette
        offset={POST_FX.VIGNETTE_OFFSET}
        darkness={POST_FX.VIGNETTE_DARKNESS}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* Chromatic Aberration — static subtle offset */}
      <ChromaticAberration
        offset={offsetRef.current}
        radialModulation={false}
        modulationOffset={0}
      />
    </EffectComposer>
  );
}
