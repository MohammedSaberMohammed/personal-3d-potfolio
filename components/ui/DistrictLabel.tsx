'use client';

/**
 * Shows current district name + icon in the HUD.
 * Animates on district change via Framer Motion.
 */

import { AnimatePresence, motion } from 'framer-motion';
import { useUIStore } from '@/store/useUIStore';
import { districtMap } from '@/data/districts';

export function DistrictLabel() {
  const activeDistrict = useUIStore((s) => s.activeDistrict);
  const district = activeDistrict ? districtMap.get(activeDistrict) : null;

  return (
    <AnimatePresence mode="wait">
      {district && (
        <motion.div
          key={district.id}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3 }}
          className="glass-panel px-4 py-1.5 text-center"
        >
          <span className="font-orbitron text-xs font-semibold tracking-wider text-neon-cyan">
            {district.icon} {district.name.toUpperCase()}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
