import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion, isTouchDevice, useISTClock, EMAIL } from "../hooks.js";

/* ── Boot preloader: 00 → 100 counter, curtain lift ─────── */
export function Boot({ onDone }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const [skipped] = useState(
    () => prefersReducedMotion() || !!sessionStorage.getItem("vm-booted")
  );
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    if (skipped) {
      // let one frame paint with the reveals still hidden — reporting
      // done synchronously made every entrance snap in with no motion
      let r2;
      const r1 = requestAnimationFrame(() => {
        r2 = requestAnimationFrame(() => onDoneRef.current());
      });
      return () => { cancelAnimationFrame(r1); if (r2) cancelAnimationFrame(r2); };
    }

    let p = 0;
    let timer;
    const tick = () => {
      p = Math.min(p + 3 + Math.random() * 9, 100);
      setPct(Math.floor(p));
      if (p < 100) timer = setTimeout(tick, 40 + Math.random() * 60);
      else {
        try { sessionStorage.setItem("vm-booted", "1"); } catch {}
        timer = setTimeout(() => { setDone(true); onDoneRef.current(); }, 380);
      }
    };
    timer = setTimeout(tick, 240);
    const failsafe = setTimeout(() => { setDone(true); onDoneRef.current(); }, 3600);
    return () => { clearTimeout(timer); clearTimeout(failsafe); };
  }, [skipped]);

  if (skipped) return null;
  return (
    <div id="boot" className={done ? "done" : ""} aria-hidden="true">
      <div className="boot-name disp">V·M</div>
      <div className="boot-count disp">{String(pct).padStart(2, "0")}</div>
      <div className="boot-foot mono">portfolio — 2026 edition</div>
      <span className="boot-bar" style={{ width: `${pct}%` }}></span>
    </div>
  );
}

/* ── film grain overlay ─────────────────────────────────── */
export const Grain = () => <div className="grain" aria-hidden="true" />;

/* ── page-transition curtain ──────────────────────────────
   Liquid two-band wipe: ember flash leads, ink follows and
   carries the destination title; on release the ink lifts
   first and the ember trails out. */
export function Curtain({ phase, kicker, title, onCovered, onRevealed }) {
  const ref = useRef(null);

  useEffect(() => {
    if (phase === "idle") return;
    const el = ref.current;
    if (!el) return;
    let fired = false;
    // last band to finish: ink on cover, ember on reveal
    const finalBand = phase === "cover" ? "cur-ink" : "cur-ember";
    const done = e => {
      if (e && !(
        e.propertyName === "transform" &&
        e.target.classList && e.target.classList.contains(finalBand)
      )) return;
      if (fired) return;
      fired = true;
      (phase === "cover" ? onCovered : onRevealed)();
    };
    el.addEventListener("transitionend", done);
    const failsafe = setTimeout(done, 1100); // never strand navigation
    return () => {
      el.removeEventListener("transitionend", done);
      clearTimeout(failsafe);
    };
  }, [phase, onCovered, onRevealed]);

  return (
    <div id="curtain" className={phase} ref={ref} aria-hidden="true">
      <div className="cur-band cur-ember"></div>
      <div className="cur-band cur-ink">
        <span className="cur-kicker mono">{kicker}</span>
        <span className="cur-title disp">{title}</span>
      </div>
    </div>
  );
}

/* ── custom cursor dot ──────────────────────────────────── */
export function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const cur = ref.current;
    if (!cur || prefersReducedMotion() || isTouchDevice()) return;
    let mx = -100, my = -100, x = -100, y = -100, raf;
    const move = e => { mx = e.clientX; my = e.clientY; };
    const over = e => {
      if (e.target.closest("a, button")) document.body.classList.add("cursor-hover");
    };
    const out = e => {
      if (e.target.closest("a, button")) document.body.classList.remove("cursor-hover");
    };
    const loop = () => {
      const dx = mx - x, dy = my - y;
      // skip the style write once converged (sub-pixel) — no point
      // invalidating style every frame while the mouse is still
      if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
        x += dx * 0.22;
        y += dy * 0.22;
        cur.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      cancelAnimationFrame(raf);
    };
  }, []);
  if (isTouchDevice()) return null;
  return <div id="cursor" ref={ref} aria-hidden="true" />;
}

/* ── fixed corner: location + live IST clock ────────────── */
export function MetaCorner() {
  const time = useISTClock();
  return (
    <div id="meta-corner" className="mono" aria-hidden="true">
      HYDERABAD, IN&nbsp;&nbsp;<span>{time}</span>
    </div>
  );
}

/* ── top bar + mobile menu ──────────────────────────────────
   onNav is set while a project page is open: section links then
   curtain back to home and land on the requested section. */
export function TopBar({ onNav }) {
  const barRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // when the page opens already scrolled (restored reload), the bar
  // must START hidden — deciding on the first scroll event painted a
  // one-frame flash of it before it disappeared
  useLayoutEffect(() => {
    if (window.scrollY > 300) barRef.current?.classList.add("hidden");
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const bar = barRef.current;
      if (!bar) return;
      if (scrollY > 300 && scrollY > lastY + 6) bar.classList.add("hidden");
      else if (scrollY < lastY - 6) bar.classList.remove("hidden");
      lastY = scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  const go = id => e => {
    if (!onNav) return; // on home: plain anchor scroll
    e.preventDefault();
    close();
    onNav(id);
  };

  return (
    <>
      <header id="top-bar" ref={barRef}>
        <a className="tb-name mono" href="#top" onClick={go("top")}>
          VISHNU&nbsp;VARDHAN<span className="tb-dim">&nbsp;— HYD, IN</span>
        </a>
        <nav className="tb-links mono" aria-label="Primary">
          <a href="#work" onClick={go("work")}>WORK</a>
          <a href="#method" onClick={go("method")}>METHOD</a>
          <a href="#about" onClick={go("about")}>ABOUT</a>
        </nav>
        <a className="tb-talk mono" href="#contact" onClick={go("contact")}><span>LET'S&nbsp;TALK!</span></a>
        <button
          id="menuBtn"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(o => !o)}
        >
          <span></span><span></span>
        </button>
      </header>

      <div id="mobileMenu" className={menuOpen ? "open" : ""} aria-hidden={!menuOpen}>
        <div className="mm-mask"><a className="disp" href="#work" onClick={onNav ? go("work") : close}>Work</a></div>
        <div className="mm-mask"><a className="disp" href="#method" onClick={onNav ? go("method") : close}>Method</a></div>
        <div className="mm-mask"><a className="disp" href="#about" onClick={onNav ? go("about") : close}>About</a></div>
        <div className="mm-mask"><a className="disp" href="#contact" onClick={onNav ? go("contact") : close}>Contact</a></div>
        <div className="mm-mask mm-mask-talk"><a className="mm-talk" href="#contact" onClick={onNav ? go("contact") : close}><span>LET'S&nbsp;TALK!</span></a></div>
        <div className="mm-foot mono">{EMAIL}</div>
      </div>
    </>
  );
}
