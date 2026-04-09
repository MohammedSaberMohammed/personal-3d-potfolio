'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal } from '@/data/personal';
import { ContactForm } from '@/components/ui/ContactForm';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const setRef = (i: number) => (el: HTMLElement | null) => {
    itemsRef.current[i] = el;
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          y: 20,
          opacity: 0,
          duration: 0.5,
          delay: i * 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        });
      });
    }, sectionRef);
    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="min-h-screen px-6 py-24 max-w-2xl mx-auto text-center">
      <h2
        ref={setRef(0)}
        className="font-orbitron text-3xl md:text-5xl text-neon-magenta neon-text-amber mb-12"
      >
        THE SIGNAL TOWER
      </h2>

      <a
        ref={setRef(1)}
        href={`mailto:${personal.email}`}
        className="inline-block font-mono text-sm text-neon-cyan hover:text-neon-magenta transition-colors mb-8"
      >
        {personal.email}
      </a>

      <div
        ref={setRef(2) as React.Ref<HTMLDivElement>}
        className="flex justify-center gap-3 mb-10 flex-wrap"
      >
        {personal.socialLinks.map((link) => (
          <a
            key={link.platform}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel px-4 py-2 font-mono text-xs text-text-primary border border-neon-magenta/20 hover:border-neon-magenta/50 hover:bg-neon-magenta/10 transition-all"
          >
            {link.label}
          </a>
        ))}
      </div>

      {personal.cvUrl && (
        <a
          ref={setRef(3)}
          href={personal.cvUrl}
          download
          className="inline-block font-orbitron text-xs tracking-wider text-neon-magenta border border-neon-magenta/30 px-5 py-2 mb-10 hover:bg-neon-magenta/10 transition-all"
        >
          DOWNLOAD CV
        </a>
      )}

      <div ref={setRef(4) as React.Ref<HTMLDivElement>}>
        <ContactForm />
      </div>
    </section>
  );
}
