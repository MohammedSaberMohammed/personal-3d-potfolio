'use client';

/**
 * CursorGlow — custom glowing cursor for pointer devices.
 *
 * Two layers:
 *   1. Inner dot  — snaps to cursor instantly
 *   2. Outer ring — lerps behind with spring lag; grows on interactive elements
 *
 * Disabled automatically on touch / coarse-pointer devices.
 * Uses RAF loop so it never triggers React re-renders.
 */

import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mX = -200,
      mY = -200;
    let rX = -200,
      rY = -200;
    let isInteractive = false;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      mX = e.clientX;
      mY = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement | null;
      isInteractive = !!t?.closest('button, a, [role="button"], [tabindex="0"]');
    };

    const tick = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;

      if (dot) {
        dot.style.left = `${mX}px`;
        dot.style.top = `${mY}px`;
      }

      rX += (mX - rX) * 0.1;
      rY += (mY - rY) * 0.1;

      if (ring) {
        ring.style.left = `${rX}px`;
        ring.style.top = `${rY}px`;
        const active = isInteractive || document.body.dataset.planetHovered === 'true';
        const sz = active ? 52 : 34;
        ring.style.width = `${sz}px`;
        ring.style.height = `${sz}px`;
        ring.style.borderColor = active ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.35)';
        ring.style.background = active ? 'rgba(255, 255, 255, 0.06)' : 'transparent';
      }

      rafId = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    document.body.style.cursor = 'none';
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <>
      {/* Inner dot — instantaneous */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#ffffff',
          boxShadow: '0 0 8px #ffffff, 0 0 20px rgba(255,255,255,0.3)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9999,
          willChange: 'left, top',
        }}
      />
      {/* Outer ring — lagged + reactive */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: '1px solid rgba(255, 255, 255, 0.35)',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 9998,
          transition:
            'width 0.18s ease, height 0.18s ease, border-color 0.18s ease, background 0.18s ease',
          willChange: 'left, top',
        }}
      />
    </>
  );
}
