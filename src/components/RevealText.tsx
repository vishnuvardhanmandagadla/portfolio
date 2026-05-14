"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Letter-by-letter rise+fade reveal. Splits on spaces so words don't
 * break across lines. Honours prefers-reduced-motion.
 */
export default function RevealText({
  children,
  delay = 0,
  staggerMs = 22,
  as: As = "span",
  className = "",
}: {
  children: string;
  delay?: number;
  staggerMs?: number;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setShown(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  // Split on whitespace, keep word groups intact.
  const words = children.split(/(\s+)/);

  return (
    <As
      ref={ref as React.RefObject<HTMLHeadingElement & HTMLParagraphElement & HTMLSpanElement>}
      className={className}
    >
      {words.map((word, wi) => {
        if (/^\s+$/.test(word)) return <span key={wi}>{word}</span>;
        return (
          <span key={wi} className="inline-block whitespace-nowrap">
            {word.split("").map((ch, ci) => {
              const total = words.slice(0, wi).reduce((n, w) => n + w.length, 0) + ci;
              return (
                <span
                  key={ci}
                  className="inline-block will-change-transform"
                  style={{
                    transitionProperty: "opacity, transform",
                    transitionDuration: "560ms",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                    transitionDelay: `${total * staggerMs}ms`,
                    opacity: shown ? 1 : 0,
                    transform: shown ? "translateY(0)" : "translateY(0.45em)",
                  }}
                >
                  {ch}
                </span>
              );
            })}
          </span>
        );
      })}
    </As>
  );
}
