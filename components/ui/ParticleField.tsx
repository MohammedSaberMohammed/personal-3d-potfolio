'use client';

import { useRef, useEffect, useState } from 'react';

/* ── Types ── */
interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  r: number;
  g: number;
  b: number;
  trail: [number, number][];
}

/* ── Config ── */
const DOT_COUNT = 70;
const LINK_DIST = 140;
const MOUSE_R = 200;
const SPARK_PER_BURST = 30;
const SPARK_LIFE = 100;

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -9999, y: -9999 });
  const sparks = useRef<Spark[]>([]);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (window.innerWidth < 768 || 'ontouchstart' in window) {
      setEnabled(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();

    // Main particles
    const dots: Dot[] = Array.from({ length: DOT_COUNT }, () => ({
      x: Math.random() * (w || window.innerWidth),
      y: Math.random() * (h || window.innerHeight),
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.6 + 0.4,
      alpha: Math.random() * 0.18 + 0.05,
    }));

    /* ── Handlers ── */
    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };
    const onLeave = () => {
      mouse.current.x = -9999;
      mouse.current.y = -9999;
    };
    const onClick = (e: MouseEvent) => {
      const pool = sparks.current;
      for (let i = 0; i < SPARK_PER_BURST; i++) {
        const angle = (Math.PI * 2 * i) / SPARK_PER_BURST + (Math.random() - 0.5) * 0.6;
        const speed = 1.5 + Math.random() * 3.5;
        pool.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.5,
          size: Math.random() * 2.2 + 0.8,
          life: SPARK_LIFE + Math.floor(Math.random() * 40),
          maxLife: SPARK_LIFE + 40,
          r: 175 + Math.floor(Math.random() * 50),
          g: 140 + Math.floor(Math.random() * 40),
          b: 80 + Math.floor(Math.random() * 50),
          trail: [],
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    window.addEventListener('click', onClick);

    let raf: number;
    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      const mx = mouse.current.x;
      const my = mouse.current.y;

      /* ── Mouse glow ── */
      if (mx > -1000) {
        const glow = ctx.createRadialGradient(mx, my, 0, mx, my, 130);
        glow.addColorStop(0, 'rgba(201,169,110,0.04)');
        glow.addColorStop(1, 'rgba(201,169,110,0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(mx, my, 130, 0, Math.PI * 2);
        ctx.fill();
      }

      /* ── Update & draw dots ── */
      for (const p of dots) {
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < MOUSE_R && dist > 0) {
          if (dist < 50) {
            // Repulsion very close (prevents clumping)
            const f = ((50 - dist) / 50) * 0.2;
            p.vx += (dx / dist) * f;
            p.vy += (dy / dist) * f;
          } else {
            // Attraction (particles.js style)
            const f = (1 - dist / MOUSE_R) * 0.1;
            p.vx -= (dx / dist) * f;
            p.vy -= (dy / dist) * f;
          }
        }

        p.vx += (Math.random() - 0.5) * 0.01;
        p.vy += (Math.random() - 0.5) * 0.01;
        p.vx *= 0.986;
        p.vy *= 0.986;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,169,110,${p.alpha})`;
        ctx.fill();
      }

      /* ── Connection lines between dots ── */
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            const a = 0.045 * (1 - Math.sqrt(d2) / LINK_DIST);
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.strokeStyle = `rgba(201,169,110,${a})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Connect dots to mouse cursor
        if (mx > -1000) {
          const dx = dots[i].x - mx;
          const dy = dots[i].y - my;
          const d2 = dx * dx + dy * dy;
          if (d2 < MOUSE_R * MOUSE_R) {
            const a = 0.07 * (1 - Math.sqrt(d2) / MOUSE_R);
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(mx, my);
            ctx.strokeStyle = `rgba(201,169,110,${a})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      /* ── Firework sparks ── */
      const pool = sparks.current;
      for (let i = pool.length - 1; i >= 0; i--) {
        const s = pool[i];

        s.trail.push([s.x, s.y]);
        if (s.trail.length > 6) s.trail.shift();

        s.vy += 0.028; // gravity
        s.vx *= 0.978;
        s.vy *= 0.978;
        s.x += s.vx;
        s.y += s.vy;
        s.life--;

        const prog = s.life / s.maxLife;

        // Trail
        for (let t = 0; t < s.trail.length; t++) {
          const ta = (t / s.trail.length) * prog * 0.3;
          const ts = s.size * (t / s.trail.length) * 0.5;
          ctx.beginPath();
          ctx.arc(s.trail[t][0], s.trail[t][1], ts, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${s.r},${s.g},${s.b},${ta})`;
          ctx.fill();
        }

        // Spark head
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * prog, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.r},${s.g},${s.b},${prog * 0.7})`;
        ctx.fill();

        if (s.life <= 0) pool.splice(i, 1);
      }

      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      window.removeEventListener('click', onClick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}
