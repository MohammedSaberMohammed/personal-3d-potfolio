'use client';

/**
 * Layer 1 ambient — gradient mesh blobs as zone atmosphere.
 *
 * Five large softly-blurred color blobs, one per zone. Each blob:
 *   - drifts continuously on a 15s yoyo loop (Layer 1 "breathing")
 *   - fades in/out based on the active section in useUIStore
 *
 * Per V5 spec colors:
 *   Plaza   — cyan,    centered
 *   Forge   — green,   left-biased
 *   Archive — purple,  right-biased
 *   Mainframe — amber, bottom-centered
 *   Signal Tower — magenta, top-centered
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useUIStore } from '@/store/useUIStore';

interface BlobSpec {
  id: string;
  color: string;
  x: string;
  y: string;
  drift: { x: number; y: number };
}

const BLOBS: BlobSpec[] = [
  { id: 'plaza', color: 'rgba(0, 240, 255, 0.18)', x: '50%', y: '40%', drift: { x: 80, y: -60 } },
  { id: 'forge', color: 'rgba(0, 255, 65, 0.16)', x: '20%', y: '55%', drift: { x: -60, y: 80 } },
  {
    id: 'archive',
    color: 'rgba(139, 0, 255, 0.18)',
    x: '80%',
    y: '50%',
    drift: { x: 70, y: -50 },
  },
  {
    id: 'mainframe',
    color: 'rgba(255, 184, 0, 0.14)',
    x: '50%',
    y: '80%',
    drift: { x: -80, y: -70 },
  },
  {
    id: 'signal',
    color: 'rgba(255, 0, 229, 0.16)',
    x: '50%',
    y: '15%',
    drift: { x: 60, y: 90 },
  },
];

export default function MeshBlobs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blobRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeSection = useUIStore((s) => s.activeSection);

  // Drift each blob on its own yoyo loop — runs forever (Layer 1 ambient).
  useEffect(() => {
    const ctx = gsap.context(() => {
      blobRefs.current.forEach((blob, i) => {
        if (!blob) return;
        const drift = BLOBS[i].drift;
        gsap.to(blob, {
          x: `+=${drift.x}`,
          y: `+=${drift.y}`,
          duration: 15 + i * 2, // stagger so they don't all peak at once
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Drive opacity from active section. Each section emphasizes a different blob,
  // but we always keep at least 2 visible so transitions feel atmospheric not stark.
  const opacityFor = (idx: number): number => {
    if (idx === activeSection) return 1;
    if (Math.abs(idx - activeSection) === 1) return 0.45;
    return 0.15;
  };

  return (
    <div ref={containerRef} aria-hidden="true">
      {BLOBS.map((blob, i) => (
        <div
          key={blob.id}
          ref={(el) => {
            blobRefs.current[i] = el;
          }}
          className="zone-blob"
          style={{
            background: `radial-gradient(circle, ${blob.color}, transparent 65%)`,
            left: blob.x,
            top: blob.y,
            transform: 'translate(-50%, -50%)',
            opacity: opacityFor(i),
          }}
        />
      ))}
    </div>
  );
}
