'use client';

/**
 * RingCursor — custom ring cursor that replaces the OS cursor.
 *
 * A 1px border circle that:
 * - Follows the real mouse position (converted from normalized store coords)
 * - Expands to 44px on interactive element hover (.cursor-interactive elements)
 * - Shows a crosshair transform when dragging (isScrolling = true in store)
 *
 * Uses CSS transitions for smooth interpolation.
 * Per spec: "Custom ring cursor: expands on hover, transforms to drag icon".
 * Per T015.
 */

import { useEffect, useRef } from 'react';
import { usePortfolioStore } from '@/store/usePortfolioStore';

const RING_SIZE_DEFAULT = 28;
const RING_SIZE_HOVER = 44;

export default function RingCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const isScrolling = usePortfolioStore((s) => s.isScrolling);
  const isHovering = useRef(false);

  // Track real cursor position via mousemove for pixel-accurate placement
  useEffect(() => {
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;

    function onMouseMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          const el = ringRef.current;
          if (!el) return;
          el.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%, -50%)`;
        });
      }
    }

    function onMouseOver(e: MouseEvent) {
      const target = e.target as Element | null;
      const interactive = target?.closest('[data-cursor-interactive], button, a, [role="button"]');
      if (interactive) {
        isHovering.current = true;
        ringRef.current?.classList.add('expanded');
      }
    }

    function onMouseOut(e: MouseEvent) {
      const target = e.relatedTarget as Element | null;
      const interactive = target?.closest('[data-cursor-interactive], button, a, [role="button"]');
      if (!interactive) {
        isHovering.current = false;
        ringRef.current?.classList.remove('expanded');
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mouseout', onMouseOut);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  // Toggle drag style when scrolling
  useEffect(() => {
    if (isScrolling) {
      ringRef.current?.classList.add('drag');
    } else {
      ringRef.current?.classList.remove('drag');
    }
  }, [isScrolling]);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: RING_SIZE_DEFAULT,
          height: RING_SIZE_DEFAULT,
          borderRadius: '50%',
          border: '1px solid #00F0FF',
          pointerEvents: 'none',
          zIndex: 9999,
          mixBlendMode: 'difference',
          transition: 'width 0.15s ease, height 0.15s ease, border-color 0.15s ease',
          willChange: 'transform',
        }}
      />
      <style>{`
        div[aria-hidden="true"].expanded {
          width: ${RING_SIZE_HOVER}px !important;
          height: ${RING_SIZE_HOVER}px !important;
          border-color: #F0F0F0 !important;
        }
        div[aria-hidden="true"].drag {
          border-style: dashed !important;
        }
      `}</style>
    </>
  );
}
