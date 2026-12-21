import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { PooledGrain, warmGrain, Chars, useMarquee, useScrub, reduced, touch, lite } from "./shared.jsx";
import { projects } from "../src/data/projects.js";
import { Odo } from "./more.jsx";

/* ══════════════════════════════════════════════════════════
   PROJECT PAGES + CLICK TRANSITION (full-site preview only)

   Click a project anywhere on the page ([data-project="01"]):
   the thing you clicked becomes a window that grows until the
   case study fills the screen. The URL changes (#/work/01), the
   browser's Back button and Esc close it, and closing shrinks
   the page back into the row it came from.

   The page is a fixed layer with its own scroll. It is revealed
   with clip-path only — its gradient canvases never change size.
   ══════════════════════════════════════════════════════════ */

const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";
const OPEN_MS = 1050, CLOSE_MS = 850;
const vw = () => document.documentElement.clientWidth;
const inset = r => `inset(${r.t}px ${r.r}px ${r.b}px ${r.l}px)`;
const FULL = { t: 0, r: 0, b: 0, l: 0 };
const rectOf = el => {
  const r = el.getBoundingClientRect();
  return { t: Math.max(r.top, 0), l: Math.max(r.left, 0), r: Math.max(vw() - r.right, 0), b: Math.max(window.innerHeight - r.bottom, 0) };
};
const indexFromHash = () => {
  const m = location.hash.match(/^#\/work\/(\d+)/);
  return m ? projects.findIndex(p => p.no === m[1]) : -1;
};

/* ── the case study ───────────────────────────────────────── */
function NextBand({ p, onNext }) {
  const m = useMarquee(1, 0.05);
  // its gradient starts a moment after the page has opened, so it never competes with the opening
  const [lit, setLit] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLit(true), 500); return () => clearTimeout(t); }, []);
  return (
    <a className="pj-next on-dark" href={`#/work/${p.no}`} data-cursor="open" aria-label={`Next case study: ${p.title}`}
      onClick={e => { e.preventDefault(); onNext(e.currentTarget); }}>
      {lit && <PooledGrain look="bright" keys={["pj-band"]} />}
      <div className="pj-next-top mono"><span>NEXT CASE STUDY</span><span>N°{p.no} — {p.tag}</span></div>
      <div className="pj-next-track disp" ref={m} aria-hidden="true">
        {[0, 1, 2, 3].map(k => <span key={k}>{p.title} <i>↗</i>&nbsp;</span>)}
      </div>
    </a>
  );
}

