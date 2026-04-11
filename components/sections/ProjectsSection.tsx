'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, type Project } from '@/data/projects';
import { ACCENT } from '@/lib/constants';
import HudTechRing from '@/components/ui/HudTechRing';
import MetricCounter from '@/components/ui/MetricCounter';

gsap.registerPlugin(ScrollTrigger);

const FEATURED = projects.slice(0, 3);

interface ProjectSceneProps {
  project: Project;
  index: number;
  total: number;
}

function ProjectScene({ project, index, total }: ProjectSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reversed = index % 2 !== 0;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const contentEls = section.querySelectorAll('.scene-anim');
    const visual = section.querySelector('.scene-visual');

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // Enter (0 → 0.3)
      tl.fromTo(
        contentEls,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.06, duration: 0.3, ease: 'power3.out' },
        0
      );

      tl.fromTo(
        visual,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'power3.out' },
        0.05
      );

      // Hold + subtle visual drift (0.3 → 0.7)
      if (visual) {
        tl.to(visual, { y: -12, duration: 0.4, ease: 'none' }, 0.3);
      }

      // Exit (0.7 → 1.0)
      tl.to(
        contentEls,
        {
          y: -30,
          opacity: 0,
          stagger: 0.02,
          duration: 0.3,
        },
        0.7
      );

      if (visual) {
        tl.to(visual, { opacity: 0, y: -30, duration: 0.3 }, 0.7);
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="h-screen relative overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(26,26,28,0.8) 0%, #0F0F10 70%)',
      }}
    >
      {/* Project counter */}
      <div
        className="absolute top-8 right-8 md:right-12 font-mono text-xs text-text-muted opacity-40"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </div>

      <div className="absolute inset-0 flex items-center">
        <div
          className={`max-w-7xl mx-auto w-full px-8 md:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
        >
          {/* Text content */}
          <div className={`space-y-6 ${reversed ? 'lg:order-2' : ''}`}>
            <div className="scene-anim">
              <span className="font-mono text-[10px] tracking-widest uppercase text-text-muted">
                {project.role.split('—')[0].trim()}
              </span>
            </div>

            <h3
              className="scene-anim font-orbitron font-bold leading-tight"
              style={{
                fontSize: 'clamp(28px, 3.5vw, 52px)',
                color: 'var(--accent)',
              }}
            >
              {project.name}
            </h3>

            <p className="scene-anim font-mono text-sm text-text-muted leading-relaxed max-w-md">
              {project.tagline}
            </p>

            {project.metrics && project.metrics.length > 0 && (
              <div className="scene-anim flex gap-8">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <div
                      className="font-orbitron text-2xl font-bold"
                      style={{ color: 'var(--accent)' }}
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

            <div className="scene-anim flex flex-wrap gap-2">
              {project.technologies.slice(0, 6).map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[10px] px-3 py-1 border rounded text-text-muted"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <button
              className="scene-anim font-mono text-xs tracking-widest uppercase px-6 py-3 border rounded transition-colors duration-300 hover:bg-[rgba(201,169,110,0.06)]"
              style={{ borderColor: 'rgba(201, 169, 110, 0.2)', color: 'var(--accent)' }}
            >
              View Case Study
            </button>
          </div>

          {/* Visual */}
          <div
            className={`scene-visual hidden lg:flex justify-center ${reversed ? 'lg:order-1' : ''}`}
            style={{ willChange: 'transform, opacity' }}
          >
            <HudTechRing size={340} color={ACCENT} techs={project.technologies.slice(0, 6)} />
          </div>
        </div>
      </div>

      {/* Bottom line divider */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px w-full max-w-4xl"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(255,255,255,0.04) 50%, transparent)',
        }}
      />
    </section>
  );
}

export default function ProjectsSection() {
  return (
    <div id="section-projects">
      {FEATURED.map((project, index) => (
        <ProjectScene key={project.id} project={project} index={index} total={FEATURED.length} />
      ))}
    </div>
  );
}
