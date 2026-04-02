'use client';

/**
 * DetailBackButton — fixed "[ BACK ]" button visible during the project detail view.
 *
 * Uses Framer Motion to fade in/out with isInDetailView state.
 * Calls onExit when clicked.
 *
 * Per T035 and spec "Fixed 'Back / Close' button always in HUD corner".
 */

import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';

interface DetailBackButtonProps {
  onExit?: () => void;
}

export default function DetailBackButton({ onExit: _onExit }: DetailBackButtonProps) {
  const isInDetailView = usePortfolioStore((s) => s.isInDetailView);
  const setPendingExit = usePortfolioStore((s) => s.setPendingExit);

  return (
    <AnimatePresence>
      {isInDetailView && (
        <motion.button
          key="back-button"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.3 }}
          onClick={() => setPendingExit(true)}
          data-cursor-interactive
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '2rem',
            zIndex: 60,
            fontFamily: "'JetBrains Mono', 'Courier New', monospace",
            fontSize: '11px',
            letterSpacing: '0.15em',
            color: '#F5F5F5',
            background: 'transparent',
            border: '1px solid rgba(0, 240, 255, 0.5)',
            padding: '8px 16px',
            cursor: 'pointer',
            transition: 'border-color 0.2s, color 0.2s',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = '#00F0FF';
            (e.currentTarget as HTMLButtonElement).style.color = '#00F0FF';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(0, 240, 255, 0.5)';
            (e.currentTarget as HTMLButtonElement).style.color = '#F5F5F5';
          }}
          aria-label="Back to gallery"
        >
          [ BACK ]
        </motion.button>
      )}
    </AnimatePresence>
  );
}
