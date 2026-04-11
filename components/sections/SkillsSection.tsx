'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from '@/data/skills';
import ScrollReveal from '@/components/ui/ScrollReveal';

gsap.registerPlugin(ScrollTrigger);

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const categories = section.querySelectorAll('.skill-category');

      categories.forEach((category) => {
        gsap.from(category.querySelector('.category-label'), {
          y: 20,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: category,
            start: 'top 80%',
          },
        });

        const pills = category.querySelectorAll('.skill-pill');
        gsap.from(pills, {
          scale: 0,
          opacity: 0,
          stagger: 0.03,
          duration: 0.5,
          ease: 'elastic.out(1, 0.5)',
          scrollTrigger: {
            trigger: category,
            start: 'top 75%',
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section id="section-skills" className="py-24">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        <ScrollReveal direction="up">
          <h2 className="font-orbitron text-3xl md:text-4xl mb-16">
            <span style={{ fontWeight: 300, color: 'var(--text-muted)' }}>Technical </span>
            <span style={{ fontWeight: 900, color: 'var(--accent)' }}>Skills</span>
          </h2>
        </ScrollReveal>

        <div ref={sectionRef} className="space-y-10">
          {skills.map((category) => (
            <div key={category.name} className="skill-category">
              <h3
                className="category-label font-orbitron text-xs tracking-widest uppercase mb-4"
                style={{ color: 'var(--accent)', opacity: 0.7 }}
              >
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill glass-pill font-mono text-xs px-3 py-1.5 cursor-default
                      transition-colors duration-300 text-text-muted
                      hover:text-text hover:border-[rgba(201,169,110,0.15)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
