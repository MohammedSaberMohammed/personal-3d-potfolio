'use client';

import React, { useRef, useCallback } from 'react';
import gsap from 'gsap';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  tiltMax?: number;
  scale?: number;
  glowColor?: string;
  borderColor?: string;
}

export default function GlassCard({
  children,
  className = '',
  tiltMax = 12,
  scale = 1.02,
  glowColor = 'rgba(0, 240, 255, 0.08)',
  borderColor = 'rgba(0, 240, 255, 0.12)',
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = cardRef.current;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rotateX = (ny - 0.5) * -tiltMax;
      const rotateY = (nx - 0.5) * tiltMax;
      const angle = Math.atan2(ny - 0.5, nx - 0.5) * (180 / Math.PI);

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${scale},${scale},1)`;
      card.style.setProperty('--mouse-angle', `${angle}deg`);
      card.style.setProperty('--glow-x', `${nx * 100}%`);
      card.style.setProperty('--glow-y', `${ny * 100}%`);
    },
    [tiltMax, scale]
  );

  const handleMouseLeave = useCallback(() => {
    const card = cardRef.current;
    if (!card) return;
    gsap.to(card, {
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)',
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
    card.style.setProperty('--glow-x', '50%');
    card.style.setProperty('--glow-y', '50%');
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
      style={{
        background:
          'linear-gradient(135deg, rgba(0,240,255,0.03), rgba(139,0,255,0.05), rgba(255,0,229,0.03))',
        backdropFilter: 'blur(20px) saturate(1.4)',
        border: `1px solid ${borderColor}`,
        borderRadius: '16px',
        boxShadow: `0 8px 32px rgba(0,0,0,0.4), inset 0 0 60px ${glowColor}`,
        willChange: 'transform',
      }}
    >
      {/* Inner light refraction layer */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at var(--glow-x, 50%) var(--glow-y, 50%), ${glowColor}, transparent 60%)`,
          borderRadius: '16px',
        }}
      />
      {/* Holographic sheen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(var(--mouse-angle, 135deg), transparent 30%, rgba(255,255,255,0.04) 50%, transparent 70%)`,
          borderRadius: '16px',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
