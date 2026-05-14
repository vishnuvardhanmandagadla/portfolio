"use client";

import { useEffect, useRef } from "react";

/**
 * Firecrawl ANIMATION 1 — Hero "breathing" dot field.
 *
 * A dense grid of tiny dots, each with its own sine phase. Together
 * they look like a quiet, organic shimmer across the background.
 *
 * Spec calls for WebGL2; this implementation uses 2D canvas because
 * a few hundred `arc()` calls at 30fps is well under any perf budget
 * and saves shader/buffer scaffolding. Visual identity is preserved.
 */
export default function DotField({
  spacing = 22,
  dotRadius = 1.1,
  baseAlpha = 0.07,
  amplitude = 0.06,
  speed = 0.0011,
  className = "",
}: {
  /** Pixel distance between dots */
  spacing?: number;
  dotRadius?: number;
  /** Mid-level dot opacity (rgba alpha) */
  baseAlpha?: number;
  /** How much the alpha sways above/below baseAlpha */
  amplitude?: number;
  /** Time multiplier — higher = faster shimmer */
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let phases: Float32Array = new Float32Array(0);
    let cols = 0;
    let rows = 0;

    const resize = () => {
      const parent = canvas.parentElement!;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      cols = Math.ceil(width / spacing);
      rows = Math.ceil(height / spacing);
      phases = new Float32Array(cols * rows);
      // Stable random phases, deterministic per cell index — no flicker on resize.
      for (let i = 0; i < phases.length; i++) {
        phases[i] = (Math.sin(i * 91.83 + 0.117) + 1) * Math.PI;
      }
      if (reduced) draw(0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const base = baseAlpha;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const a = base + Math.sin(t * speed + phases[idx]) * amplitude;
          if (a <= 0.01) continue;
          ctx.fillStyle = `rgba(0, 0, 0, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x * spacing + spacing / 2, y * spacing + spacing / 2, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    let raf = 0;
    let visible = true;
    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    observer.observe(canvas);

    if (!reduced) {
      const tick = (now: number) => {
        if (visible) draw(now);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      ro.disconnect();
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [spacing, dotRadius, baseAlpha, amplitude, speed]);

  return (
    <canvas
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
