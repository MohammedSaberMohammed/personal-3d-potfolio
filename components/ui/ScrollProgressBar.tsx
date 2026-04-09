'use client';

/**
 * Thin neon progress bar at the very top of the viewport.
 * Width tracks scrollProgress from useUIStore.
 */

import { motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';

export function ScrollProgressBar() {
  const progress = useUIStore((s) => s.scrollProgress);

  return (
    <div className="absolute top-0 left-0 w-full h-0.5 bg-surface/50 z-50">
      <motion.div
        className="h-full bg-neon-cyan"
        style={{
          width: `${progress * 100}%`,
          boxShadow: '0 0 8px rgba(0, 240, 255, 0.6)',
        }}
        transition={{ duration: 0.1 }}
      />
    </div>
  );
}
