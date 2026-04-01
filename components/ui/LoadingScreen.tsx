'use client';

/**
 * Branded loading screen — SSR-safe, renders immediately.
 * Shows while the 3D canvas initializes and WebGL detection runs.
 * Per plan.md T019, research.md R4 (SSR handling).
 *
 * @param onComplete - Called when loading is complete and fade-out should start
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  /** Whether loading is complete — triggers fade-out animation */
  isComplete?: boolean;
}

export default function LoadingScreen({ isComplete = false }: LoadingScreenProps) {
  const [dots, setDots] = useState('');

  // Animated dots for loading indicator
  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center"
          style={{ backgroundColor: 'var(--bg-deep)' }}
          aria-live="polite"
          aria-label="Loading portfolio"
          role="status"
        >
          {/* Central glow */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            <div
              className="w-96 h-96 rounded-full opacity-10"
              style={{
                background: 'radial-gradient(circle, var(--accent-cyan) 0%, transparent 70%)',
              }}
            />
          </div>

          {/* Logo / Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center relative z-10"
          >
            <h1
              className="text-4xl md:text-5xl font-bold mb-2"
              style={{
                fontFamily: 'var(--font-syne)',
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
              }}
            >
              Mohammed Saber
            </h1>
            <p
              className="text-sm tracking-widest uppercase"
              style={{
                fontFamily: 'var(--font-jetbrains-mono)',
                color: 'var(--accent-cyan)',
              }}
            >
              Initializing The Code Universe
            </p>
          </motion.div>

          {/* Progress indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-8 relative z-10"
          >
            {/* Animated progress bar */}
            <div
              className="w-48 h-px overflow-hidden"
              style={{ backgroundColor: 'var(--text-muted)' }}
            >
              <motion.div
                className="h-full"
                style={{ backgroundColor: 'var(--accent-cyan)' }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              />
            </div>

            {/* Loading text */}
            <p
              className="mt-3 text-xs text-center"
              style={{
                fontFamily: 'var(--font-jetbrains-mono)',
                color: 'var(--text-muted)',
              }}
            >
              Loading{dots}
            </p>
          </motion.div>

          {/* Star field decoration */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-px rounded-full"
                style={{
                  backgroundColor: 'var(--accent-cyan)',
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.4 + 0.1,
                }}
                animate={{ opacity: [Math.random() * 0.3 + 0.1, 0.6, Math.random() * 0.3 + 0.1] }}
                transition={{
                  duration: Math.random() * 2 + 1,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
