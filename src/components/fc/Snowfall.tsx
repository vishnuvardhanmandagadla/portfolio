"use client";

import { useMemo } from "react";

/**
 * Firecrawl ANIMATION 9 — Snowfall sparkles.
 * Tiny `*` glyphs drifting down + rotating + fading. CSS-only via
 * the `snowfall` keyframe; positions are randomised at mount time.
 */
export default function Snowfall({
  count = 14,
  className = "",
}: {
  count?: number;
  className?: string;
}) {
  const flakes = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        left: Math.random() * 100,
        top: Math.random() * 30,
        delay: Math.random() * 4,
        duration: 2 + Math.random() * 3,
        size: 8 + Math.random() * 6,
      })),
    [count],
  );

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className="absolute font-mono text-foreground/30"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            fontSize: `${f.size}px`,
            animation: `snowfall ${f.duration}s ease-out ${f.delay}s infinite`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
