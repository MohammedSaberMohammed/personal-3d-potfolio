'use client';

/**
 * Post-processing pipeline.
 * Bloom, Vignette, ChromaticAberration via @react-three/postprocessing.
 * Per research.md R5, constants POST_FX.
 */

import { useMemo } from 'react';
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';
import { POST_FX } from '@/lib/constants';

interface PostFXProps {
  /** Disable heavy effects on low-end devices / prefers-reduced-motion */
  reducedQuality?: boolean;
}

/**
 * PostFX — configures the post-processing pipeline for the scene.
 * Must be a direct child of <Canvas>.
 */
export default function PostFX({ reducedQuality = false }: PostFXProps) {
  // Memoize Vector2 to prevent EffectComposer from reprocessing on every render
  const chromaticOffset = useMemo(
    () =>
      new Vector2(
        reducedQuality ? 0 : POST_FX.CHROMATIC_OFFSET,
        reducedQuality ? 0 : POST_FX.CHROMATIC_OFFSET
      ),
    [reducedQuality]
  );

  return (
    <EffectComposer>
      {/* Bloom — makes emissive objects glow cinematically */}
      <Bloom
        intensity={POST_FX.BLOOM_INTENSITY}
        luminanceThreshold={POST_FX.BLOOM_THRESHOLD}
        luminanceSmoothing={0.9}
        mipmapBlur
      />

      {/* Vignette — cinematic framing */}
      <Vignette
        offset={POST_FX.VIGNETTE_OFFSET}
        darkness={POST_FX.VIGNETTE_DARKNESS}
        blendFunction={BlendFunction.NORMAL}
      />

      {/* Chromatic Aberration — subtle lens realism (zero offset in reduced quality) */}
      <ChromaticAberration offset={chromaticOffset} radialModulation={false} modulationOffset={0} />
    </EffectComposer>
  );
}
