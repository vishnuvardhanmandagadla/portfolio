import React, { useEffect, useRef } from "react";
import { Grain, Chars, useMagnet, useMarquee, useISTClock, reduced } from "./shared.jsx";
import { projects } from "../src/data/projects.js";
import { Nav, LEDE, Odo, NUMS, numText, NumHead } from "./more.jsx";

/* ══════════════════════════════════════════════════════════
   LAB — remix round. Three styles the user liked, moved into
   other components (the originals stay where they are):
     Expanding Frame (Hero D)   → Numbers I, Contact D
     Grain Capsule   (Quote D)  → Hero F, About D
     Running Call    (Contact C)→ Work E, Numbers J
   ══════════════════════════════════════════════════════════ */

const EMAIL = "vishnuvardhanmandagadla@gmail.com";
const clamp01 = v => Math.min(Math.max(v, 0), 1);

/* 0→1 while the frame travels up the viewport; written to --p */
function useExpand(start = 0.92, span = 0.8) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--p", 1); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = clamp01((vh * start - r.top) / (vh * span));
      if (Math.abs(p - last) > 0.002) { last = p; el.style.setProperty("--p", p.toFixed(3)); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [start, span]);
  return ref;
}

/* ══════════════ EXPANDING FRAME → NUMBERS, CONTACT ══════════════ */

/* Numbers I — Expanding Scoreboard: the heading sits on white; the framed
   gradient under it grows to full-bleed and the four numbers roll in */
