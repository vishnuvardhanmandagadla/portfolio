"use client";

import { useEffect, useRef, useState } from "react";

type Token = { text: string; className?: string };

/**
 * Types out a sequence of tokens character by character, respecting
 * className per token (so syntax-coloured snippets feel hand-typed).
 * Triggers when the host element scrolls into view; types only once.
 */
export default function TypewriterCode({
  tokens,
  speedMs = 14,
  startDelayMs = 250,
  className = "",
}: {
  tokens: Token[];
  speedMs?: number;
  startDelayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLPreElement | null>(null);
  const [index, setIndex] = useState(0);

  // Total characters across all tokens.
  const total = tokens.reduce((n, t) => n + t.text.length, 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setIndex(total);
      return;
    }

    let timer: ReturnType<typeof setInterval> | null = null;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      setTimeout(() => {
        timer = setInterval(() => {
          setIndex((i) => {
            if (i >= total) {
              if (timer) clearInterval(timer);
              return i;
            }
            return i + 1;
          });
        }, speedMs);
      }, startDelayMs);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) start();
      },
      { threshold: 0.25 },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer) clearInterval(timer);
    };
  }, [total, speedMs, startDelayMs]);

  // Walk tokens and emit visible portion.
  let remaining = index;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (remaining <= 0) break;
    const take = Math.min(remaining, t.text.length);
    out.push(
      <span key={i} className={t.className}>
        {t.text.slice(0, take)}
      </span>,
    );
    remaining -= take;
    if (take < t.text.length) break;
  }

  return (
    <pre ref={ref} className={className}>
      {out}
      {index < total && (
        <span className="caret inline-block w-[0.55em] -translate-y-[1px] text-white">
          ▌
        </span>
      )}
    </pre>
  );
}
