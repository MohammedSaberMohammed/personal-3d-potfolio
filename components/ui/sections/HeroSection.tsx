'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal } from '@/data/personal';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation — plays immediately on load
      const tl = gsap.timeline();
      tl.from(nameRef.current, { y: 80, opacity: 0, duration: 1.2, ease: 'power3.out' })
        .from(titleRef.current, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from(
          taglineRef.current,
          { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' },
          '-=0.3'
        );

      // Parallax on scroll — elements move up at different speeds
      gsap.to(nameRef.current, {
        y: -100,
        opacity: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to(titleRef.current, {
        y: -60,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '30% top',
          end: 'bottom top',
          scrub: 1,
        },
      });
      gsap.to(taglineRef.current, {
        y: -40,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: '40% top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex flex-col items-center justify-center min-h-screen px-6 text-center"
    >
      <h1
        ref={nameRef}
        className="font-orbitron text-4xl md:text-7xl font-bold text-text-primary neon-text-cyan glitch-text"
        data-text={personal.fullName.toUpperCase()}
      >
        {personal.fullName.toUpperCase()}
      </h1>

      <p ref={titleRef} className="mt-4 font-exo text-lg md:text-2xl text-neon-cyan tracking-wide">
        {personal.title}
      </p>

      <p
        ref={taglineRef}
        className="mt-3 max-w-2xl font-exo text-sm md:text-base text-text-muted leading-relaxed"
      >
        {personal.tagline}
      </p>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 animate-bounce">
        <svg
          className="w-6 h-6 text-neon-cyan/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}
