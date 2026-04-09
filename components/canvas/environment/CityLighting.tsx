'use client';

/**
 * Three-point cyberpunk city lighting.
 * Ambient (soft purple), directional (warm key), rim (neon cyan).
 */

import { THREE_COLORS } from '@/lib/constants';

export function CityLighting() {
  return (
    <>
      {/* Ambient — soft purple fill */}
      <ambientLight color={THREE_COLORS.AMBIENT_DARK} intensity={0.4} />

      {/* Directional key light — warm from above-right */}
      <directionalLight
        color={THREE_COLORS.WARM_KEY}
        intensity={0.3}
        position={[10, 20, 5]}
        castShadow={false}
      />

      {/* Rim light — neon cyan from behind-left */}
      <pointLight
        color={THREE_COLORS.NEON_CYAN}
        intensity={0.6}
        distance={50}
        position={[-15, 8, -10]}
      />

      {/* Magenta accent light from the south */}
      <pointLight
        color={THREE_COLORS.NEON_MAGENTA}
        intensity={0.3}
        distance={40}
        position={[0, 6, -20]}
      />

      {/* Amber accent at Signal Tower */}
      <pointLight
        color={THREE_COLORS.NEON_AMBER}
        intensity={0.4}
        distance={30}
        position={[0, 10, -18]}
      />
    </>
  );
}
