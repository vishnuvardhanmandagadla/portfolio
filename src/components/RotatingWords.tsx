"use client";

import { useEffect, useState } from "react";

/**
 * v1-style rotating words underneath the hero name.
 * Cross-fades between items on a fixed interval. Pauses if the user
 * has prefers-reduced-motion set.
 */
export default function RotatingWords({
  words,
  intervalMs = 2200,
  className = "",
}: {
  words: string[];
  intervalMs?: number;
  className?: string;
}) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = setInterval(() => {
      setI((cur) => (cur + 1) % words.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [words.length, intervalMs]);

  // Reserve width based on the longest word — prevents layout shift.
  const longest = words.reduce((a, b) => (a.length >= b.length ? a : b), "");

  return (
    <span className={`relative inline-block align-baseline ${className}`}>
      {/* invisible sizer */}
      <span aria-hidden="true" className="invisible">
        {longest}
      </span>
      {words.map((w, idx) => (
        <span
          key={w}
          aria-hidden={idx !== i}
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: idx === i ? 1 : 0,
          }}
        >
          {w}
        </span>
      ))}
    </span>
  );
}
