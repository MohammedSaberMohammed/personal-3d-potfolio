'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '@/data/experience';
import GlassCard from '@/components/ui/GlassCard';
import ScrollReveal from '@/components/ui/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useLayoutEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line) return;

    const ctx = gsap.context(() => {
      const totalLength = container.offsetHeight;
      line.setAttribute('stroke-dasharray', String(totalLength));
      line.setAttribute('stroke-dashoffset', String(totalLength));

      gsap.to(line, {
        strokeDashoffset: 0,
        scrollTrigger: {
          trigger: container,
          start: 'top 70%',
          end: 'bottom 30%',
          scrub: 1,
        },
      });

      const cards = container.querySelectorAll('.experience-card');
      gsap.from(cards, {
        x: 60,
        rotateY: -6,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 65%',
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-experience" className="py-24">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <ScrollReveal direction="up">
          <h2 className="font-orbitron text-3xl md:text-4xl mb-16">
            <span style={{ fontWeight: 300, color: 'var(--text-muted)' }}>My </span>
            <span style={{ fontWeight: 900, color: 'var(--accent)' }}>Experience</span>
          </h2>
        </ScrollReveal>

        <div ref={containerRef} className="relative pl-8">
          {/* SVG timeline line */}
          <svg
            className="absolute left-3 top-0 w-px overflow-visible"
            style={{ height: '100%' }}
            aria-hidden="true"
          >
            <line
              ref={lineRef}
              x1="0"
              y1="0"
              x2="0"
              y2="100%"
              stroke="var(--accent)"
              strokeWidth="1"
              opacity="0.4"
            />
          </svg>

          {experience.map((entry) => (
            <div key={entry.company} className="experience-card relative mb-12">
              {/* Timeline dot */}
              <div
                className="absolute -left-5 top-5 w-2.5 h-2.5 rounded-full border transition-all duration-500"
                style={{
                  borderColor: 'var(--accent)',
                  borderWidth: entry.current ? 2 : 1,
                  background: entry.current ? 'var(--accent)' : 'transparent',
                }}
              />

              <GlassCard className="p-6" tiltMax={4}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-3">
                  <h3
                    className="font-orbitron text-lg font-bold"
                    style={{ color: 'var(--accent)' }}
                  >
                    {entry.company}
                  </h3>
                  <span className="font-mono text-xs text-text-muted tracking-wide">
                    {entry.period}
                  </span>
                </div>

                <p className="font-mono text-sm text-text mb-4">{entry.role}</p>

                <ul className="space-y-1.5">
                  {entry.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-2 font-mono text-xs text-text-muted"
                    >
                      <span
                        style={{ color: 'var(--accent)', opacity: 0.6 }}
                        className="mt-0.5 shrink-0"
                      >
                        --
                      </span>
                      {achievement}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
