'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal } from '@/data/personal';

gsap.registerPlugin(ScrollTrigger);
import MetricCounter from '@/components/ui/MetricCounter';

function splitIntoChars(el: HTMLElement): HTMLSpanElement[] {
  const text = el.textContent ?? '';
  el.textContent = '';
  return text.split('').map((char) => {
    const span = document.createElement('span');
    span.textContent = char === ' ' ? '\u00A0' : char;
    span.style.display = 'inline-block';
    el.appendChild(span);
    return span;
  });
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const positioningRef = useRef<HTMLParagraphElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const name = nameRef.current;
    const title = titleRef.current;
    const positioning = positioningRef.current;
    const bio = bioRef.current;
    const metrics = metricsRef.current;
    const cta = ctaRef.current;
    if (!section || !name || !title || !positioning || !bio || !metrics || !cta) return;

    const chars = splitIntoChars(name);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.15 });

      tl.from(chars, {
        y: 30,
        opacity: 0,
        stagger: 0.02,
        duration: 0.8,
        ease: 'power3.out',
      });

      tl.from(title, { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');

      tl.from(positioning, { y: 15, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

      tl.from(bio, { y: 15, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

      tl.from(
        metrics.children,
        { y: 15, opacity: 0, stagger: 0.1, duration: 0.5, ease: 'power3.out' },
        '-=0.2'
      );

      tl.from(cta, { y: 10, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.2');

      // Subtle parallax on scroll
      gsap.to(name, {
        y: -80,
        opacity: 0.3,
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 relative"
    >
      <h1
        ref={nameRef}
        className="font-orbitron font-bold leading-tight mb-4 text-text"
        style={{ fontSize: 'clamp(28px, 6vw, 64px)' }}
        aria-label={personal.fullName}
      >
        {personal.fullName}
      </h1>

      <p
        ref={titleRef}
        className="font-mono text-sm md:text-base mb-3"
        style={{ color: 'var(--accent)' }}
      >
        {personal.title}
      </p>

      <p
        ref={positioningRef}
        className="font-mono text-xs md:text-sm text-text-muted max-w-lg leading-relaxed mb-4"
      >
        {personal.positioning}
      </p>

      <p
        ref={bioRef}
        className="font-mono text-xs text-text-muted max-w-md leading-relaxed mb-10 opacity-60"
      >
        {personal.bio}
      </p>

      {/* Subtle metrics */}
      <div ref={metricsRef} className="flex gap-10 mb-10">
        {[
          { value: personal.metrics.years, suffix: '+', label: 'Years' },
          { value: personal.metrics.services, suffix: '+', label: 'Services' },
          { value: personal.metrics.squads, label: 'Squads Led' },
        ].map((m) => (
          <div key={m.label} className="text-center">
            <div className="font-orbitron text-lg font-bold" style={{ color: 'var(--accent)' }}>
              <MetricCounter target={m.value} suffix={m.suffix} />
            </div>
            <div className="font-mono text-[9px] tracking-widest uppercase text-text-muted mt-1">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <a
        ref={ctaRef}
        href="#section-projects"
        className="font-mono text-xs tracking-widest uppercase px-6 py-3 border rounded transition-colors duration-300 hover:bg-[rgba(201,169,110,0.06)]"
        style={{ borderColor: 'rgba(201, 169, 110, 0.25)', color: 'var(--accent)' }}
      >
        Explore My Work
      </a>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 opacity-30" aria-hidden="true">
        <svg
          width="16"
          height="20"
          viewBox="0 0 16 20"
          fill="none"
          style={{ color: 'var(--text-muted)' }}
        >
          <path
            d="M8 2v14M3 11l5 5 5-5"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </section>
  );
}
