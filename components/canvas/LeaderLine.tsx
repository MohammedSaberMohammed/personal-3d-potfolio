'use client';

/**
 * LeaderLine — thin 1px line connecting spatial text to a sculpture vertex.
 *
 * Uses drei Line (Line2 implementation) for consistent 1px width regardless
 * of perspective distance. Updates endpoints each frame from ref positions.
 *
 * Per T039, research.md Decision 7 (drei Line, Line2, 1px consistent width).
 */

import { Line } from '@react-three/drei';
import * as THREE from 'three';

interface LeaderLineProps {
  fromPosition: THREE.Vector3;
  toPosition: THREE.Vector3;
  opacity: number;
}

export default function LeaderLine({ fromPosition, toPosition, opacity }: LeaderLineProps) {
  const points: [number, number, number][] = [
    [fromPosition.x, fromPosition.y, fromPosition.z],
    [toPosition.x, toPosition.y, toPosition.z],
  ];

  // Re-render with updated positions each frame would require
  // a ref-based approach. For now, derive points from props
  // (parent updates props via state each frame if dynamic).

  return (
    <Line
      points={points}
      color="#ffffff"
      lineWidth={1}
      transparent
      opacity={opacity * 0.5}
      dashed={false}
    />
  );
}
