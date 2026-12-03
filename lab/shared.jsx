import React, { useEffect, useRef, useState } from "react";
import { createGrain } from "./grain.js";

/* shared lab pieces: the gradient canvas, text + motion helpers */

/* grain looks — all repaint the same extracted light field */
export const LOOKS = {
  dark:   { colorMix: 1, c1: "#140703", c2: "#D9450B", c3: "#FFD9A8", amount: 13 }, // char → ember → peach
  hero:   { colorMix: 1, c1: "#140703", c2: "#D9450B", c3: "#FFD9A8", amount: 13, wind: [0.017, 0.016] }, // dark; drifts towards the top-left at the original speed
  bright: { colorMix: 1, c1: "#B92E04", c2: "#F5540F", c3: "#FFB877", amount: 12 }, // all-orange field
  light:  { colorMix: 1, c1: "#FFFDFA", c2: "#FFDCC2", c3: "#FF5A14", amount: 6 },  // white with orange smoke
  mist:   { colorMix: 1, c1: "#F4F2EE", c2: "#FF9A5A", c3: "#E83D08", amount: 12, motion: 0.9, speed: 0.55, flow: 2.4 }, // page bone → peach → ember, slow drift
};

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const touch = () => window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ── shared pieces ──────────────────────────────────────── */
/* the full page's intro drives the hero's own canvas through this */
export const introBus = { active: false, apis: new Set() };

export function Grain({ look = "dark", className = "", intro = false }) {
  const ref = useRef(null);
  useEffect(() => {
    let api;
    const led = intro && introBus.active;
    const cfg = led ? { ...LOOKS[look], spread: 0, a1: LOOKS.light.c1, a2: LOOKS.light.c2, a3: LOOKS.light.c3 } : LOOKS[look];
    try { api = createGrain(ref.current, cfg); } catch (err) { console.error(err); }
    if (led && api) introBus.apis.add(api);
    return () => { introBus.apis.delete(api); api?.destroy(); };
  }, [look]);
  return <canvas className={`grain-cv grain-${look} ${className}`} ref={ref} aria-hidden="true" />;
}

/* letters rise out of a mask, one after another */
export function Chars({ text, start = 0 }) {
  return (
    <span className="chars" aria-label={text}>
      {[...text].map((c, i) => (
        <span className="ch" aria-hidden="true" key={i} style={{ "--i": start + i }}>{c === " " ? " " : c}</span>
      ))}
    </span>
  );
}

export function useMagnet(strength = 0.14) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || touch() || reduced()) return;
    el.style.transition = "transform 0.3s cubic-bezier(0.22,1,0.36,1)";
    const move = e => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength * 1.2}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); };
  }, [strength]);
  return ref;
}

/* a strip that drifts on its own and surges with scroll speed */
export function useMarquee(dir = 1, base = 0.045) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let x = 0, raf, lastY = window.scrollY, lastT = performance.now(), vel = 0;
    const loop = t => {
      const dt = Math.min(t - lastT, 50); lastT = t;
      const y = window.scrollY;
      vel += ((y - lastY) / Math.max(dt, 1) - vel) * 0.12;
      lastY = y;
      const half = el.scrollWidth / 2;
      if (half > 0) {
        x = (x + (base + Math.min(Math.abs(vel) * 0.9, 2.2)) * dt) % half;
        el.style.transform = `translate3d(${dir > 0 ? -x : x - half}px,0,0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [dir, base]);
  return ref;
}

/* words ink in one by one as the block scrolls through the viewport */
export function useScrub() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll(".w")];
    if (reduced()) { words.forEach(w => (w.style.opacity = 1)); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.88 - r.top) / (vh * 0.48 + r.height * 0.55), 0), 1);
      if (Math.abs(p - last) > 0.002) {
        last = p;
        const n = words.length;
        words.forEach((w, i) => {
          const k = Math.min(Math.max(p * (n + 2) - i, 0), 1);
          w.style.opacity = 0.13 + 0.87 * k;
        });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return ref;
}

export function useISTClock() {
  const [time, setTime] = useState("00:00:00");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}
