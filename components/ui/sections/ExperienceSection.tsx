'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '@/data/experience';
import GlassCard from '@/components/ui/GlassCard';
import RippleEffect from '@/components/ui/RippleEffect';

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const entriesRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading entrance
      gsap.from(headingRef.current, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });

      // Timeline line draws on scroll
      gsap.from(lineRef.current, {
        scaleY: 0,
        transformOrigin: 'top',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'bottom 70%',
          scrub: 1,
        },
      });

      // Cards slide in from left with stagger
      entriesRef.current.forEach((entry, i) => {
        if (!entry) return;
        gsap.from(entry, {
          x: -80,
          opacity: 0,
          duration: 0.8,
          delay: i * 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: entry,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Parallax
      gsap.to(sectionRef.current, {
        y: -30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen px-6 py-24 max-w-4xl mx-auto">
      <h2
        ref={headingRef}
        className="font-orbitron text-3xl md:text-5xl text-neon-purple neon-text-purple text-center mb-16 glitch-text"
        data-text="THE ARCHIVE"
      >
        THE ARCHIVE
      </h2>

      <div className="relative pl-8">
        <div ref={lineRef} className="absolute left-3 top-0 bottom-0 w-0.5 bg-neon-purple/20" />

        {experience.map((exp, i) => (
          <div
            key={exp.id}
            ref={(el) => {
              entriesRef.current[i] = el;
            }}
            className="relative mb-12 last:mb-0"
          >
            <div
              className={`absolute -left-5 top-1.5 w-3 h-3 rounded-full border-2 ${
                exp.isCurrent
                  ? 'bg-neon-magenta border-neon-magenta shadow-[0_0_12px_rgba(255,0,229,0.6)]'
                  : 'bg-transparent border-neon-cyan/40'
              }`}
            />

            <RippleEffect color="rgba(139, 0, 255, 0.3)">
              <GlassCard
                tiltMax={8}
                borderColor="rgba(139, 0, 255, 0.18)"
                glowColor="rgba(139, 0, 255, 0.08)"
                className="p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
                  <h3 className="font-orbitron text-base" style={{ color: exp.color }}>
                    {exp.company}
                  </h3>
                  <span className="font-mono text-[10px] text-text-muted tracking-wider">
                    {exp.period.start} &mdash; {exp.period.end}
                  </span>
                </div>
                <p className="font-exo text-sm text-neon-magenta mb-2">{exp.role}</p>
                {exp.isCurrent && (
                  <span className="inline-block px-2 py-0.5 text-[9px] font-mono text-neon-magenta border border-neon-magenta/40 rounded-sm mb-3 animate-pulse-neon">
                    CURRENT
                  </span>
                )}
                <ul className="space-y-1">
                  {exp.achievements.map((a) => (
                    <li key={a} className="font-exo text-xs text-text-muted flex items-start gap-2">
                      <span style={{ color: exp.color }} className="mt-0.5 shrink-0">
                        &#9656;
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </RippleEffect>
          </div>
        ))}
      </div>
    </section>
  );
}