function ProjectPage({ p, next, rest, onBack, onNext }) {
  const scrub = useScrub();
  let n = 0;
  return (
    <article className="pj">
      <header className="pj-hero">
        <div className="pj-panel on-dark">
          <PooledGrain look="hero" keys={["pj-a", "pj-b"]} />
          <div className="pj-bar mono">
            <button className="pj-back" onClick={onBack}><i>←</i><span>ALL WORK</span></button>
            <span className="pj-count">CASE STUDY&nbsp;&nbsp;N°{p.no} / 0{projects.length}</span>
            <span className="pj-live"><i />IN PRODUCTION</span>
          </div>
          <div className="pj-head">
            <div className="pj-tag mono rise" style={{ "--d": "0.1s" }}>{p.tag}</div>
            <h1 className="pj-title disp" aria-label={p.title}>
              {p.title.split(" ").map((w, i) => {
                const start = n; n += w.length;
                return <React.Fragment key={i}><span className="pj-w" aria-hidden="true"><Chars text={w} start={Math.round(start * 0.45)} /></span>{" "}</React.Fragment>;
              })}
            </h1>
            <p className="pj-one disp rise" style={{ "--d": "0.55s" }}>{p.oneLiner}</p>
          </div>
          <div className="pj-foot mono rise" style={{ "--d": "0.75s" }}>
            <span>{p.stack}</span><span>( SCROLL )</span>
          </div>
        </div>
      </header>

      {/* everything below the first screen is built once the page has finished opening */}
      {rest && <>
      <section className="pj-out">
        <div className="wrap">
          <div className="label mono reveal"><span className="acc">( RESULT )</span>&nbsp;&nbsp;WHAT IT CHANGED</div>
          <div className="pj-nums">
            {p.outcomes.map((o, i) => (
              <div className="pj-num reveal" key={i}>
                <span className="pj-num-idx mono">R.0{i + 1}</span>
                <span className="pj-num-val disp"><Odo value={o.num} />{o.sub && <small>{o.sub}</small>}</span>
                <span className="pj-num-label mono">{o.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pj-prob">
        <div className="wrap">
          <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;THE PROBLEM</div>
          <p className="pj-prob-text disp" ref={scrub}>
            {p.problem.split(" ").map((w, i) => <span className="w" key={i}>{w} </span>)}
          </p>
        </div>
      </section>

      <section className="pj-build">
        <div className="wrap">
          <div className="label mono reveal"><span className="acc">( 02 )</span>&nbsp;&nbsp;HOW IT WAS BUILT</div>
          <ol className="pj-steps">
            {p.build.map((b, i) => (
              <li className="pj-step reveal" key={i}>
                <span className="pj-step-no disp">0{i + 1}</span>
                <span className="pj-step-text disp">{b}</span>
                <span className="pj-step-mark mono">STEP {i + 1} / {p.build.length}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pj-stack">
        <div className="wrap pj-stack-in">
          <div>
            <div className="label mono reveal"><span className="acc">( 03 )</span>&nbsp;&nbsp;STACK</div>
            <div className="pj-chips mono reveal">{p.stack.split(" · ").map(s => <i key={s}>{s}</i>)}</div>
          </div>
          {p.link
            ? <a className="btn btn-ember btn-lg mono reveal" href={p.link} target="_blank" rel="noopener noreferrer"><span>VIEW THE CODE ON GITHUB</span><span className="arr">↗</span></a>
            : <span className="pj-private mono reveal">CODE NOT PUBLIC</span>}
        </div>
      </section>

      <NextBand p={next} onNext={onNext} />
      </>}

      <div className="pj-end mono">
        <button className="pj-back" onClick={onBack}><i>←</i><span>BACK TO ALL WORK</span></button>
        <span>N°{p.no} / 0{projects.length}</span>
      </div>
    </article>
  );
}

/* ── one layer: reveals itself out of the clicked rectangle ── */
function Layer({ L, onOpened, onBack, onNext }) {
  const el = useRef(null), bar = useRef(null);
  const [go, setGo] = useState(false);
  const [rest, setRest] = useState(!L.from || reduced());
  const p = projects[L.i], next = projects[(L.i + 1) % projects.length];

  useLayoutEffect(() => {
    const n = el.current;
    let t1, t2, r1, r2;
    if (L.from && !reduced()) {
      // Stay fully hidden until the page's gradient has painted its first frame, then
      // grow — so the window never opens onto an empty or half-started panel.
      n.style.opacity = 0;                       // (not clipped: a clipped gradient pauses itself)
      const cv = n.querySelector(".pj-panel canvas"), t0 = performance.now();
      const start = () => {
        n.style.clipPath = inset(L.from);
        n.style.opacity = "";
        r2 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => {
          n.style.transition = `clip-path ${OPEN_MS}ms ${EASE}`;
          n.style.clipPath = inset(FULL);
        }); });
        t1 = setTimeout(() => setGo(true), OPEN_MS * 0.5);
        t2 = setTimeout(() => { n.style.transition = ""; n.style.clipPath = ""; onOpened(L.key); setRest(true); }, OPEN_MS + 80);
      };
      // ...and until the browser has settled again (two quick frames in a row): starting a
      // gradient costs a few slow frames, which should be spent before the motion, not in it
      let prev = t0, calm = 0;
      const wait = now => {
        calm = cv?.dataset.ready === "1" && now - prev < 34 ? calm + 1 : 0;
        prev = now;
        (calm >= 2 || now - t0 > 900) ? start() : (r1 = requestAnimationFrame(wait));
      };
      r1 = requestAnimationFrame(wait);
    } else { setGo(true); onOpened(L.key); }
    return () => { clearTimeout(t1); clearTimeout(t2); cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, []);

  // closing: shrink back into the row it came from, then let go
  useEffect(() => {
    if (!L.out) return;
    const n = el.current;
    n.style.transition = "none";
    n.style.clipPath = inset(FULL);
    n.getBoundingClientRect();
    n.style.transition = `clip-path ${CLOSE_MS}ms ${EASE}, opacity 0.28s ease ${CLOSE_MS - 240}ms`;
    n.style.clipPath = inset(L.out);
    n.style.opacity = 0;
  }, [L.out]);

  // its own smooth scroll, progress line and scroll reveals
  useEffect(() => {
    const n = el.current;
    let lenis, raf;
    if (!reduced() && !touch()) {
      lenis = new Lenis({ wrapper: n, content: n.firstElementChild, duration: 1.6, wheelMultiplier: 0.85, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    }
    const loop = t => {
      lenis?.raf(t);
      const max = n.scrollHeight - n.clientHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(n.scrollTop / max, 1) : 0})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis?.destroy(); };
  }, []);
  useEffect(() => {
    if (!go) return;
    const n = el.current;
    const io = new IntersectionObserver(entries => {
      let i = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const delay = `${Math.min(i * 90, 450)}ms`;
        e.target.style.transitionDelay = delay;
        if (e.target.classList.contains("reveal-mask") && e.target.firstElementChild) e.target.firstElementChild.style.transitionDelay = delay;
        e.target.classList.add("in");
        io.unobserve(e.target);
        i++;
      }
    }, { root: n, threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    n.querySelectorAll(".reveal, .reveal-mask").forEach(x => io.observe(x));
    return () => io.disconnect();
  }, [go, rest]);

  return (
    <div className={`proj${go ? " go" : ""}`} ref={el} data-lenis-prevent role="dialog" aria-modal="true" aria-label={`Case study: ${p.title}`}>
      <div className="proj-in">
        <i className="proj-prog" ref={bar} aria-hidden="true" />
        <ProjectPage p={p} next={next} rest={rest} onBack={onBack} onNext={node => onNext((L.i + 1) % projects.length, node)} />
      </div>
    </div>
  );
}

/* build the project pages' gradients ahead of time (called once, while the intro plays) */
export function warmProjectGrains() {
  warmGrain("pj-a", "hero");
  if (lite()) return;                 // phones: one spare only, the WebGL context budget is half of desktop's
  warmGrain("pj-b", "hero"); warmGrain("pj-band", "bright");
}

/* ── host: listens for clicks, owns the URL and the layers ─── */
let uid = 0;
export function ProjectHost() {
  const [layers, setLayers] = useState([]);
  const live = useRef(layers);
  live.current = layers;
  const timer = useRef(0);

  const open = useCallback((i, from, push = true) => {
    if (i < 0) return;
    clearTimeout(timer.current);
    window.__lenis?.stop();
    document.documentElement.dataset.cover = "1";          // from the click itself, not a render later
    setLayers(ls => [...ls.filter(l => !l.out), { key: ++uid, i, from, out: null }]);
    if (push) history.pushState({ pj: i }, "", `#/work/${projects[i].no}`);
  }, []);

  const close = useCallback((push = true) => {
    const top = live.current[live.current.length - 1];
    if (!top || top.out) return;
    // bring the row this project lives in back under the layer, then shrink into it
    let to = { t: window.innerHeight / 2, b: window.innerHeight / 2, l: 0, r: 0 };
    const row = document.querySelector(`main [data-project="${projects[top.i].no}"]`);
    if (row && !reduced()) {
      const r = row.getBoundingClientRect();
      if (r.top < 80 || r.bottom > window.innerHeight - 40) {
        const y = Math.max(r.top + window.scrollY - (window.innerHeight - r.height) / 2, 0);
        if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true, force: true });
        window.scrollTo(0, y);
      }
      to = rectOf(row);
    }
    setLayers(ls => ls.filter(l => l.key === top.key).map(l => ({ ...l, out: to })));
    if (push) history.pushState({}, "", location.pathname + location.search);
    timer.current = setTimeout(() => { setLayers([]); window.__lenis?.start(); }, reduced() ? 0 : CLOSE_MS + 60);
  }, []);

  // a finished layer drops everything underneath it
  const opened = useCallback(key => { setLayers(ls => ls.filter(l => l.key >= key)); }, []);

  useEffect(() => {
    const onClick = e => {
      const node = e.target.closest?.("[data-project]");
      if (!node || node.closest(".proj")) return;
      const i = projects.findIndex(p => p.no === node.dataset.project);
      if (i < 0) return;
      e.preventDefault();
      open(i, rectOf(node));
    };
    const onKey = e => { if (e.key === "Escape") close(); };
    const onPop = () => {
      const i = indexFromHash(), top = live.current[live.current.length - 1];
      if (i < 0) close(false);
      else if (!top || top.i !== i || top.out) open(i, null, false);
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("popstate", onPop);
    return () => { document.removeEventListener("click", onClick); document.removeEventListener("keydown", onKey); window.removeEventListener("popstate", onPop); };
  }, [open, close]);

  // a link straight to a case study opens it without the animation
  useEffect(() => { const i = indexFromHash(); if (i >= 0) open(i, null, false); }, [open]);

  const any = layers.length > 0;
  useEffect(() => {
    // set straight on the element: a state change up in the page would re-render the
    // whole home page at the moment of the click and delay the opening
    document.querySelector(".site")?.classList.toggle("has-proj", any);
    // the home page's gradients under the layer stop drawing while a project page is up,
    // so the one gradient that is moving — the project's — gets the whole frame budget
    if (any) document.documentElement.dataset.cover = "1"; else delete document.documentElement.dataset.cover;
  }, [any]);

  return layers.map(L => <Layer key={L.key} L={L} onOpened={opened} onBack={() => close()} onNext={(i, node) => open(i, rectOf(node))} />);
}
