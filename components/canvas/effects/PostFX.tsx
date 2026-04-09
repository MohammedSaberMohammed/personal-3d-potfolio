'use client';

/**
 * Post-processing effects — Bloom, ChromaticAberration, Vignette, Noise.
 * Tier 1: all effects. Tier 2: bloom only. Tier 3-4: none.
 */

import {
  EffectComposer,
  Bloom,
  Vignette,
  ChromaticAberration,
  Noise,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';
import { useSettingsStore } from '@/store/useSettingsStore';
import { POST_FX, TIER_CONFIGS } from '@/lib/constants';

function FullPostFX() {
  return (
    <EffectComposer>
      <Bloom
        intensity={POST_FX.BLOOM_INTENSITY}
        luminanceThreshold={POST_FX.BLOOM_THRESHOLD}
        luminanceSmoothing={POST_FX.BLOOM_SMOOTHING}
        mipmapBlur
      />
      <ChromaticAberration
        offset={new Vector2(POST_FX.CHROMATIC_OFFSET, POST_FX.CHROMATIC_OFFSET)}
        blendFunction={BlendFunction.NORMAL}
        radialModulation={false}
        modulationOffset={0}
      />
      <Vignette
        darkness={POST_FX.VIGNETTE_DARKNESS}
        offset={POST_FX.VIGNETTE_OFFSET}
        blendFunction={BlendFunction.NORMAL}
      />
      <Noise premultiply blendFunction={BlendFunction.ADD} opacity={POST_FX.NOISE_OPACITY} />
    </EffectComposer>
  );
}

function BloomOnlyPostFX() {
  return (
    <EffectComposer>
      <Bloom
        intensity={POST_FX.BLOOM_INTENSITY * 0.7}
        luminanceThreshold={POST_FX.BLOOM_THRESHOLD}
        luminanceSmoothing={POST_FX.BLOOM_SMOOTHING}
        mipmapBlur
      />
    </EffectComposer>
  );
}

export function PostFX() {
  const tier = useSettingsStore((s) => s.performanceTier);
  const config = TIER_CONFIGS[tier];

  if (!config.postProcessing) return null;
  if (config.bloomOnly) return <BloomOnlyPostFX />;
  return <FullPostFX />;
}
