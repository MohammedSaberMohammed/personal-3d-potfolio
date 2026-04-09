'use client';

/**
 * Layer 2 — Animated metric counter that rolls up from 0 on scroll-into-view.
 *
 * Uses GSAP `snap: { innerText: 1 }` to count integers.
 * Per V5/V6 spec, used for project achievement metrics like "140+", "177".
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MetricCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}

export default function MetricCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 2,
  className = '',
}: MetricCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const obj = { value: 0 };
    const tween = gsap.to(obj, {
      value: target,
      duration,
      ease: 'power2.out',
      snap: { value: 1 },
      onUpdate: () => {
        el.textContent = `${prefix}${obj.value}${suffix}`;
      },
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none reset',
      },
    });

    return () => {
      tween.kill();
    };
  }, [target, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
