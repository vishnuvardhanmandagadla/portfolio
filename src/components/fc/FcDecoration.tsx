"use client";

import { useEffect, useRef } from "react";

/**
 * Firecrawl ANIMATION 5 — `fc-decoration`
 *
 * Canvas of monospace ASCII characters whose density grows toward
 * the centre, producing an organic "data processing" texture.
 * Slowly morphs every ~2.5s by re-sampling characters with a small
 * jitter — gives it a quiet "still alive" feel.
 *
 * Two visual variants via the `tone` prop:
 *  - "neutral" → faint gray on the page background
 *  - "heat"    → faint orange on a dark surface
 */

type Tone = "neutral" | "heat";

const CHARS = ["·", ".", "-", "+", "=", "x", "X", "~", " "];

export default function FcDecoration({
  width = 220,
  height = 160,
  rows = 12,
  cols = 22,
  tone = "neutral",
  morphMs = 2500,
  className = "",
  // Direction the density gradient skews: from the named edge toward centre.
  // Default focuses density at the bottom centre.
  focus = "bottom-centre",
}: {
  width?: number;
  height?: number;
  rows?: number;
  cols?: number;
  tone?: Tone;
  morphMs?: number;
  className?: string;
  focus?: "bottom-centre" | "centre" | "top-centre" | "left-centre" | "right-centre";
}) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    const cellW = width / cols;
    const cellH = height / rows;
    const fontSize = Math.min(cellH * 0.85, cellW * 1.05);
    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    const focusXY = (() => {
      switch (focus) {
        case "centre":        return [0.5, 0.5];
        case "top-centre":    return [0.5, 0.18];
        case "left-centre":   return [0.18, 0.5];
        case "right-centre":  return [0.82, 0.5];
        case "bottom-centre":
        default:              return [0.5, 0.85];
      }
    })();

    const baseColor = tone === "heat" ? "233, 82, 25" : "0, 0, 0";

    const draw = (jitterSeed: number) => {
      ctx.clearRect(0, 0, width, height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const v = r / (rows - 1);
          const dx = u - focusXY[0];
          const dy = v - focusXY[1];
          // Distance squared, scaled — denser closer to focus.
          const d = Math.sqrt(dx * dx + dy * dy);
          const density = Math.max(0, 1 - d * 1.65);
          // Tiny per-cell jitter so the field lives.
          const jitter =
            0.5 +
            0.5 *
              Math.sin(
                (r * 13.37 + c * 7.91 + jitterSeed * 0.015) * 0.8,
              );
          const t = Math.pow(density, 1.6) * (0.65 + 0.35 * jitter);
          if (t < 0.04) continue;
          const charIdx = Math.min(
            CHARS.length - 1,
            Math.floor(t * (CHARS.length - 0.001)),
          );
          const alpha = (tone === "heat" ? 0.55 : 0.18) * t;
          ctx.fillStyle = `rgba(${baseColor}, ${alpha.toFixed(3)})`;
          ctx.fillText(
            CHARS[charIdx],
            c * cellW + cellW / 2,
            r * cellH + cellH / 2,
          );
        }
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seed = Math.random() * 1000;
    draw(seed);

    if (reduced) return;

    const id = setInterval(() => {
      seed += 1;
      draw(seed);
    }, morphMs);

    return () => clearInterval(id);
  }, [width, height, rows, cols, tone, morphMs, focus]);

  return (
    <canvas
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={className}
    />
  );
}
