'use client';

/**
 * V5 full-viewport project case-study panel.
 *
 * One panel per project, designed to live inside the horizontal-scroll
 * track in ProjectsSection. Two-column layout:
 *
 *   LEFT  — terminal-typed role line, mixed-weight project name (Orbitron),
 *           tagline, animated metric counters, tech tag cascade,
 *           achievement bullets.
 *   RIGHT — V6 HudFrame with the project's tech stack typewriting in the
 *           center.
 *
 * Activates V6 primitives: HudFrame, TypewriterCycle, MetricCounter,
 * MixedWeightHeading. Glass styling on the left card.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HudFrame from './HudFrame';
import TypewriterCycle from './TypewriterCycle';
import MetricCounter from './MetricCounter';
import type { Project } from '@/data/types';

interface ProjectCaseStudyProps {
  project: Project;
  index: number;
  total: number;
  /** Numeric metrics for the rolling counters. Optional per-project lookup. */
  metrics?: { value: number; suffix?: string; label: string }[];
}

/**
 * Split project name into mixed-weight segments for display.
 * Two-word names alternate 300 / 900; single-word names get a single 900.
 */
function nameSegments(name: string): { text: string; weight: 300 | 900; glow: boolean }[] {
  const words = name.split(/\s+/);
  if (words.length === 1) return [{ text: words[0], weight: 900, glow: true }];
  return words.map((w, i) => ({
    text: w,
    weight: i % 2 === 0 ? 900 : 300,
    glow: i % 2 === 0,
  }));
}

export default function ProjectCaseStudy({
  project,
  index,
  total,
  metrics = [],
}: ProjectCaseStudyProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const tagsRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Layer 2 — tech tags cascade in with elastic
      const tags = tagsRef.current?.querySelectorAll('.tech-tag');
      if (tags && tags.length) {
        gsap.from(tags, {
          scale: 0,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'elastic.out(1, 0.6)',
          delay: 0.2,
        });
      }

      // Name slide-in from left + flatten rotateY (V6 directional entrance)
      if (nameRef.current) {
        gsap.from(nameRef.current, {
          x: -60,
          rotateY: 12,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
        });
      }
    }, panelRef);
    return () => ctx.revert();
  }, []);

  const segments = nameSegments(project.name);
  const techWords = project.technologies.slice(0, 6);

  return (
    <div
      ref={panelRef}
      className="project-panel relative shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-20"
      data-project={project.id}
    >
      {/* Project index counter — top right */}
      <div className="absolute top-24 right-12 font-mono text-[10px] tracking-[3px] text-text-muted">
        <span style={{ color: project.color }}>0{index + 1}</span>
        <span> / 0{total}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-12 items-center max-w-7xl w-full">
        {/* LEFT — Content */}
        <div className="space-y-6">
          <div
            className="font-mono text-[11px] tracking-[2px] uppercase border-l-2 pl-3"
            style={{ borderColor: project.color, color: project.color }}
          >
            <span className="opacity-70">&gt; cd /forge/</span>
            {project.slug}
          </div>

          <h2
            ref={nameRef}
            className="font-orbitron leading-[0.95] text-5xl md:text-7xl"
            style={{ willChange: 'transform' }}
          >
            {segments.map((s, i) => (
              <span
                key={i}
                className="inline-block mr-3 last:mr-0"
                style={{
                  fontWeight: s.weight,
                  color: s.glow ? project.color : 'rgba(224, 224, 255, 0.85)',
                  textShadow: s.glow
                    ? `0 0 12px ${project.color}, 0 0 32px ${project.color}66`
                    : 'none',
                }}
              >
                {s.text}
              </span>
            ))}
          </h2>

          <p className="font-exo text-base md:text-lg text-text-primary/80 leading-relaxed max-w-2xl">
            {project.tagline}
          </p>

          <div className="font-mono text-xs text-text-muted">
            <span className="opacity-60">role:</span>{' '}
            <span style={{ color: project.color }}>{project.role}</span>
          </div>

          {metrics.length > 0 && (
            <div className="flex flex-wrap gap-8 pt-2">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div
                    className="font-orbitron text-3xl md:text-4xl font-bold"
                    style={{
                      color: project.color,
                      textShadow: `0 0 16px ${project.color}66`,
                    }}
                  >
                    <MetricCounter target={m.value} suffix={m.suffix} />
                  </div>
                  <div className="font-mono text-[10px] tracking-[2px] uppercase text-text-muted mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div ref={tagsRef} className="flex flex-wrap gap-2 pt-2 max-w-xl">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="tech-tag font-mono text-[10px] px-2.5 py-1 rounded-sm border text-text-muted/90"
                style={{
                  borderColor: `${project.color}40`,
                  background: `${project.color}08`,
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          <ul className="space-y-1.5 pt-1">
            {project.achievements.slice(0, 3).map((a) => (
              <li key={a} className="font-exo text-sm text-text-muted/90 flex items-start gap-2">
                <span className="mt-1 shrink-0" style={{ color: project.color }}>
                  &#9656;
                </span>
                {a}
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT — V6 HudFrame with cycling tech */}
        <div className="hidden lg:flex items-center justify-center">
          <HudFrame size={380} color={project.color}>
            <div className="text-center select-none">
              <div
                className="font-mono font-bold text-xs tracking-wider"
                style={{
                  color: project.color,
                  textShadow: `0 0 12px ${project.color}, 0 0 24px ${project.color}66`,
                }}
              >
                &lt;/&gt;
              </div>
              <div
                className="font-orbitron font-bold text-xl md:text-2xl my-2 min-h-[1.5em] flex items-center justify-center"
                style={{ color: project.color }}
              >
                <TypewriterCycle words={techWords} cursorColor={project.color} />
              </div>
              <div
                className="font-mono font-bold text-xs tracking-wider"
                style={{
                  color: project.color,
                  textShadow: `0 0 12px ${project.color}, 0 0 24px ${project.color}66`,
                }}
              >
                &lt;/&gt;
              </div>
            </div>
          </HudFrame>
        </div>
      </div>
    </div>
  );
}
