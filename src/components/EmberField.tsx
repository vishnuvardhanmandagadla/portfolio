"use client";

import { useEffect, useRef } from "react";

/**
 * Floating embers (small dots) drifting up from the bottom of the host.
 * Lightweight canvas; pauses when offscreen and respects reduced-motion.
 */
export default function EmberField({
  density = 28,
  className = "",
}: {
  density?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const parent = canvas.parentElement!;
    const resize = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    type Ember = { x: number; y: number; vx: number; vy: number; r: number; life: number; ttl: number };
    const embers: Ember[] = [];

    const spawn = (): Ember => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      return {
        x: Math.random() * w,
        y: h + Math.random() * 10,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -0.2 - Math.random() * 0.45,
        r: 0.8 + Math.random() * 1.6,
        life: 0,
        ttl: 220 + Math.random() * 320,
      };
    };

    for (let i = 0; i < density; i++) {
      const e = spawn();
      e.y = Math.random() * parent.clientHeight; // Pre-seed across height.
      embers.push(e);
    }

    let visible = true;
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    observer.observe(canvas);

    let raf = 0;
    const tick = () => {
      if (visible) {
        const w = parent.clientWidth;
        const h = parent.clientHeight;
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.life += 1;
          e.x += e.vx;
          e.y += e.vy;
          // Slight horizontal drift.
          e.vx += (Math.random() - 0.5) * 0.012;

          if (e.life > e.ttl || e.y < -10) {
            embers[i] = spawn();
            continue;
          }
          const t = e.life / e.ttl;
          const alpha = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
          ctx.beginPath();
          ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(232, 83, 34, ${0.7 * alpha})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
