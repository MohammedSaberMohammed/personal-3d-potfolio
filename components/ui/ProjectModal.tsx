/**
 * ProjectModal — project detail panel with Framer Motion slide-in animation.
 * Reads selectedProject from Zustand store, looks up Project data by slug.
 * Per tasks.md T050, constitution Art III §3.1.
 *
 * Accessibility:
 * - Focus trap: Tab/Shift+Tab is confined to the dialog while open (WCAG 2.1 AA)
 * - Focus management: moves focus to dialog on open, restores to trigger on close
 * - Escape key: closes the modal
 * - Body scroll lock while open
 *
 * No Three.js / R3F imports. Communicates with canvas only via Zustand store.
 */
'use client';

import { useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { usePlanetClick } from '@/hooks/usePlanetClick';
import { projects } from '@/data/projects';
import type { Project } from '@/data/types';

// ─── Animation variants ───────────────────────────────────────────────────────

const panelVariants: Variants = {
  hidden: { x: 40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.35,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
  exit: {
    x: 40,
    opacity: 0,
    transition: { duration: 0.25, ease: [0.55, 0, 1, 0.45] as [number, number, number, number] },
  },
};

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

// Focusable element selector for focus trap
const FOCUSABLE = [
  'button:not([disabled])',
  '[href]',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

// ─── Sub-components ──────────────────────────────────────────────────────────

function TechPill({ tech }: { tech: string }) {
  return (
    <span className="bg-bg-deep border border-accent-cyan/20 text-accent-cyan text-xs font-mono rounded px-2 py-1">
      {tech}
    </span>
  );
}

function AchievementItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-2 text-text-primary">
      <span className="mt-0.5 text-accent-cyan flex-shrink-0" aria-hidden="true">
        ✓
      </span>
      <span>{text}</span>
    </li>
  );
}

interface ProjectPanelProps {
  project: Project;
  onClose: () => void;
  dialogRef: React.RefObject<HTMLDivElement>;
}

function ProjectPanel({ project, onClose, dialogRef }: ProjectPanelProps) {
  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.name}`}
      data-testid="project-modal"
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute right-0 top-0 h-full w-full sm:max-w-lg bg-bg-surface border-l border-white/10 overflow-y-auto p-5 sm:p-8"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Close button — receives focus first when dialog opens */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close project details"
        className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full text-text-muted hover:text-text-primary hover:bg-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <line
            x1="18"
            y1="6"
            x2="6"
            y2="18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1="6"
            y1="6"
            x2="18"
            y2="18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      {/* Planet color indicator + title */}
      <header className="flex items-center gap-3 mb-2">
        <span
          className="w-2 h-2 rounded-full flex-shrink-0"
          style={{ backgroundColor: project.planetColor }}
          aria-hidden="true"
        />
        <h2 className="font-syne text-3xl font-bold text-text-primary leading-tight">
          {project.name}
        </h2>
      </header>

      {/* Tagline */}
      <p className="font-mono text-sm text-text-muted mb-4">{project.tagline}</p>

      {/* Description */}
      <p className="text-text-primary leading-relaxed mb-6">{project.description}</p>

      {/* Role */}
      <p className="italic text-text-muted mb-6 text-sm">Role: {project.role}</p>

      {/* Achievements */}
      {project.achievements.length > 0 && (
        <section aria-label="Key achievements" className="mb-6">
          <h3 className="font-syne text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">
            Achievements
          </h3>
          <ul className="space-y-2">
            {project.achievements.map((achievement, i) => (
              <AchievementItem key={i} text={achievement} />
            ))}
          </ul>
        </section>
      )}

      {/* Technologies */}
      {project.technologies.length > 0 && (
        <section aria-label="Technologies used" className="mb-6">
          <h3 className="font-syne text-sm font-semibold text-text-muted uppercase tracking-wider mb-3">
            Technologies
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <TechPill key={tech} tech={tech} />
            ))}
          </div>
        </section>
      )}

      {/* External link */}
      {project.url && (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-accent-cyan underline underline-offset-2 text-sm hover:opacity-80 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
          aria-label={`Visit ${project.name} (opens in new tab)`}
        >
          View Project
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="15 3 21 3 21 9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line
              x1="10"
              y1="14"
              x2="21"
              y2="3"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </a>
      )}
    </motion.div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

/**
 * Renders the project detail modal when isModalOpen is true and a project slug
 * is selected. Uses AnimatePresence for enter/exit animations.
 */
export function ProjectModal() {
  const selectedProject = usePortfolioStore((s) => s.selectedProject);
  const isModalOpen = usePortfolioStore((s) => s.isModalOpen);
  const { handleModalClose } = usePlanetClick();

  const project = projects.find((p: Project) => p.slug === selectedProject) ?? null;
  const dialogRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    handleModalClose();
  }, [handleModalClose]);

  const shouldShow = isModalOpen && project !== null;

  // ── Focus trap & focus management ─────────────────────────────────────────
  useEffect(() => {
    if (!shouldShow) return;

    // Save the element that triggered the modal so we can restore focus on close
    const previouslyFocused = document.activeElement as HTMLElement | null;

    // Move focus into dialog after AnimatePresence mounts it
    const raf = requestAnimationFrame(() => {
      if (!dialogRef.current) return;
      const firstFocusable = dialogRef.current.querySelector<HTMLElement>(FOCUSABLE);
      firstFocusable?.focus();
    });

    // Trap Tab / Shift+Tab within the dialog
    const trapFocus = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogRef.current) return;
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!focusable.length) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', trapFocus);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('keydown', trapFocus);
      // Restore focus to the triggering element when modal closes
      previouslyFocused?.focus();
    };
  }, [shouldShow]);

  // ── Escape key ────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen, handleClose]);

  // ── Body scroll lock ──────────────────────────────────────────────────────
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  return (
    <AnimatePresence>
      {shouldShow && project && (
        <motion.div
          key="project-modal-backdrop"
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 z-40 backdrop-blur-sm bg-black/40"
          onClick={handleClose}
        >
          <ProjectPanel project={project} onClose={handleClose} dialogRef={dialogRef} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
