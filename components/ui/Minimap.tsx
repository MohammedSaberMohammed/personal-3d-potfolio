'use client';

/**
 * Mini district map — bottom-right HUD.
 * Shows 5 district positions, current location, completion status.
 * Togglable via M key.
 */

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { useGameStore } from '@/store/useGameStore';
import { districts } from '@/data/districts';

const MINIMAP_SIZE = 120;
const WORLD_RANGE = 35; // Half of world size

function worldToMinimap(x: number, z: number): { left: number; top: number } {
  return {
    left: ((x + WORLD_RANGE) / (WORLD_RANGE * 2)) * MINIMAP_SIZE,
    top: ((-z + WORLD_RANGE) / (WORLD_RANGE * 2)) * MINIMAP_SIZE,
  };
}

const DISTRICT_COLORS: Record<string, string> = {
  'neon-plaza': '#00F0FF',
  'the-forge': '#00F0FF',
  'the-archive': '#00F0FF',
  'the-mainframe': '#00F0FF',
  'the-signal-tower': '#FFB800',
};

export function Minimap() {
  const isOpen = useUIStore((s) => s.isMinimapOpen);
  const toggle = useUIStore((s) => s.toggleMinimap);
  const activeDistrict = useUIStore((s) => s.activeDistrict);
  const visitedDistricts = useGameStore((s) => s.visitedDistricts);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'KeyM') toggle();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [toggle]);

  return (
    <div className="pointer-events-auto">
      <button
        onClick={toggle}
        className="text-[10px] font-mono text-text-muted hover:text-neon-cyan transition-colors"
      >
        [M] MAP
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="glass-panel mt-1 p-2 relative"
            style={{ width: MINIMAP_SIZE + 16, height: MINIMAP_SIZE + 16 }}
          >
            {districts.map((d) => {
              const cx = (d.bounds.min[0] + d.bounds.max[0]) / 2;
              const cz = (d.bounds.min[1] + d.bounds.max[1]) / 2;
              const pos = worldToMinimap(cx, cz);
              const isVisited = visitedDistricts.includes(d.id);
              const isActive = activeDistrict === d.id;
              const color = DISTRICT_COLORS[d.id] || '#00F0FF';

              return (
                <div
                  key={d.id}
                  className="absolute rounded-full transition-all duration-300"
                  style={{
                    left: pos.left + 4,
                    top: pos.top + 4,
                    width: isActive ? 10 : 7,
                    height: isActive ? 10 : 7,
                    backgroundColor: isVisited ? color : 'transparent',
                    border: `1.5px solid ${color}`,
                    boxShadow: isActive ? `0 0 8px ${color}` : 'none',
                    transform: 'translate(-50%, -50%)',
                  }}
                  title={d.name}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
