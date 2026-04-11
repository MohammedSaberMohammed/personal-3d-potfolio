'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { personal } from '@/data/personal';
import GlassCard from '@/components/ui/GlassCard';

gsap.registerPlugin(ScrollTrigger);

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

function LinkedInIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.064 2.064 0 110-4.128 2.064 2.064 0 010 4.128zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}

const CONTACT_LINKS = [
  {
    label: 'LinkedIn',
    icon: LinkedInIcon,
    href: personal.linkedin,
    description: 'Connect professionally',
  },
  {
    label: 'GitHub',
    icon: GitHubIcon,
    href: personal.github,
    description: 'Explore my code',
  },
  {
    label: 'Email',
    icon: EmailIcon,
    href: `mailto:${personal.email}`,
    description: personal.email,
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const cvRef = useRef<HTMLAnchorElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const linksEl = linksRef.current;
    const cv = cvRef.current;
    if (!section || !heading || !linksEl || !cv) return;

    const chars = splitIntoChars(heading);

    const ctx = gsap.context(() => {
      gsap.from(chars, {
        y: 25,
        opacity: 0,
        stagger: 0.02,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 60%',
        },
      });

      gsap.from(linksEl.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 55%',
        },
      });

      gsap.from(cv, {
        scale: 0.95,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 50%',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="section-contact"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-20"
    >
      <h2
        ref={headingRef}
        className="font-orbitron font-bold text-3xl md:text-5xl mb-12 leading-tight"
        style={{ color: 'var(--accent)' }}
        aria-label="Let's Build Something Extraordinary"
      >
        {`Let's Build Something\u00A0Extraordinary`}
      </h2>

      <div ref={linksRef} className="flex flex-col sm:flex-row gap-4 mb-10 w-full max-w-xl">
        {CONTACT_LINKS.map((link) => (
          <GlassCard key={link.label} className="flex-1" tiltMax={4}>
            <a
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="flex flex-col items-center gap-3 px-6 py-5 group"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="transition-colors duration-300 group-hover:text-[var(--accent)]">
                <link.icon />
              </span>
              <span
                className="font-orbitron text-xs tracking-widest uppercase transition-colors duration-300 group-hover:text-text"
                style={{ color: 'var(--accent)' }}
              >
                {link.label}
              </span>
              <span className="font-mono text-[10px] text-text-muted">{link.description}</span>
            </a>
          </GlassCard>
        ))}
      </div>

      <a
        ref={cvRef}
        href="/cv.pdf"
        download
        className="font-mono text-xs tracking-widest uppercase px-8 py-3 border rounded transition-colors duration-300 hover:bg-[rgba(201,169,110,0.06)]"
        style={{
          borderColor: 'rgba(201, 169, 110, 0.25)',
          color: 'var(--accent)',
        }}
      >
        Download CV
      </a>

      <p className="font-mono text-[10px] text-text-muted mt-20 opacity-40">
        {new Date().getFullYear()} Mohammed Saber Mohammed
      </p>
    </section>
  );
}
