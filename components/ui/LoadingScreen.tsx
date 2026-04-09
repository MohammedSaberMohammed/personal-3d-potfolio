'use client';

/**
 * Cyberpunk loading screen — shown while the R3F canvas initializes.
 * Neon District branded with Orbitron display font.
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  isComplete?: boolean;
}

export default function LoadingScreen({ isComplete = false }: LoadingScreenProps) {
  const [dots, setDots] = useState('');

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
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void"
          aria-live="polite"
          aria-label="Loading Neon District"
          role="status"
        >
          {/* Central neon glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="w-96 h-96 rounded-full opacity-10"
              style={{
                background: 'radial-gradient(circle, #00F0FF 0%, #FF00E5 40%, transparent 70%)',
              }}
            />
          </div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center relative z-10"
          >
            <h1 className="font-orbitron text-3xl md:text-5xl font-bold tracking-[0.2em] text-neon-cyan neon-text-cyan">
              NEON DISTRICT
            </h1>
            <p className="font-mono text-xs tracking-widest uppercase text-text-muted mt-2">
              Initializing Systems
            </p>
          </motion.div>

          {/* Progress bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="mt-8 relative z-10"
          >
            <div className="w-48 h-0.5 bg-surface overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-neon-cyan"
                style={{ boxShadow: '0 0 10px rgba(0, 240, 255, 0.6)' }}
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              />
            </div>
            <p className="mt-3 text-xs text-center font-mono text-text-muted">Loading{dots}</p>
          </motion.div>

          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {Array.from({ length: 20 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-px h-px rounded-full bg-neon-cyan"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  opacity: [0.1, 0.5, 0.1],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: Math.random() * 3 + 2,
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
