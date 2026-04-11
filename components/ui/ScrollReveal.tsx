'use client';

import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
  distance?: number;
  rotateY?: number;
  scale?: number;
  className?: string;
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  distance = 40,
  rotateY = 0,
  scale = 1,
  className,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const from: gsap.TweenVars = { opacity: 0, delay };

    if (direction === 'up') from.y = distance;
    else if (direction === 'down') from.y = -distance;
    else if (direction === 'left') {
      from.x = -distance;
      if (rotateY) from.rotateY = rotateY;
    } else if (direction === 'right') {
      from.x = distance;
      if (rotateY) from.rotateY = -rotateY;
    }

    if (scale !== 1) from.scale = scale;

    const ctx = gsap.context(() => {
      gsap.from(el, {
        ...from,
        duration,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    return () => ctx.revert();
  }, [direction, delay, duration, distance, rotateY, scale]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
