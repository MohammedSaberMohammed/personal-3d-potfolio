'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import HudTechRing from '@/components/ui/HudTechRing';
import MetricCounter from '@/components/ui/MetricCounter';

gsap.registerPlugin(ScrollTrigger);

const FEATURED = projects.slice(0, 3);

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const layers = container.querySelectorAll<HTMLElement>('.project-layer');
    const total = layers.length;
    if (total === 0) return;

    const ctx = gsap.context(() => {
      // Initial state
      layers.forEach((layer, i) => {
        if (i > 0) gsap.set(layer, { autoAlpha: 0, y: 80 });
        gsap.set(layer.querySelectorAll('.title-char'), { opacity: 0 });
        gsap.set(layer.querySelectorAll('.type-cursor'), { autoAlpha: 0 });
        gsap.set(layer.querySelectorAll('.content-anim'), { opacity: 0, y: 30 });
        const v = layer.querySelector('.scene-visual');
        if (v) gsap.set(v, { opacity: 0, scale: 1.08 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: `+=${total * 150}%`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      const per = 1 / total;

      layers.forEach((layer, i) => {
        const base = i * per;
        const chars = layer.querySelectorAll('.title-char');
        const cursor = layer.querySelector('.type-cursor');
        const content = layer.querySelectorAll('.content-anim');
        const visual = layer.querySelector('.scene-visual');
        const bg = layer.querySelector('.project-bg');
        const charCount = chars.length;

        // ── ENTER ──
        const enterStart = i === 0 ? 0 : Math.max(0, base - per * 0.15);

        if (i > 0) {
          tl.to(
            layer,
            { autoAlpha: 1, y: 0, duration: per * 0.35, ease: 'power2.out' },
            enterStart
          );
        }

        // Background glow
        if (bg) {
          tl.to(bg, { opacity: 1, duration: per * 0.3 }, enterStart);
        }

        // ── TYPEWRITER: cursor appears, chars snap on one-by-one ──
        const typeStart = enterStart + per * 0.06;
        const charStagger = 0.012;
        const typeDuration = charStagger * charCount;

        // Show cursor
        if (cursor) {
          tl.to(cursor, { autoAlpha: 1, duration: 0.001 }, typeStart);
        }

        // Chars snap visible one at a time
        tl.to(
          chars,
          {
            opacity: 1,
            stagger: charStagger,
            duration: 0.001,
            ease: 'steps(1)',
          },
          typeStart
        );

        // Hide cursor after last char
        if (cursor) {
          tl.to(cursor, { autoAlpha: 0, duration: 0.001 }, typeStart + typeDuration + 0.01);
        }

        // Content staggers in
        tl.to(
          content,
          { opacity: 1, y: 0, stagger: 0.025, duration: per * 0.2, ease: 'power3.out' },
          typeStart + typeDuration * 0.5
        );

        // Visual scales in
        if (visual) {
          tl.to(
            visual,
            { opacity: 1, scale: 1, duration: per * 0.28, ease: 'power3.out' },
            enterStart + per * 0.08
          );
        }

        // ── EXIT (not last) ──
        if (i < total - 1) {
          const exitStart = base + per * 0.62;

          // Chars snap off
          tl.to(
            chars,
            {
              opacity: 0,
              stagger: 0.004,
              duration: 0.001,
              ease: 'steps(1)',
            },
            exitStart
          );

          tl.to(content, { opacity: 0, y: -50, stagger: 0.01, duration: per * 0.22 }, exitStart);

          if (visual) {
            tl.to(visual, { opacity: 0, y: -35, scale: 0.96, duration: per * 0.26 }, exitStart);
          }

          if (bg) {
            tl.to(bg, { opacity: 0, duration: per * 0.25 }, exitStart + per * 0.05);
          }

          // Layer parallax exit
          tl.to(layer, { autoAlpha: 0, y: -100, duration: per * 0.32 }, exitStart + per * 0.06);
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      id="section-projects"
      className="h-screen relative overflow-hidden bg-void"
    >
      {FEATURED.map((project, index) => {
        const reversed = index % 2 !== 0;

        return (
          <div
            key={project.id}
            className="project-layer absolute inset-0 flex items-center"
            style={{ willChange: 'transform, opacity' }}
          >
            {/* Per-project ambient glow */}
            <div
              className="project-bg absolute inset-0 pointer-events-none opacity-0"
              style={{
                background: `radial-gradient(ellipse 65% 45% at 50% 50%, ${project.color}0C 0%, transparent 70%)`,
              }}
            />

            {/* Counter */}
            <div
              className="absolute top-8 right-8 md:right-12 font-mono text-xs opacity-30"
              style={{ color: project.color }}
            >
              {String(index + 1).padStart(2, '0')} / {String(FEATURED.length).padStart(2, '0')}
            </div>

            <div className="max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Text */}
              <div className={`space-y-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="content-anim">
                  <span
                    className="font-mono text-[10px] tracking-widest uppercase"
                    style={{ color: project.color, opacity: 0.6 }}
                  >
                    {project.role.split('—')[0].trim()}
                  </span>
                </div>

                <h3
                  className="font-orbitron font-bold leading-tight"
                  style={{
                    fontSize: 'clamp(28px, 3.5vw, 52px)',
                    color: project.color,
                  }}
                >
                  {project.name.split('').map((char, ci) => (
                    <span key={ci} className="title-char inline-block">
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                  <span
                    className="type-cursor inline-block ml-0.5"
                    style={{
                      width: '2px',
                      height: '0.85em',
                      background: project.color,
                      verticalAlign: 'baseline',
                      animation: 'cursorBlink 0.6s step-end infinite',
                    }}
                    aria-hidden="true"
                  />
                </h3>

                <p
                  className="content-anim font-mono text-sm leading-relaxed max-w-md"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {project.tagline}
                </p>

                {project.metrics && project.metrics.length > 0 && (
                  <div className="content-anim flex gap-8">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div
                          className="font-orbitron text-2xl font-bold"
                          style={{ color: project.color }}
                        >
                          <MetricCounter target={m.value} suffix={m.suffix} />
                        </div>
                        <div className="font-mono text-[9px] tracking-widest uppercase text-text-muted mt-1">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="content-anim flex flex-wrap gap-2">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-3 py-1 border rounded text-text-muted"
                      style={{ borderColor: `${project.color}20` }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  className="content-anim font-mono text-xs tracking-widest uppercase px-6 py-3 border rounded transition-colors duration-300"
                  style={{ borderColor: `${project.color}30`, color: project.color }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = `${project.color}0A`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  View Case Study
                </button>
              </div>

              {/* Visual */}
              <div
                className={`scene-visual hidden lg:flex justify-center ${reversed ? 'lg:order-1' : ''}`}
                style={{ willChange: 'transform, opacity' }}
              >
                <HudTechRing
                  size={340}
                  color={project.color}
                  techs={project.technologies.slice(0, 6)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
