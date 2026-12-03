import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Lenis from "lenis";

export const EMAIL = "vishnuvardhanmandagadla@gmail.com";

/* ── Lenis inertia scrolling (desktop pointer devices only) ──
   Native scroll stays on touch and for reduced-motion users. */
export function useLenis() {
  useEffect(() => {
    if (prefersReducedMotion() || isTouchDevice()) return;
    const lenis = new Lenis({
      duration: 1.1,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      anchors: true, // plain "#section" links glide instead of jumping
    });
    window.__lenis = lenis;
    let raf;
    const loop = time => { lenis.raf(time); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, []);
}

/* instant jump that Lenis and the browser agree on — used while
   the curtain has the page covered */
export const scrollNow = top => {
  if (window.__lenis) window.__lenis.scrollTo(top, { immediate: true, force: true });
  else window.scrollTo({ top, behavior: "instant" });
};

/* ── scroll memory ────────────────────────────────────────
   scrollRestoration is manual (the browser's own restore fires
   AFTER first paint — nav bar flashed, reveals snapped in). We
   save the position on pagehide and put it back in a layout
   effect, so the very first painted frame is already at the
   spot the visitor left — no jump, no flash, and the section
   in view still reveals in smoothly. */
export function useScrollMemory() {
  useLayoutEffect(() => {
    let y = 0;
    try { y = Number(sessionStorage.getItem("vm-scroll")) || 0; } catch {}
    if (y > 0) scrollNow(y);
    const save = () => {
      try { sessionStorage.setItem("vm-scroll", String(Math.round(window.scrollY))); } catch {}
    };
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, []);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const isTouchDevice = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(hover: none), (pointer: coarse)").matches;

/* ── hash router + curtain page transition ────────────────
   Routes live at "#/..." (e.g. #/work/01); plain "#section"
   hashes stay ordinary in-page anchors. navigate() plays an
   ink curtain: cover → swap view + scroll → reveal. */
const readRoute = () => {
  const h = window.location.hash.slice(1);
  return h.startsWith("/") ? h : "/";
};

export function usePageTransition() {
  const [route, setRoute] = useState(readRoute);
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal
  const [target, setTarget] = useState(null); // pending destination, for curtain labels
  const pending = useRef(null);
  const afterRef = useRef(null);
  const routeRef = useRef(route);
  useEffect(() => { routeRef.current = route; }, [route]);

  useEffect(() => {
    // back/forward — instant swap; land page changes at the top
    // (scrollRestoration is manual, the browser won't do it for us)
    const onHash = () => {
      const r = readRoute();
      if (r !== routeRef.current) scrollNow(0);
      setRoute(r);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // run navigation callbacks only after the new page has rendered
  useEffect(() => {
    const after = afterRef.current;
    afterRef.current = null;
    after?.();
  }, [route]);

  const navigate = useCallback((to, after) => {
    if (to === readRoute()) return;
    pending.current = { to, after };
    setTarget(to);
    setPhase("cover");
  }, []);

  const onCovered = useCallback(() => {
    const p = pending.current;
    pending.current = null;
    if (p) {
      window.history.pushState(null, "", "#" + p.to);
      afterRef.current = p.after;
      setRoute(p.to);
      scrollNow(0);
    }
    setTimeout(() => setPhase("reveal"), 140); // beat while the new page settles
  }, []);

  const onRevealed = useCallback(() => {
    setPhase("idle");
    setTarget(null);
  }, []);

  return { route, phase, target, navigate, onCovered, onRevealed };
}

/* reveal observer — arms .reveal / .reveal-mask once boot is done.
   Elements entering in the same frame stagger 90ms apart (deck feel).
   Re-arms whenever the route swaps in a new page. */
export function useReveals(ready, route) {
  useEffect(() => {
    if (!ready) return;
    const els = document.querySelectorAll(".reveal, .reveal-mask");
    const io = new IntersectionObserver(
      entries => {
        let i = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const delay = `${Math.min(i * 90, 450)}ms`;
          e.target.style.transitionDelay = delay;
          if (e.target.classList.contains("reveal-mask") && e.target.firstElementChild) {
            e.target.firstElementChild.style.transitionDelay = delay;
          }
          e.target.classList.add("in");
          io.unobserve(e.target);
          i++;
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ready, route]);
}

/* scroll-drawn pipeline rail (Method section) — an ember line fills
   down the step list as it crosses a reference line at 62% viewport;
   each step switches .on the moment the fill reaches its node */
export function useStepRail() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll(".mstep"));
    if (prefersReducedMotion()) {
      el.style.setProperty("--prog", 1);
      items.forEach(li => li.classList.add("on"));
      return;
    }
    // steps REVEAL one by one as the fill reaches their node; when
    // several qualify in the same frame (fast scroll) they stagger 140ms
    const on = new Array(items.length).fill(false);
    const timers = [];
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect();
      if (r.bottom > -80 && r.top < window.innerHeight + 80) {
        const p = Math.min(Math.max((window.innerHeight * 0.62 - r.top) / r.height, 0), 1);
        const pr = Math.round(p * 400) / 400;
        if (pr !== last) {
          last = pr;
          el.style.setProperty("--prog", pr);
          let wave = 0;
          items.forEach((li, i) => {
            const c = (li.offsetTop + li.offsetHeight * 0.35) / r.height;
            if (c <= p && !on[i]) {
              on[i] = true;
              timers.push(setTimeout(() => { if (on[i]) li.classList.add("on"); }, wave));
              wave += 140;
            } else if (c > p && on[i]) {
              on[i] = false;
              li.classList.remove("on");
            }
          });
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); };
  }, []);
  return ref;
}

/* IST clock string, ticking every second */
export function useISTClock() {
  const [time, setTime] = useState("00:00:00");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* magnetic pull toward cursor */
export function useMagnet() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isTouchDevice() || prefersReducedMotion()) return;
    el.style.transition = "transform 0.2s cubic-bezier(0.22,1,0.36,1)";
    const move = e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${dx * 0.1}px, ${dy * 0.14}px)`;
    };
    const leave = () => { el.style.transform = ""; };
    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, []);
  return ref;
}

/* count-up numeral when scrolled into view */
export function useCountUp(target, { prefix = "", suffix = "" } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.textContent = prefix + target + suffix;
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now(), dur = 1500;
        const frame = t => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          el.textContent = prefix + Math.round(target * eased) + suffix;
          if (p < 1) requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [target, prefix, suffix]);
  return ref;
}
