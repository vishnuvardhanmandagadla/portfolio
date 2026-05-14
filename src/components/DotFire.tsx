"use client";

import { useEffect, useRef } from "react";

/**
 * Classic Doom-style ASCII fire rendered as a canvas of dots.
 *
 * Algorithm: bottom row is seeded with the hottest palette indices.
 * Every frame, each cell above is set to a slightly-decayed sample of
 * the cell below (with horizontal jitter — the "wind"). The result is
 * a flickering plume of embers that never repeats.
 */

type DotFireProps = {
  /** Grid width in cells */
  cols?: number;
  /** Grid height in cells */
  rows?: number;
  /** CSS pixel size per cell (also doubles as font size) */
  cellSize?: number;
  /** Decay rate — higher = shorter flames */
  decay?: number;
  /** 0 = no wind, 1 = strong wind. Negative blows left. */
  wind?: number;
  className?: string;
  ariaLabel?: string;
};

// Fire palette — indices map onto a warm gradient ending in our accent orange.
// 0 = cold (transparent), max = hot white-yellow core.
const PALETTE: string[] = [
  "rgba(0,0,0,0)",
  "rgba(232, 83, 34, 0.10)", // accent, faint
  "rgba(232, 83, 34, 0.18)",
  "rgba(232, 83, 34, 0.28)",
  "rgba(232, 83, 34, 0.42)",
  "rgba(238, 110, 38, 0.55)",
  "rgba(244, 138, 42, 0.7)",
  "rgba(248, 167, 60, 0.82)",
  "rgba(252, 196, 90, 0.92)",
  "rgba(254, 222, 130, 1)",
  "rgba(255, 240, 180, 1)",
  "rgba(255, 250, 220, 1)",
];
const HOTTEST = PALETTE.length - 1;

export default function DotFire({
  cols = 90,
  rows = 36,
  cellSize = 6,
  decay = 1.2,
  wind = 0.05,
  className = "",
  ariaLabel = "decorative dot fire animation",
}: DotFireProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = cols * cellSize * dpr;
    canvas.height = rows * cellSize * dpr;
    canvas.style.width = `${cols * cellSize}px`;
    canvas.style.height = `${rows * cellSize}px`;
    ctx.scale(dpr, dpr);

    // Heat buffer — flat array, row-major.
    const size = cols * rows;
    const buf = new Uint8Array(size);

    // Seed the bottom row with HOTTEST.
    for (let x = 0; x < cols; x++) {
      buf[(rows - 1) * cols + x] = HOTTEST;
    }

    // Reduced-motion users get a static plume — render once and bail.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Pause when offscreen to save CPU.
    const observer = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0].isIntersecting;
      },
      { threshold: 0 },
    );
    observer.observe(canvas);

    const step = () => {
      // Propagate fire upward.
      for (let y = 1; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Random horizontal sample point on the row below — this is the "wind".
          const drift = Math.floor(Math.random() * 3) - 1 + Math.sign(wind) * (Math.random() < Math.abs(wind) ? 1 : 0);
          const sx = Math.max(0, Math.min(cols - 1, x + drift));
          const src = buf[y * cols + sx];
          // Decay by a small random amount.
          const next = Math.max(0, src - Math.floor(Math.random() * decay * 2));
          buf[(y - 1) * cols + x] = next;
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, cols * cellSize, rows * cellSize);
      // Render as dots (small filled circles) for the "ember dot" feel.
      const r = Math.max(1, cellSize * 0.32);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const heat = buf[y * cols + x];
          if (heat === 0) continue;
          ctx.fillStyle = PALETTE[Math.min(HOTTEST, heat)];
          ctx.beginPath();
          ctx.arc(
            x * cellSize + cellSize / 2,
            y * cellSize + cellSize / 2,
            r,
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
    };

    let last = 0;
    // Throttle to ~30fps — fire doesn't need 60.
    const interval = 1000 / 30;

    const tick = (t: number) => {
      if (!reducedMotion && visibleRef.current && t - last >= interval) {
        last = t;
        step();
        draw();
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    // Initial draw + start loop.
    draw();
    if (reducedMotion) {
      // Run a few iterations so the static frame looks like real fire.
      for (let i = 0; i < 60; i++) step();
      draw();
    } else {
      rafRef.current = requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [cols, rows, cellSize, decay, wind]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={ariaLabel}
      className={className}
    />
  );
}
