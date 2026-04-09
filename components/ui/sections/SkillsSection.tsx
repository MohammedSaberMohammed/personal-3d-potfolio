'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skillGroups } from '@/data/skills';
import GlassCard from '@/components/ui/GlassCard';
import RippleEffect from '@/components/ui/RippleEffect';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // Cards float in with elastic bounce
      cardsRef.current.forEach((card, i) => {
        if (!card) return;
        gsap.from(card, {
          y: 60,
          opacity: 0,
          scale: 0.9,
          duration: 0.9,
          delay: i * 0.08,
          ease: 'elastic.out(1, 0.75)',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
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
    <section ref={sectionRef} className="min-h-screen px-6 py-24 max-w-6xl mx-auto">
      <h2
        ref={headingRef}
        className="font-orbitron text-3xl md:text-5xl text-neon-amber neon-text-amber text-center mb-16 glitch-text"
        data-text="THE MAINFRAME"
      >
        THE MAINFRAME
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {skillGroups.map((group, gi) => (
          <div
            key={group.id}
            ref={(el) => {
              cardsRef.current[gi] = el;
            }}
          >
            <RippleEffect color="rgba(255, 184, 0, 0.25)">
              <GlassCard
                tiltMax={20}
                borderColor="rgba(255, 184, 0, 0.12)"
                glowColor="rgba(255, 184, 0, 0.06)"
                className="p-4"
              >
                <h3 className="font-orbitron text-sm text-neon-amber mb-3 tracking-wide">
                  {group.name}
                </h3>
                <div className="space-y-2">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-mono text-[10px] text-text-muted">{skill.name}</span>
                        <span className="font-mono text-[9px] text-text-muted/60">
                          {skill.proficiency}/10
                        </span>
                      </div>
                      <div className="h-1.5 w-full bg-surface rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-amber"
                          style={{
                            width: `${skill.proficiency * 10}%`,
                            boxShadow: '0 0 6px rgba(0, 240, 255, 0.3)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </RippleEffect>
          </div>
        ))}
      </div>
    </section>
  );
}
