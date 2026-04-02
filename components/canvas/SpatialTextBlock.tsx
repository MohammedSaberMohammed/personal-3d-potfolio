'use client';

/**
 * SpatialTextBlock — billboarding 3D text with stroke-draw reveal animation.
 *
 * Wraps drei Text in a Billboard group. On mount, GSAP tweens revealProgress
 * from 0→1 over 500ms (left-to-right stroke-draw via uRevealProgress uniform).
 *
 * Note: drei Text renders with a full font atlas and doesn't directly accept
 * custom ShaderMaterial. We approximate the stroke-draw effect using Framer
 * Motion clip-path on a positioned HTML overlay within drei Html, keeping
 * the canvas layer simple while preserving the visual intent.
 *
 * Per T038 and spec "Text assembly: letters plot themselves — strokes draw over 500ms".
 */

import { useEffect, useRef, useState } from 'react';
import { Billboard, Html } from '@react-three/drei';
import { motion } from 'framer-motion';

type DepthLayer = 'title' | 'mid' | 'foreground';

interface SpatialTextBlockProps {
  text: string | string[];
  label?: string;
  position: [number, number, number];
  depthLayer: DepthLayer;
  revealProgress: number;
  onHover: (hovering: boolean) => void;
}

const DEPTH_RENDER_ORDER: Record<DepthLayer, number> = {
  title: 1,
  mid: 2,
  foreground: 3,
};

const DEPTH_SCALE: Record<DepthLayer, number> = {
  title: 1.4,
  mid: 1.0,
  foreground: 0.85,
};

export default function SpatialTextBlock({
  text,
  label,
  position,
  depthLayer,
  revealProgress,
  onHover,
}: SpatialTextBlockProps) {
  const [localReveal, setLocalReveal] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const REVEAL_MS = 500;

  // Animate reveal on mount
  useEffect(() => {
    startRef.current = null;
    const animate = (now: number) => {
      if (startRef.current === null) startRef.current = now;
      const elapsed = now - startRef.current;
      const p = Math.min(1, elapsed / REVEAL_MS);
      setLocalReveal(p);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const lines = Array.isArray(text) ? text : [text];
  const scale = DEPTH_SCALE[depthLayer];

  return (
    <Billboard position={position} follow lockX={false} lockY={false}>
      <Html
        center
        distanceFactor={10}
        occlude={false}
        renderOrder={DEPTH_RENDER_ORDER[depthLayer]}
        style={{ pointerEvents: 'auto' }}
      >
        <motion.div
          onMouseEnter={() => onHover(true)}
          onMouseLeave={() => onHover(false)}
          data-cursor-interactive
          style={{
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
            color: '#F5F5F5',
            maxWidth: `${180 * scale}px`,
            padding: '8px',
            clipPath: `inset(0 ${(1 - localReveal) * 100}% 0 0)`,
            transition: 'opacity 0.2s',
          }}
          animate={{ opacity: revealProgress > 0 ? 1 : 0 }}
        >
          {label && (
            <div
              style={{
                fontSize: `${9 * scale}px`,
                color: '#00F0FF',
                letterSpacing: '0.12em',
                marginBottom: '4px',
                opacity: 0.7,
              }}
            >
              {label}
            </div>
          )}
          {lines.map((line, i) => (
            <div
              key={i}
              style={{
                fontSize: `${depthLayer === 'title' ? 16 : depthLayer === 'mid' ? 11 : 9}px`,
                fontWeight: depthLayer === 'title' ? 900 : 400,
                lineHeight: 1.5,
                letterSpacing: depthLayer === 'title' ? '0.06em' : '0.04em',
                whiteSpace: 'normal',
                textShadow: '0 0 8px rgba(245,245,245,0.3)',
              }}
            >
              {line}
            </div>
          ))}
        </motion.div>
      </Html>
    </Billboard>
  );
}
