"use client";

import { useEffect, useRef } from "react";

/**
 * Firecrawl ANIMATION 7 — Large dot-blob decoration.
 *
 * Thousands of tiny dots arranged inside an organic blob whose
 * density is shaped by a centred Gaussian × low-frequency noise.
 * Static (renders once) — no animation loop.
 */
export default function BlobDots({
  width = 800,
  height = 360,
  count = 4500,
  className = "",
  mirrored = false,
}: {
  width?: number;
  height?: number;
  count?: number;
  className?: string;
  mirrored?: boolean;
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
    if (mirrored) {
      ctx.translate(width, 0);
      ctx.scale(-1, 1);
    }

    ctx.clearRect(0, 0, width, height);

    // Cheap pseudo-noise: combine two sine waves at different freqs.
    const noise = (x: number, y: number) =>
      0.5 +
      0.25 * Math.sin(x * 0.011 + y * 0.013) +
      0.25 * Math.sin(x * 0.029 - y * 0.022 + 1.7);

    let placed = 0;
    let attempts = 0;
    while (placed < count && attempts < count * 4) {
      attempts++;
      const x = Math.random() * width;
      const y = Math.random() * height;
      // Centred-elliptical falloff.
      const dx = (x - width / 2) / (width * 0.42);
      const dy = (y - height / 2) / (height * 0.45);
      const r2 = dx * dx + dy * dy;
      const fall = Math.max(0, 1 - r2);
      const density = fall * noise(x, y);
      if (Math.random() > density * 0.95) continue;

      const radius = 0.6 + Math.random() * 0.7;
      const alpha = 0.05 + density * 0.07;
      ctx.fillStyle = `rgba(0, 0, 0, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      placed++;
    }
  }, [width, height, count, mirrored]);

  return (
    <canvas
      ref={ref}
      role="presentation"
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
