'use client';

/**
 * V5 — The Forge: pinned horizontal-scroll case study experience.
 *
 * The viewport pins for the section's scroll length and the .projects-track
 * pans horizontally as the user scrolls. Each panel is one full-viewport
 * project case study (see ProjectCaseStudy.tsx).
 *
 * Per Saad/V5 spec: vertical scrolling becomes horizontal movement
 * through The Forge — the visitor physically feels they've entered a
 * different zone.
 */

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import ProjectCaseStudy from '@/components/ui/ProjectCaseStudy';

gsap.registerPlugin(ScrollTrigger);

/**
 * Per-project metric counters extracted from project context.
 * Kept here as presentation-layer data so the data model isn't disturbed.
 */
const PROJECT_METRICS: Record<string, { value: number; suffix?: string; label: string }[]> = {
  najiz: [
    { value: 140, suffix: '+', label: 'E-Services' },
    { value: 177, label: 'Courts' },
    { value: 40, suffix: '%', label: 'Ticket Drop' },
  ],
  saip: [
    { value: 2, label: 'Languages' },
    { value: 100, suffix: '%', label: 'WIPO Compliant' },
  ],
  mnar: [
    { value: 100, suffix: '+', label: 'Providers' },
    { value: 2, label: 'Platforms' },
  ],
  tanafos: [{ value: 5, suffix: '+', label: 'Modules' }],
  'gdpt-licenses': [{ value: 3, label: 'TVTC Apps' }],
  'npm-packages': [{ value: 2, label: 'Packages' }],
};

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      // V5 horizontal scroll: pin section, translate track by overflow width.
      const horizontalTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Heading entrance (overlay above the pinned track)
      gsap.from(headingRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        },
      });

      // Refresh once on layout settle to recompute scroll distance
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      return () => {
        window.removeEventListener('load', refresh);
        horizontalTween.kill();
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="forge-section relative w-screen overflow-hidden"
      style={{ height: '100vh' }}
    >
      {/* Sticky section heading — sits above the panning track */}
      <h2
        ref={headingRef}
        className="absolute top-12 left-1/2 -translate-x-1/2 z-10 font-orbitron text-2xl md:text-4xl text-neon-green neon-text-green tracking-[6px] glitch-text pointer-events-none"
        data-text="THE FORGE"
      >
        THE FORGE
      </h2>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 font-mono text-[10px] tracking-[3px] text-neon-green/60 pointer-events-none">
        SCROLL → HORIZONTAL
      </div>

      {/* Horizontal track containing one panel per project */}
      <div
        ref={trackRef}
        className="projects-track flex h-full"
        style={{ width: `${projects.length * 100}vw`, willChange: 'transform' }}
      >
        {projects.map((project, i) => (
          <ProjectCaseStudy
            key={project.id}
            project={project}
            index={i}
            total={projects.length}
            metrics={PROJECT_METRICS[project.id] ?? []}
          />
        ))}
      </div>
    </section>
  );
}
