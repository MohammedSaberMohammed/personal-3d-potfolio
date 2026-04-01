/**
 * AchievementMarker.tsx
 *
 * Floating 3D marker that displays a quantified achievement metric in world space.
 * Uses drei Float for a gentle bob animation. Communicates nothing to the store —
 * it is a pure display component.
 *
 * Props:
 *   achievement: Achievement — the achievement data (metric + label)
 *   position: [number, number, number] — world-space placement
 *
 * Constitution reference: Art III §3.1 (canvas layer, read-only display),
 * Art IV §4.2 (visual style, accent cyan), Art V §5.5 (evidence-driven metrics).
 */

'use client';

import { Float, Text } from '@react-three/drei';
import type { Achievement } from '@/data/types';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// ─── Component ───────────────────────────────────────────────────────────────

interface AchievementMarkerProps {
  achievement: Achievement;
  position: [number, number, number];
}

export default function AchievementMarker({ achievement, position }: AchievementMarkerProps) {
  const { metric, label } = achievement;
  const reducedMotion = useReducedMotion();

  return (
    <group position={position}>
      {/* Float speed=0 stops animation when prefers-reduced-motion is active */}
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0}
        floatIntensity={reducedMotion ? 0 : 0.3}
      >
        {/* Faint glow sphere behind the text */}
        <mesh>
          <sphereGeometry args={[0.5, 8, 8]} />
          <meshBasicMaterial color="#00d4ff" transparent opacity={0.08} />
        </mesh>

        {/* Metric headline */}
        <Text fontSize={1.0} color="#00d4ff" fontWeight="bold" anchorX="center" anchorY="middle">
          {metric}
        </Text>

        {/* Descriptive label */}
        <Text
          position={[0, -0.7, 0]}
          fontSize={0.35}
          color="#4a6080"
          anchorX="center"
          anchorY="middle"
          maxWidth={4}
          textAlign="center"
        >
          {label}
        </Text>
      </Float>
    </group>
  );
}
