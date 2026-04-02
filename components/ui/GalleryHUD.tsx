'use client';

/**
 * GalleryHUD — fixed overlay with mini-map, project counter, and owner name.
 *
 * Visible only when the entrance is complete and no dive/detail view is active.
 * Uses Framer Motion to fade out smoothly during dive.
 *
 * Layout:
 *   - Top-left: "MS" monogram + "Mohammed Saber" in tiny mono
 *   - Bottom-center: MiniMap
 *   - Bottom-right: PROJ_ID counter for the active project
 *
 * All elements use 1px box borders, no background fill per spec.
 * Per T017.
 */

import { motion, AnimatePresence } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import MiniMap from './MiniMap';
import type { Project } from '@/data/types';

interface GalleryHUDProps {
  visible?: boolean;
  projects?: Project[];
}

const BASE_STYLE: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', 'Courier New', monospace",
  fontSize: '10px',
  color: '#F5F5F5',
  letterSpacing: '0.08em',
  border: '1px solid rgba(0, 240, 255, 0.3)',
  padding: '4px 8px',
  background: 'transparent',
};

export default function GalleryHUD({ visible = true, projects = [] }: GalleryHUDProps) {
  const galleryProgress = usePortfolioStore((s) => s.galleryProgress);
  const activeProjectIndex = usePortfolioStore((s) => s.activeProjectIndex);
  const visitedProjects = usePortfolioStore((s) => s.visitedProjects);

  const activeProject = projects[activeProjectIndex];
  const projectId = activeProject?.projectId ?? '---';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="gallery-hud"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 50,
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        >
          {/* Top-left: owner name */}
          <div
            style={{
              position: 'absolute',
              top: '1.5rem',
              left: '1.5rem',
              ...BASE_STYLE,
            }}
          >
            <span style={{ fontWeight: 900, fontSize: '12px', color: '#00F0FF' }}>MS</span>
            <span style={{ marginLeft: '8px', opacity: 0.6 }}>Mohammed Saber</span>
          </div>

          {/* Bottom-center: mini-map */}
          <div
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              ...BASE_STYLE,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <MiniMap
              projectCount={projects.length}
              progress={galleryProgress}
              visitedIndices={visitedProjects}
              activeIndex={activeProjectIndex}
            />
            <span style={{ opacity: 0.4, fontSize: '9px' }}>GALLERY</span>
          </div>

          {/* Bottom-right: project counter */}
          <div
            style={{
              position: 'absolute',
              bottom: '1.5rem',
              right: '1.5rem',
              ...BASE_STYLE,
              textAlign: 'right',
            }}
          >
            <div style={{ color: '#00F0FF', fontWeight: 700 }}>PROJ_ID: {projectId}</div>
            <div style={{ opacity: 0.4, fontSize: '9px' }}>
              {activeProjectIndex + 1} / {projects.length}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
