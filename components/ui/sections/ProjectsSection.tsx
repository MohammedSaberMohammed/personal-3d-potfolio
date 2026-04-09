'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '@/data/projects';
import GlassCard from '@/components/ui/GlassCard';
import RippleEffect from '@/components/ui/RippleEffect';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Heading parallax entrance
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

      // Cards stagger in from alternating sides with parallax
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        const fromX = i % 2 === 0 ? -60 : 60;
        gsap.from(card, {
          x: fromX,
          y: 30,
          opacity: 0,
          rotateY: i % 2 === 0 ? 8 : -8,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Parallax — whole section moves up slightly as you scroll past
      gsap.to(sectionRef.current, {
        y: -40,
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
    <section ref={sectionRef} className="min-h-screen px-6 py-24 max-w-6xl mx-auto">
      <h2
        ref={headingRef}
        className="font-orbitron text-3xl md:text-5xl text-neon-cyan neon-text-cyan text-center mb-16 glitch-text"
        data-text="THE FORGE"
      >
        THE FORGE
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <div
            key={project.id}
            ref={(el) => {
              cardsRef.current[i] = el;
            }}
          >
            <RippleEffect color="rgba(0, 240, 255, 0.25)">
              <GlassCard
                tiltMax={12}
                borderColor={`${project.color}20`}
                glowColor={`${project.color}12`}
                className="p-5"
              >
                <div className="border-l-2 pl-4" style={{ borderLeftColor: project.color }}>
                  <h3 className="font-orbitron text-lg text-text-primary mb-1">
                    <span className="mr-2">{project.icon}</span>
                    {project.name}
                  </h3>
                  <p className="font-exo text-sm text-text-muted mb-2">{project.tagline}</p>
                  <p
                    className="font-mono text-[10px] tracking-wider mb-3"
                    style={{ color: project.color }}
                  >
                    {project.role}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-sm border text-text-muted"
                        style={{ borderColor: `${project.color}30` }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-1">
                    {project.achievements.map((a) => (
                      <li
                        key={a}
                        className="font-exo text-xs text-text-muted flex items-start gap-2"
                      >
                        <span style={{ color: project.color }} className="mt-0.5 shrink-0">
                          &#9656;
                        </span>
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </GlassCard>
            </RippleEffect>
          </div>
        ))}
      </div>
    </section>
  );
}
