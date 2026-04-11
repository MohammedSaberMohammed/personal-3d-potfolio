'use client';

import { useRef, useCallback } from 'react';
import gsap from 'gsap';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMax?: number;
  glowColor?: string;
}

export default function GlassCard({ children, className = '', tiltMax = 8 }: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window;

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isTouchDevice) return;
      const card = cardRef.current;
      if (!card) return;

      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rotateX = (ny - 0.5) * -tiltMax;
      const rotateY = (nx - 0.5) * tiltMax;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1)`;
      card.style.setProperty('--glow-x', `${nx * 100}%`);
      card.style.setProperty('--glow-y', `${ny * 100}%`);
    },
    [tiltMax, isTouchDevice]
  );

  const handleMouseLeave = useCallback(() => {
    if (isTouchDevice) return;
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: 'elastic.out(1, 0.4)',
    });
  }, [isTouchDevice]);

  return (
    <div
      ref={cardRef}
      className={`glass relative overflow-hidden ${className}`}
      style={{ willChange: 'transform' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Inner glow overlay */}
      <div
        className="absolute inset-0 pointer-events-none rounded-[inherit]"
        style={{
          background: `radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), rgba(var(--accent-rgb), 0.02) 0%, transparent 60%)`,
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
