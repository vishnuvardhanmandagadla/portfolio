"use client";

import { useEffect, useRef } from "react";

/**
 * Firecrawl ANIMATION 5 — `fc-decoration`
 *
 * Re-implementation aligned with the actual Firecrawl source pattern
 * (renderAsciiFrame + setupAsciiCanvas — pre-authored multi-line
 * ASCII frames swapped over time). Far more deliberate-looking than
 * a procedural per-cell noise field.
 *
 * Each frame is a `\n`-separated string. The component picks the
 * longest line to size the canvas, then cycles frames every
 * `frameMs` with a brief crossfade.
 */

type Tone = "neutral" | "heat";

const NEUTRAL_FRAMES: string[] = [
  // Density gradient toward bottom-centre — "data settling" texture.
  `


              · · · · · · ·
            · · · · · · · · ·
          · - · . - · . - · . -
        · - = · - = · - = · - = ·
      · = + = · = + = · = + = · = +
    - + x + - + x + - + x + - + x + -
  + x X x + x X x + x X x + x X x + x X +
  X X X X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X`,
  `


                · · · · · · ·
              · . - · . - · . -
            · - = · - = · - = · -
          - = + - = + - = + - = + -
        = + x = + x = + x = + x = + x
      + x X x + x X x + x X x + x X x +
    x X X X x X X X x X X X x X X X x X X
    X X X X X X X X X X X X X X X X X X X
    X X X X X X X X X X X X X X X X X X X`,
  `


            · · · · · · · · ·
          · . - . - · . - · . - ·
        · - = - = · - = · - = · - = ·
      · - = + = + = + = + = + = + = + ·
    · = + x + x + x + x + x + x + x + = ·
  - + x X x X x X x X x X x X x X x + -
  X X X X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X`,
];

const HEAT_FRAMES: string[] = [
  // Tighter, hotter — for use over dark surfaces (orange tint).
  `

              · . . · . . ·
            . - · . - · . - ·
          - = - = - = - = - = -
        = + = + = + = + = + = + =
      + x + x + x + x + x + x + x +
    x X x X x X x X x X x X x X x X x
  X X X X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X`,
  `

                · · · · · ·
              . - . - . - .
            - = - = - = - = -
          = + = + = + = + = + =
        + x + x + x + x + x + x +
      x X x X x X x X x X x X x X x
    X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X`,
  `

              · . - . - . ·
            . - = - = - = -
          - = + = + = + = + -
        = + x + x + x + x + x =
      + x X x X x X x X x X x X +
    x X X X x X X X x X X X x X X X x
  X X X X X X X X X X X X X X X X X X X X
  X X X X X X X X X X X X X X X X X X X X`,
];

export default function FcDecoration({
  width = 240,
  height = 160,
  tone = "neutral",
  frameMs = 1500,
  className = "",
}: {
  width?: number;
  height?: number;
  tone?: Tone;
  /** ms per frame (each frame holds, then crossfades to next) */
  frameMs?: number;
  className?: string;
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

    const frames = tone === "heat" ? HEAT_FRAMES : NEUTRAL_FRAMES;

    // Determine cell sizing from the largest frame.
    let maxCols = 0;
    let maxRows = 0;
    for (const frame of frames) {
      const lines = frame.split("\n");
      maxRows = Math.max(maxRows, lines.length);
      for (const line of lines) maxCols = Math.max(maxCols, line.length);
    }
    const cellW = width / maxCols;
    const cellH = height / maxRows;
    const fontSize = Math.min(cellH * 1.05, cellW * 1.4);

    ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textBaseline = "top";

    const baseRGB = tone === "heat" ? "233, 82, 25" : "0, 0, 0";

    /** Draw a single frame at a given alpha multiplier (0..1). */
    const drawFrame = (frameIdx: number, alphaMul: number) => {
      if (alphaMul <= 0) return;
      const lines = frames[frameIdx].split("\n");
      for (let r = 0; r < lines.length; r++) {
        const line = lines[r];
        for (let c = 0; c < line.length; c++) {
          const ch = line[c];
          if (ch === " " || ch === "\t") continue;
          // Density-aware alpha: heavier glyphs get more ink.
          let glyphAlpha = 0.18;
          if (ch === "·" || ch === ".") glyphAlpha = 0.14;
          else if (ch === "-") glyphAlpha = 0.22;
          else if (ch === "=") glyphAlpha = 0.32;
          else if (ch === "+") glyphAlpha = 0.4;
          else if (ch === "x") glyphAlpha = 0.5;
          else if (ch === "X") glyphAlpha = 0.6;
          if (tone === "heat") glyphAlpha *= 1.4;
          ctx.fillStyle = `rgba(${baseRGB}, ${(glyphAlpha * alphaMul).toFixed(3)})`;
          ctx.fillText(ch, c * cellW, r * cellH);
        }
      }
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let curIdx = 0;
    let nextIdx = 1 % frames.length;
    let phaseStart = performance.now();
    let raf = 0;
    let visible = true;

    const observer = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    observer.observe(canvas);

    const HOLD = frameMs * 0.78;
    const FADE = frameMs * 0.22;

    // Initial paint.
    ctx.clearRect(0, 0, width, height);
    drawFrame(curIdx, 1);

    if (reduced) return;

    const loop = (now: number) => {
      if (visible) {
        const t = now - phaseStart;
        ctx.clearRect(0, 0, width, height);
        if (t < HOLD) {
          drawFrame(curIdx, 1);
        } else if (t < HOLD + FADE) {
          const k = (t - HOLD) / FADE;
          // Smooth crossfade between the two frames.
          drawFrame(curIdx, 1 - k);
          drawFrame(nextIdx, k);
        } else {
          // Advance.
          curIdx = nextIdx;
          nextIdx = (curIdx + 1) % frames.length;
          phaseStart = now;
          drawFrame(curIdx, 1);
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [width, height, tone, frameMs]);

  return (
    <canvas
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={className}
    />
  );
}