export function NumbersI() {
  const ref = useExpand(0.95, 0.7);
  return (
    <div className="xN">
      <div className="wrap"><NumHead /></div>
      <div className="xN-marks mono"><i>+</i><i>+</i><span>FOUR FIGURES, ALL FROM LIVE SYSTEMS</span><i>+</i><i>+</i></div>
      <div className="xN-frame" ref={ref}>
        <div className="xN-panel on-dark">
          <Grain look="dark" />
          <div className="xN-in">
            <div className="xN-row mono"><span>● IN PRODUCTION</span><span>M.01 — M.04</span></div>
            <div className="xN-grid">
              {NUMS.map(d => (
                <div className="xN-cell" key={d[0]}>
                  <span className="xN-idx mono">{d[0]}</span>
                  <Odo value={numText(d)} className="xN-val disp" />
                  <span className="xN-label mono">{d[4]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Contact D — Expanding Finale: the page ends on a framed gradient that
   grows until it is the whole screen; LET'S TALK rises inside it */
export function ContactD() {
  const ref = useExpand(0.96, 0.85);
  const time = useISTClock();
  const m = useMagnet();
  return (
    <div className="xC">
      <div className="wrap xC-top">
        <div className="label mono reveal"><span className="acc">( 06 )</span>&nbsp;&nbsp;CONTACT</div>
        <div className="xC-open reveal">
          <span className="xC-open-t disp">OPEN TO ROLES ACROSS AI</span>
          <span className="xC-chips mono"><i>GENERATIVE AI</i><i>LLM ENGINEERING</i><i>AGENTS</i><i>APPLIED AI</i><i>AUTOMATION</i></span>
        </div>
      </div>
      <div className="xN-marks mono"><i>+</i><i>+</i><span>ONE LAST THING</span><i>+</i><i>+</i></div>
      <div className="xC-frame" ref={ref}>
        <div className="xC-panel on-dark">
          <Grain look="dark" />
          <div className="xC-in">
            <div className="xC-row mono"><span>● AVAILABLE FOR WORK</span><span>HYDERABAD — IST {time}</span></div>
            <h2 className="xC-talk disp">LET'S <span className="tone">TALK.</span></h2>
            <div className="xC-act">
              <a className="btn btn-white btn-lg mono" href={`mailto:${EMAIL}`} ref={m}><span>{EMAIL.toUpperCase()}</span><span className="arr">↗</span></a>
              <span className="mono xC-note">USUALLY REPLIES WITHIN A DAY</span>
            </div>
            <div className="xC-foot mono">
              <a href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a href="/assets/Vishnu_Resume.pdf" download>RÉSUMÉ ↧</a>
              <span className="xC-copy">© 2026 VISHNU VARDHAN MANDAGADLA</span>
            </div>
            <div className="f-mark disp" aria-hidden="true">VISHNU&nbsp;VARDHAN</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════ GRAIN CAPSULE → HERO, ABOUT ══════════════ */

/* Hero F — Capsule Title: white page, centred title; after the letters
   rise a capsule of live gradient wipes across INTELLIGENCE. */
export function HeroF() {
  const a = useMagnet(), b = useMagnet();
  return (
    <div className="hero hF on-light">
      <Nav />
      <div className="hF-body">
        <div className="eyebrow mono rise" style={{ "--d": "0.1s" }}><i className="pulse" />AI ENGINEER&nbsp;&nbsp;·&nbsp;&nbsp;OPEN TO WORK</div>
        <h1 className="title disp" aria-label="Engineering intelligence.">
          <span className="line" aria-hidden="true"><Chars text="ENGINEERING" /></span>
          <span className="hF-capline" aria-hidden="true">
            <span className="hF-cap">
              <span className="hF-ghost line"><Chars text="INTELLIGENCE." start={7} /></span>
              <span className="hF-fill"><Grain look="bright" /><span>INTELLIGENCE.</span></span>
            </span>
          </span>
        </h1>
        <p className="lede disp rise" style={{ "--d": "0.9s" }}>{LEDE}</p>
        <div className="cta rise" style={{ "--d": "1.05s" }}>
          <a className="btn btn-ember mono" href="#work" ref={a}><span>SELECTED&nbsp;WORK</span><span className="arr">↓</span></a>
          <a className="btn btn-line mono" href="/assets/Vishnu_Resume.pdf" download ref={b}><span>RÉSUMÉ</span><span className="arr">↧</span></a>
        </div>
      </div>
      <div className="hF-foot mono rise" style={{ "--d": "1.2s" }}>
        <span>BASED IN HYDERABAD, INDIA</span><span>FINE-TUNED · GROUNDED · SHIPPED</span><span>( SCROLL )</span>
      </div>
    </div>
  );
}

/* About D — Capsule Manifesto: the manifesto inks in word by word, then a
   capsule of live gradient wipes over the last two words */
export function AboutD() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll(".w")];
    const cap = el.querySelector(".aK-cap");
    if (reduced()) { words.forEach(w => (w.style.opacity = 1)); cap.style.setProperty("--k", 1); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = clamp01((vh * 0.88 - r.top) / (vh * 0.5 + r.height * 0.45));
      if (Math.abs(p - last) > 0.002) {
        last = p;
        const n = words.length, t = p * (n + 3);
        words.forEach((w, i) => { w.style.opacity = 0.13 + 0.87 * clamp01(t - i); });
        const k = 1 - Math.pow(1 - clamp01((t - n + 0.3) / 2.4), 3);
        cap.style.setProperty("--k", k.toFixed(4));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const W = ({ children }) => <span className="w">{children} </span>;
  return (
    <div className="aK">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT</div>
        <p className="aK-text disp" ref={ref} aria-label="I'm Vishnu — I turn open models into systems people rely on.">
          <span className="aK-line" aria-hidden="true"><W>I'M</W><W>VISHNU</W><W>—</W><W>I</W><W>TURN</W></span>
          <span className="aK-line" aria-hidden="true"><W>OPEN</W><W>MODELS</W><W>INTO</W></span>
          <span className="aK-line" aria-hidden="true"><W>SYSTEMS</W><W>PEOPLE</W></span>
          <span className="aK-line" aria-hidden="true">
            <span className="aK-cap">
              <span className="aK-ghost">RELY ON.</span>
              <span className="aK-fill"><Grain look="bright" /><span>RELY ON.</span></span>
            </span>
          </span>
        </p>
        <div className="aK-grid">
          <p className="about-p reveal">I fine-tune models on real data, ground them in retrieval so they tell the truth, give them voices and tools — then hold them to production standards: evals, retries, observability. The interesting problems start after the demo works.</p>
          <div className="aK-facts">
            {[["FOCUS", "GENERATIVE AI & LLM SYSTEMS"], ["NOW", "FINE-TUNING SMALL OPEN MODELS"], ["BASED", "HYDERABAD, INDIA"]].map(([k, v]) => (
              <div className="aK-fact mono reveal" key={k}><b>{k}</b><span>{v}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════ RUNNING CALL → WORK, NUMBERS ══════════════ */

function RunRow({ p, i }) {
  const m = useMarquee(i % 2 ? -1 : 1, 0.04);
  return (
    <a className="rW-row" href={`#/work/${p.no}`} data-project={p.no} data-cursor="open" aria-label={p.title} onClick={e => e.preventDefault()}>
      <div className="rW-meta mono">
        <span className="rW-no">N°{p.no}</span>
        <span className="rW-tag">{p.tag}</span>
        <span className="rW-one">{p.oneLiner}</span>
        <span className="rW-live">● IN PRODUCTION</span>
      </div>
      <div className="rW-track disp" ref={m} aria-hidden="true">
        {[0, 1, 2, 3].map(k => <span key={k}>{p.title} <i>↗</i>&nbsp;</span>)}
      </div>
    </a>
  );
}

/* Work E — Running Titles: every project is a running band of its own
   title; the band you hover opens onto the gradient */
export function WorkE() {
  return (
    <div className="rW">
      <div className="wrap work-head">
        <div className="label mono reveal"><span className="acc">( 02 )</span>&nbsp;&nbsp;SELECTED WORK&nbsp;&nbsp;·&nbsp;&nbsp;4 CASE STUDIES</div>
        <h2 className="h2 disp">
          <span className="reveal-mask"><span>FOUR AI SYSTEMS, <em>ALL LIVE,</em></span></span>
          <span className="reveal-mask"><span>ALL IN <em>PRODUCTION.</em></span></span>
        </h2>
      </div>
      <div className="rW-list">
        <Grain look="bright" />
        {projects.map((p, i) => <RunRow key={p.no} p={p} i={i} />)}
      </div>
    </div>
  );
}

/* Numbers J — Running Figures: the four numbers run as one giant band
   of gradient, with a quiet static row under it for anyone skimming */
export function NumbersJ() {
  const m = useMarquee(1, 0.055);
  return (
    <div className="rN">
      <div className="wrap"><NumHead /></div>
      <div className="rN-band on-dark" role="img" aria-label={NUMS.map(d => `${numText(d)} ${d[4]}`).join(", ")}>
        <Grain look="bright" />
        <div className="rN-track" ref={m} aria-hidden="true">
          {[0, 1].map(k => NUMS.map(d => (
            <span className="rN-item" key={k + d[0]}>
              <b className="disp">{numText(d)}</b>
              <span className="mono"><i>{d[0]}</i>{d[4]}</span>
              <em>✳</em>
            </span>
          )))}
        </div>
      </div>
      <div className="wrap rN-foot">
        {NUMS.map(d => (
          <div className="rN-cell reveal" key={d[0]}>
            <span className="mono rN-idx">{d[0]}</span>
            <span className="disp rN-val">{numText(d)}</span>
            <span className="mono rN-label">{d[4]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
