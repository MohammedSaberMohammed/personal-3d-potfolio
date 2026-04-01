'use client';

/**
 * Star field background using @react-three/drei Stars component.
 * Creates the deep space backdrop for The Code Universe.
 * Per constitution Art III §3.1 — Canvas layer only.
 */

import { Stars } from '@react-three/drei';

/**
 * Galaxy component — renders the star field background.
 * Always present in the scene; never unmounts.
 */
export default function Galaxy() {
  return (
    <>
      {/* Main star field — deep background */}
      <Stars radius={200} depth={60} count={5000} factor={4} saturation={0.3} fade speed={0.5} />

      {/* Inner dense cluster — near stars */}
      <Stars radius={80} depth={30} count={1000} factor={2} saturation={0.5} fade speed={0.2} />
    </>
  );
}
