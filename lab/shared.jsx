import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createGrain } from "./grain.js";

/* shared lab pieces: the gradient canvas, text + motion helpers */

/* grain looks — all repaint the same extracted light field */
// grain amounts raised a little on 2026-12-03 (trial). To revert: dark 13, hero 13, bright 12, light 6, mist 12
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

/* Phones allow only ~8 WebGL contexts per page (desktop: 16) and silently kill the oldest
   one past that — which was the hero (a white panel with a broken-image icon). On those
   devices a gradient only holds a context while it is near the screen. Desktop is
   untouched: every gradient is created once and kept. */
export const lite = () => touch() || window.innerWidth <= 760;
const DARK_LOOKS = { dark: 1, hero: 1, bright: 1 };
const onLost = (canvas, look) => e => {
  e.preventDefault();
  canvas.style.visibility = "hidden";                       // never show the browser's broken-canvas icon
  if (DARK_LOOKS[look]) canvas.parentElement?.classList.add("grain-lost");   // warm CSS gradient instead
};

export function Grain({ look = "dark", className = "", intro = false, steady = false }) {
  const ref = useRef(null), holder = useRef(null);
  const isLite = useRef(lite()).current;
  const [near, setNear] = useState(!isLite || intro);
  const [gen, setGen] = useState(0);            // a fresh <canvas> each time: a released context cannot be reused

  useEffect(() => {
    if (!isLite) return;
    const host = holder.current?.parentElement;
    if (!host) return;
    let on = near;
    const check = () => {
      const r = host.getBoundingClientRect(), vh = window.innerHeight;
      const d = r.bottom < 0 ? -r.bottom : r.top > vh ? r.top - vh : 0;      // distance from the screen
      if (!on && d < vh * 0.45) { on = true; setGen(g => g + 1); setNear(true); }
      else if (on && d > vh * 1.1) { on = false; setNear(false); }
    };
    check();
    const id = setInterval(check, 200);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let api;
    const led = intro && introBus.active && gen === 0;      // only the very first mount is driven by the intro
    const cfg = led ? { ...LOOKS[look], spread: 0, a1: LOOKS.light.c1, a2: LOOKS.light.c2, a3: LOOKS.light.c3 } : LOOKS[look];
    const lost = onLost(canvas, look);
    canvas.addEventListener("webglcontextlost", lost);
    try { api = createGrain(canvas, steady ? { ...cfg, steady: true } : cfg); } catch (err) { console.error(err); lost({ preventDefault() {} }); }
    if (led && api) introBus.apis.add(api);
    return () => { canvas.removeEventListener("webglcontextlost", lost); introBus.apis.delete(api); api?.destroy(); };
  }, [look, near, gen]);

  return <>
    {isLite && <i ref={holder} hidden />}
    {near && <canvas key={gen} className={`grain-cv grain-${look} ${className}`} ref={ref} aria-hidden="true" />}
  </>;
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

/* ── pre-warmed gradients (project pages) ─────────────────────
   Starting a WebGL gradient costs a few slow frames (context + shader start-up). The
   project pages would pay that at the moment you click, right when the page should be
   growing smoothly — so their gradients are created once, early, kept parked off-screen
   (paused), and simply moved into the page when it opens and back out when it closes. */
const pool = new Map();
let park = null;
const parkEl = () => {
  if (!park) {
    park = document.createElement("div");
    park.setAttribute("aria-hidden", "true");
    park.style.cssText = "position:fixed;left:-600px;top:0;width:64px;height:64px;overflow:hidden;visibility:hidden;pointer-events:none";
    document.body.appendChild(park);
  }
  return park;
};
export function warmGrain(key, look = "dark") {
  if (pool.has(key)) return pool.get(key);
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "";
  canvas.className = "grain-cv";
  const wrap = document.createElement("div");
  wrap.style.cssText = "position:relative;width:100vw;height:100svh";   // parked at the size it will be used at
  wrap.appendChild(canvas);
  parkEl().appendChild(wrap);
  let api = null;
  try { api = createGrain(canvas, { ...LOOKS[look], steady: true }); } catch (err) { console.error(err); }
  const item = { canvas, api, wrap, busy: false };
  pool.set(key, item);
  return item;
}
export function PooledGrain({ look = "dark", keys }) {
  const slot = useRef(null);
  useLayoutEffect(() => {
    const el = slot.current;
    if (!el) return;
    const key = keys.find(k => !pool.get(k)?.busy) || `${keys[0]}-${Date.now()}`;
    const item = warmGrain(key, look);
    if (!item) return;
    item.busy = true;
    item.api?.set({ ...LOOKS[look] });
    item.canvas.className = `grain-cv grain-${look}`;
    el.parentNode.insertBefore(item.canvas, el);
    item.api?.redraw();                       // painted before the browser shows this frame
    return () => {
      item.wrap.appendChild(item.canvas); item.canvas.className = "grain-cv"; item.busy = false;
      // phones: give the context back (all but the first one, kept ready for the next opening)
      if (lite() && key !== "pj-a") { item.api?.destroy(); item.wrap.remove(); pool.delete(key); }
    };
  }, [look]);
  return <i ref={slot} hidden />;
}
