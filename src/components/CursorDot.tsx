"use client";

import { useEffect, useRef } from "react";

/**
 * Trail of small dots following the cursor with springy lerp.
 * Uses a single canvas + RAF loop. Skips on coarse pointers (touch) and
 * when the user prefers reduced motion.
 */
export default function CursorDot() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    const TRAIL_LEN = 14;
    const trail = Array.from({ length: TRAIL_LEN }, () => ({ x: -100, y: -100 }));
    const target = { x: -100, y: -100 };

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    let rafId = 0;
    const tick = () => {
      // Lerp head toward target.
      trail[0].x += (target.x - trail[0].x) * 0.28;
      trail[0].y += (target.y - trail[0].y) * 0.28;
      // Each subsequent dot follows the previous.
      for (let i = 1; i < TRAIL_LEN; i++) {
        trail[i].x += (trail[i - 1].x - trail[i].x) * 0.32;
        trail[i].y += (trail[i - 1].y - trail[i].y) * 0.32;
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = 0; i < TRAIL_LEN; i++) {
        const t = 1 - i / TRAIL_LEN;
        const r = 1 + t * 4.2;
        ctx.beginPath();
        ctx.arc(trail[i].x, trail[i].y, r, 0, Math.PI * 2);
        // Head is brighter accent, tail fades to soft.
        ctx.fillStyle = `rgba(232, 83, 34, ${0.15 + t * 0.55})`;
        ctx.fill();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
