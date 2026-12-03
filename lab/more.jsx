import React, { useEffect, useRef, useState } from "react";
import { Grain, Chars, useMagnet, useMarquee, useScrub, useISTClock, reduced } from "./shared.jsx";
import { projects } from "../src/data/projects.js";

/* ══════════════════════════════════════════════════════════
   LAB — round two. More options per component, plus the
   pieces round one skipped: preloader, numbers, method.
   ══════════════════════════════════════════════════════════ */

const EMAIL = "vishnuvardhanmandagadla@gmail.com";

/* 0→1 as the element travels through the viewport; writes --prog
   and switches .on for children marked [data-step] */
function useProgress(start = 0.8, end = 0.35) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const steps = [...el.querySelectorAll("[data-step]")];
    if (reduced()) { el.style.setProperty("--prog", 1); steps.forEach(s => s.classList.add("on")); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * start - r.top) / (r.height + vh * (start - end)), 0), 1);
      if (Math.abs(p - last) > 0.002) {
        last = p;
        el.style.setProperty("--prog", p.toFixed(3));
        steps.forEach((s, i) => s.classList.toggle("on", p >= (i + 0.35) / steps.length));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [start, end]);
  return ref;
}

function useCountUp(target, prefix = "", suffix = "") {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { el.textContent = prefix + target + suffix; return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), dur = 1700;
      const frame = t => {
        const p = Math.min((t - t0) / dur, 1);
        el.textContent = prefix + Math.round(target * (1 - Math.pow(1 - p, 4))) + suffix;
        if (p < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, prefix, suffix]);
  return ref;
}

export const Nav = () => (
  <div className="h-nav mono">
    <span className="h-nav-name">VISHNU&nbsp;VARDHAN<span className="dim">&nbsp;— HYD, IN</span></span>
    <span className="h-nav-links"><span>WORK</span><span>METHOD</span><span>ABOUT</span></span>
    <span className="h-nav-talk"><span>LET'S&nbsp;TALK</span></span>
  </div>
);
export const LEDE = <>Production AI, <em>not demos</em> — from fine-tuned models and grounded retrieval to agents, voice and automation, I build the systems that put LLMs to work.</>;

/* ══════════════ PRELOADER ══════════════ */
function Loader({ grain, iris }) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    let timer, p = 0, started = false;
    const tick = () => {
      p = Math.min(p + 2 + Math.random() * 7, 100);
      setPct(Math.floor(p));
      if (p < 100) timer = setTimeout(tick, 45 + Math.random() * 55);
      else timer = setTimeout(() => setDone(true), 420);
    };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) { started = true; timer = setTimeout(tick, 350); }
    }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, []);
  return (
    <div className="loader">
      <div className="loader-stage" ref={ref}>
        <div className="loader-under">
          <span className="mono">PORTFOLIO — 2026 EDITION</span>
          <span className={`loader-name disp${done ? " in" : ""}`}><span>VISHNU VARDHAN</span></span>
        </div>
        <div className={`loader-curtain${iris ? " iris" : grain ? " on-dark" : ""}${done ? " done" : ""}`}>
          {iris ? <Grain look="light" /> : grain && <Grain look="bright" />}
          <span className="loader-mark disp">V·M</span>
          <span className="loader-count disp">{String(pct).padStart(2, "0")}</span>
          <span className="loader-foot mono">LOADING THE GOOD STUFF</span>
          <i className="loader-bar" style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </div>
    </div>
  );
}
export const LoaderA = () => <Loader />;
export const LoaderB = () => <Loader grain />;
export const LoaderC = () => <Loader iris />;

/* ══════════════ HERO ══════════════ */

/* D — Expanding Frame: white page, the grain sits in a framed panel
   that grows to full-bleed as you scroll */
export function HeroD() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.92 - r.top) / (vh * 0.8), 0), 1);
      if (Math.abs(p - last) > 0.002) { last = p; el.style.setProperty("--p", p.toFixed(3)); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="hero heroD on-light">
      <Nav />
      <div className="heroD-top">
        <h1 className="title disp">
          <span className="line"><Chars text="ENGINEERING" /></span>
          <span className="line tone"><Chars text="INTELLIGENCE." start={7} /></span>
        </h1>
        <div className="heroD-side rise" style={{ "--d": "0.8s" }}>
          <p className="lede disp">{LEDE}</p>
        </div>
      </div>
      <div className="heroD-marks mono rise" style={{ "--d": "1s" }}>
        <i>+</i><i>+</i><span>SCROLL TO EXPLORE</span><i>+</i><i>+</i>
      </div>
      <div className="heroD-frame" ref={ref}>
        <div className="heroD-panel on-dark">
          <Grain look="dark" />
          <div className="heroD-in">
            <span className="mono">● AI ENGINEER · GENERATIVE AI &amp; LLM SYSTEMS</span>
            <span className="heroD-big disp">FINE-TUNED.<br />GROUNDED.<br />SHIPPED.</span>
            <span className="mono">OPEN TO WORK — 2026</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* E — Grain Orb: white page, a breathing orb of gradient behind a centred title */
export function HeroE() {
  const a = useMagnet(), b = useMagnet();
  return (
    <div className="hero heroE on-light">
      <Nav />
      <div className="heroE-orb rise" style={{ "--d": "0.2s" }}><div><Grain look="bright" /></div></div>
      <div className="heroE-body">
        <div className="eyebrow mono rise" style={{ "--d": "0.1s" }}><i className="pulse" />AI ENGINEER&nbsp;&nbsp;·&nbsp;&nbsp;OPEN TO WORK</div>
        <h1 className="title disp">
          <span className="line"><Chars text="ENGINEERING" /></span>
          <span className="line"><Chars text="INTELLIGENCE." start={7} /></span>
        </h1>
        <p className="lede disp rise" style={{ "--d": "0.8s" }}>{LEDE}</p>
        <div className="cta rise" style={{ "--d": "0.95s" }}>
          <a className="btn btn-ember mono" href="#work" ref={a}><span>SELECTED&nbsp;WORK</span><span className="arr">↓</span></a>
          <a className="btn btn-line mono" href="/assets/Vishnu_Resume.pdf" download ref={b}><span>RÉSUMÉ</span><span className="arr">↧</span></a>
        </div>
      </div>
      <div className="heroE-foot mono rise" style={{ "--d": "1.1s" }}>
        <span>BASED IN HYDERABAD, INDIA</span><span>FINE-TUNED · GROUNDED · SHIPPED</span><span>( SCROLL )</span>
      </div>
    </div>
  );
}

/* ══════════════ SKILLS ══════════════ */

/* D — Typed Sentence: the practice writes itself out as you scroll */
const SENTENCE = [
  ["I fine-tune open models, ", 0], ["ground them with retrieval, ", 0], ["give them agents, tools and a voice, ", 0],
  ["test them with evals", 0], [" — then automate the whole loop.", 1],
];
export function SkillsD() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = [...el.querySelectorAll(".tc")];
    if (reduced()) { chars.forEach(c => c.classList.add("on")); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.82 - r.top) / (vh * 0.42 + r.height * 0.6), 0), 1);
      const n = Math.round(p * chars.length);
      if (n !== last) {
        last = n;
        chars.forEach((c, i) => { c.classList.toggle("on", i < n); c.classList.toggle("caret", i === n - 1 && n < chars.length); });
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="skillsD">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
        <p className="typed disp" ref={ref}>
          {SENTENCE.map(([part, em], k) => (
            <span key={k} className={em ? "em" : ""}>
              {part.split(" ").map((word, w, arr) => (
                <React.Fragment key={w}>
                  <span className="tw">{[...word].map((c, i) => <span className="tc" key={i}>{c}</span>)}</span>
                  {w < arr.length - 1 && " "}
                </React.Fragment>
              ))}
            </span>
          ))}
        </p>
        <div className="chips mono reveal">
          {["QLORA", "HUGGING FACE", "OLLAMA", "LANGCHAIN", "LANGGRAPH", "CREWAI", "MCP", "CLAUDE API", "FAISS", "CHROMADB", "FASTAPI", "RETELL AI", "N8N"].map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
    </div>
  );
}

/* ══════════════ WORK ══════════════ */

/* D — Framed Grid: four cells on hairlines; a hovered cell opens onto the grain */
export function WorkD() {
  return (
    <div className="workD">
      <div className="wrap work-head">
        <div className="label mono reveal"><span className="acc">( 02 )</span>&nbsp;&nbsp;SELECTED WORK&nbsp;&nbsp;·&nbsp;&nbsp;4 CASE STUDIES</div>
        <h2 className="h2 disp">
          <span className="reveal-mask"><span>FOUR AI SYSTEMS, <em>ALL LIVE,</em></span></span>
          <span className="reveal-mask"><span>ALL IN <em>PRODUCTION.</em></span></span>
        </h2>
      </div>
      <div className="wrap">
        <div className="wgrid">
          <Grain look="dark" />
          {projects.map(p => (
            <a className="wcell" key={p.no} href={`#/work/${p.no}`} data-project={p.no} data-cursor="open" onClick={e => e.preventDefault()}>
              <div className="wcell-in reveal">
                <div className="wcell-row mono"><span>N°{p.no}</span><span className="live">● IN PRODUCTION</span></div>
                <span className="wcell-ghost disp">{p.no}</span>
                <h3 className="wcell-title disp">{p.title}</h3>
                <p className="wcell-one">{p.oneLiner}</p>
                <div className="wcell-row mono wcell-foot"><span>{p.tag}</span><span className="wcell-arr">→</span></div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════ NUMBERS ══════════════ */
export const NUMS = [
  ["M.01", 60, "~", "%", "FEWER HALLUCINATIONS VS BASE MODEL"],
  ["M.02", 40, "~", "%", "FAQ ACCURACY GAIN — QLoRA FINE-TUNE"],
  ["M.03", 25, "", "+", "AI PIPELINES IN PRODUCTION"],
  ["M.04", 500, "$", "+", "API COST SAVED / MO — SELF-HOSTED"],
];
function Num({ d }) {
  const ref = useCountUp(d[1], d[2], d[3]);
  return (
    <div className="num reveal">
      <span className="num-idx mono">{d[0]}</span>
      <span className="num-val disp" ref={ref}>0</span>
      <span className="num-label mono">{d[4]}</span>
    </div>
  );
}
/* A — Stat strip: the quiet row you already have, kept small */
export function NumbersA() {
  return (
    <div className="numsA">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 03 )</span>&nbsp;&nbsp;MEASURED IN PRODUCTION, NOT NOTEBOOKS</div>
        <div className="num-grid">{NUMS.map(d => <Num key={d[0]} d={d} />)}</div>
      </div>
    </div>
  );
}
/* B — Grain scoreboard: the same four numbers, big, on a gradient panel */
export function NumbersB() {
  return (
    <div className="numsB">
      <div className="numsB-panel on-dark">
        <Grain look="dark" />
        <div className="numsB-in">
          <div className="label mono reveal">( 03 )&nbsp;&nbsp;MEASURED IN PRODUCTION, NOT NOTEBOOKS</div>
          <div className="num-grid">{NUMS.map(d => <Num key={d[0]} d={d} />)}</div>
        </div>
      </div>
    </div>
  );
}

/* odometer: every digit is a strip that rolls into place */
export function Odo({ value, className = "", on }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (on !== undefined) return;
    if (reduced()) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [on]);
  const roll = on !== undefined ? on : seen;
  let n = 0;
  return (
    <span className={`odo ${roll ? "roll" : ""} ${className}`} ref={ref} role="img" aria-label={value}>
      {[...value].map((c, i) => /\d/.test(c)
        ? <span className="odo-d" aria-hidden="true" key={i}><span className="odo-s" style={{ "--d": c, "--n": n++ }}>
            {Array.from({ length: 20 }, (_, k) => <span key={k}>{k % 10}</span>)}
          </span></span>
        : <span className="odo-c" aria-hidden="true" key={i}>{c}</span>)}
    </span>
  );
}
export const numText = d => d[2] + d[1] + d[3];
export const NumHead = () => (
  <div className="n-head">
    <div className="label mono reveal"><span className="acc">( 03 )</span>&nbsp;&nbsp;BY THE NUMBERS</div>
    <h2 className="h2 disp">
      <span className="reveal-mask"><span>MEASURED IN PRODUCTION,</span></span>
      <span className="reveal-mask"><span><em>NOT NOTEBOOKS.</em></span></span>
    </h2>
  </div>
);

/* C — Giant ledger: four full-width rows, digits roll in; hover turns a row
   into a window onto the gradient */
export function NumbersC() {
  return (
    <div className="nL">
      <div className="wrap">
        <NumHead />
        <div className="nL-list">
          <Grain look="bright" />
          {NUMS.map(d => (
            <div className="nL-row" key={d[0]}>
              <span className="nL-idx mono">{d[0]}</span>
              <span className="nL-label disp">{d[4]}</span>
              <Odo value={numText(d)} className="nL-val disp" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* D — Number stage: the section pins and one colossal number at a time rolls in */
export function NumbersD() {
  const ref = useRef(null);
  const [act, setAct] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stick = el.firstElementChild;
    if (reduced()) { stick.style.setProperty("--np", 1); return; }
    const top = parseFloat(getComputedStyle(stick).top) || 0;
    let raf, last = -1, cur = 0;
    const loop = () => {
      const r = el.getBoundingClientRect();
      const travel = Math.max(r.height - stick.offsetHeight, 1);
      const p = Math.min(Math.max((top - r.top) / travel, 0), 1);
      if (Math.abs(p - last) > 0.001) {
        last = p;
        stick.style.setProperty("--np", p.toFixed(4));
        const idx = Math.min(3, Math.floor(p * 4));
        if (idx !== cur) { cur = idx; setAct(idx); }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="nP" ref={ref}>
      <div className="nP-stick">
        <Grain look="mist" className="nP-glow" />
        <div className="wrap nP-in">
          <div className="nP-top">
            <div className="label mono"><span className="acc">( 03 )</span>&nbsp;&nbsp;MEASURED IN PRODUCTION, NOT NOTEBOOKS</div>
            <span className="nP-count mono"><b>0{act + 1}</b> / 04</span>
          </div>
          <div className="nP-stage">
            {NUMS.map((d, i) => (
              <div className={`nP-item${i === act ? " on" : i < act ? " past" : ""}`} key={d[0]}>
                <Odo value={numText(d)} on={i === act} className="nP-val disp" />
              </div>
            ))}
          </div>
          <div className="nP-list">
            {NUMS.map((d, i) => (
              <div className={`nP-li${i === act ? " on" : ""}`} style={{ "--i": i }} key={d[0]}>
                <i /><span className="mono">{d[0]}</span><span className="nP-lab disp">{d[4]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* E — Bento: one gradient card and three white ones, each number with a
   small drawing of what it means */
export function NumbersE() {
  return (
    <div className="nB">
      <div className="wrap">
        <NumHead />
        <div className="nB-grid">
          <div className="nB-card nB-hero on-dark">
            <Grain look="bright" />
            <div className="nB-in">
              <span className="nB-tag mono">M.01 — HALLUCINATIONS</span>
              <div>
                <Odo value="~60%" className="nB-val disp" />
                <p className="nB-label">Fewer hallucinations than the base model.</p>
              </div>
              <div className="nB-bars reveal">
                <div><span className="mono">BASE MODEL</span><i style={{ width: "100%" }} /></div>
                <div><span className="mono">GROUNDED + TUNED</span><i style={{ width: "40%" }} /></div>
              </div>
            </div>
          </div>
          <div className="nB-card">
            <div className="nB-in">
              <span className="nB-tag mono">M.02 — ACCURACY</span>
              <div>
                <Odo value="~40%" className="nB-val disp" />
                <p className="nB-label">FAQ accuracy gain from a QLoRA fine-tune.</p>
              </div>
              <div className="nB-gain reveal"><i /><b /></div>
            </div>
          </div>
          <div className="nB-card">
            <div className="nB-in">
              <span className="nB-tag mono">M.03 — SHIPPED</span>
              <div>
                <Odo value="25+" className="nB-val disp" />
                <p className="nB-label">AI pipelines running in production.</p>
              </div>
              <div className="nB-dots reveal">{Array.from({ length: 25 }, (_, k) => <b key={k} style={{ "--n": k }} />)}</div>
            </div>
          </div>
          <div className="nB-card nB-wide">
            <div className="nB-in nB-split">
              <div className="nB-col">
                <span className="nB-tag mono">M.04 — COST</span>
                <div>
                  <Odo value="$500+" className="nB-val disp" />
                  <p className="nB-label">API cost saved every month by self-hosting.</p>
                </div>
              </div>
              <div className="nB-cost reveal">
                {Array.from({ length: 14 }, (_, k) => <i key={k} className={k > 8 ? "lo" : ""} style={{ "--n": k, height: `${100 - (k < 9 ? k * 2.5 : 20 + (k - 8) * 11)}%` }} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* F — Capsules: each stat is a two-part capsule — the number on live gradient,
   the label on white — that clicks together as it arrives */
export function NumbersF() {
  return (
    <div className="nC">
      <div className="wrap">
        <NumHead />
        <div className="nC-stack">
          {NUMS.map((d, i) => (
            <div className="nC-cap reveal" key={d[0]}>
              <div className="nC-l on-dark"><Grain look="bright" /><Odo value={numText(d)} className="nC-val disp" /></div>
              <div className="nC-r"><span className="mono">{d[0]}</span><span className="nC-lab disp">{d[4]}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* G — Numbers in a sentence: one giant line that inks in as you scroll, the
   four numbers rolling in ember inside it */
export function NumbersG() {
  const ref = useScrub();
  const W = ({ t }) => t.split(" ").map((w, i) => <span className="w" key={i}>{w} </span>);
  return (
    <div className="nS">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 03 )</span>&nbsp;&nbsp;MEASURED IN PRODUCTION, NOT NOTEBOOKS</div>
        <p className="nS-text disp" ref={ref}>
          <W t="IN PRODUCTION, MY SYSTEMS CUT HALLUCINATIONS BY" /><Odo value="~60%" className="nS-num" />
          <W t=", LIFT FAQ ACCURACY" /><Odo value="~40%" className="nS-num" />
          <W t=", RUN" /><Odo value="25+" className="nS-num" />{" "}
          <W t="LIVE PIPELINES AND SAVE" /><Odo value="$500+" className="nS-num" />{" "}
          <W t="A MONTH BY SELF-HOSTING." />
        </p>
        <div className="nS-foot mono reveal"><span>VS BASE MODEL</span><i /><span>QLoRA FINE-TUNE</span><i /><span>IN PRODUCTION</span><i /><span>API COST</span></div>
      </div>
    </div>
  );
}

/* H — The receipts: the numbers print out on a paper receipt as you scroll */
export function NumbersH() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced()) { el.style.setProperty("--pr", 1); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.82 - r.top) / (vh * 0.62), 0), 1);
      if (Math.abs(p - last) > 0.002) { last = p; el.style.setProperty("--pr", p.toFixed(4)); el.classList.toggle("done", p > 0.995); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  const rows = [["HALLUCINATIONS VS BASE", "−60%"], ["FAQ ACCURACY · QLoRA", "+40%"], ["PIPELINES IN PRODUCTION", "25+"], ["API COST SAVED / MO", "$500+"]];
  return (
    <div className="nR">
      <div className="wrap nR-grid">
        <div className="nR-left">
          <div className="label mono reveal"><span className="acc">( 03 )</span>&nbsp;&nbsp;BY THE NUMBERS</div>
          <h2 className="nR-h disp">
            <span className="reveal-mask"><span>DON'T TAKE MY</span></span>
            <span className="reveal-mask"><span>WORD FOR IT.</span></span>
            <span className="reveal-mask"><span><em>HERE ARE THE</em></span></span>
            <span className="reveal-mask"><span><em>RECEIPTS.</em></span></span>
          </h2>
          <p className="nR-p reveal">Measured in production, not notebooks — every line below comes from a system that is live.</p>
        </div>
        <div className="nR-right" ref={ref}>
          <div className="nR-printer on-dark"><Grain look="bright" /><span className="mono">PROOF OF WORK</span><span className="mono nR-led"><i />PRINTING</span></div>
          <div className="nR-slot"><div className="nR-shade"><div className="nR-paper mono">
            <div className="nR-c"><b>VISHNU VARDHAN</b><span>AI ENGINEER — HYDERABAD, IN</span><span>RECEIPT N°0001 · 2026</span></div>
            <hr />
            {rows.map(([k, v]) => <div className="nR-row" key={k}><span>{k}</span><i /><b>{v}</b></div>)}
            <hr />
            <div className="nR-row nR-total"><span>STATUS</span><i /><b>ALL LIVE</b></div>
            <div className="nR-bar" />
            <div className="nR-c"><span>THANK YOU — NO DEMOS WERE HARMED</span></div>
          </div></div></div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════ SKILLS — round three (after the Awwwards element pages) ══════════════ */
const DISC = [
  ["FINE-TUNING", "LLM Fine-Tuning", "QLoRA · 4-BIT · HUGGING FACE · QWEN 2.5", "Open models adapted to a domain on consumer hardware."],
  ["RETRIEVAL", "RAG & Retrieval", "LANGCHAIN · FAISS · CHROMADB · EMBEDDINGS", "Answers grounded in live company data, not last month's training run."],
  ["AGENTS", "Agentic AI", "MCP · LANGGRAPH · CREWAI · FUNCTION CALLING", "Models that use tools, plan steps and finish the job."],
  ["VOICE AI", "Conversational & Voice", "RETELL AI · ELEVENLABS · TWILIO · WHATSAPP", "Agents that talk, qualify and book — on calls and in chat."],
  ["EVALS", "Prompting & Evals", "CLAUDE · GPT · GEMINI · EVAL SUITES", "Measured against the questions customers actually ask."],
  ["AUTOMATION", "Intelligent Automation", "N8N · MAKE.COM · FASTAPI · WEBHOOKS", "The whole loop — triage, retries, escalation — runs itself."],
];
const SkHead = ({ a = "SIX DISCIPLINES,", b = "ONE PRACTICE." }) => (
  <div className="sk3-head">
    <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
    <h2 className="h2 disp">
      <span className="reveal-mask"><span>{a}</span></span>
      <span className="reveal-mask"><span><em>{b}</em></span></span>
    </h2>
  </div>
);

/* E — Stacked giants: six names set huge and tight; the one you reach opens a
   drawer with a strip of live gradient carrying its tools */
export function SkillsE() {
  const ref = useRef(null), cv = useRef(null), hover = useRef(false);
  const [act, setAct] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf, cur = 0;
    const loop = () => {
      const lr = el.getBoundingClientRect();
      if (!hover.current && !reduced()) {
        const p = Math.min(Math.max((window.innerHeight * 0.5 - lr.top) / lr.height, 0), 0.999);
        const idx = Math.floor(p * DISC.length);
        if (idx !== cur) { cur = idx; setAct(idx); }
      } else cur = -1;
      const open = el.querySelector(".sG-row.on .sG-strip"), c = cv.current;
      if (open && c) {
        const r = open.getBoundingClientRect();
        c.style.width = `${r.width}px`;
        c.style.transform = `translate(${(r.left - lr.left).toFixed(1)}px, ${(r.top - lr.top).toFixed(1)}px)`;
        c.style.clipPath = `inset(0 0 ${Math.max(c.offsetHeight - r.height, 0).toFixed(1)}px 0 round 18px)`;
        c.style.opacity = 1;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="sG">
      <div className="wrap">
        <SkHead />
        <div className="sG-list" ref={ref} onMouseLeave={() => { hover.current = false; }}>
          <div className="sG-cv" ref={cv}><Grain look="bright" /></div>
          {DISC.map(([big, , tools, line], i) => (
            <div className={`sG-row${i === act ? " on" : ""}`} key={big} onMouseEnter={() => { hover.current = true; setAct(i); }}>
              <div className="sG-head">
                <h3 className="sG-name disp">{big}</h3>
                <span className="sG-no mono">( 0{i + 1} )</span>
              </div>
              <div className="sG-draw"><div className="sG-drawin">
                <div className="sG-strip mono"><span>{tools}</span><span aria-hidden="true">→</span></div>
                <p className="sG-line">{line}</p>
              </div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* F — Inline windows: one giant centred sentence of the practice, with pills
   of live gradient tucked between the words */
export function SkillsF() {
  const ref = useScrub();
  const Pill = ({ short, long, n }) => (
    <span className="sW-pill" style={{ "--n": n }}><Grain look="bright" /><span className="mono"><b>{short}</b><i>&nbsp;· {long}</i></span></span>
  );
  return (
    <div className="sW">
      <div className="wrap">
        <div className="label mono reveal sW-label"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
        <p className="sW-text disp" ref={ref}>
          <span className="sW-line"><span className="w">FINE-TUNING</span><Pill short="QLoRA" long="QWEN 2.5 · HUGGING FACE" n={0} /><span className="w">RAG</span></span>
          <span className="sW-line"><span className="w">AGENTS</span><Pill short="MCP" long="LANGGRAPH · CREWAI" n={1} /><span className="w">VOICE AI</span></span>
          <span className="sW-line"><span className="w">EVALS</span><Pill short="n8n" long="FASTAPI · WEBHOOKS" n={2} /><span className="w">AUTOMATION</span></span>
        </p>
        <div className="sW-foot mono reveal">
          <span className="acc">STACK —&nbsp;</span>
          PYTHON · QLORA · HUGGING FACE · OLLAMA · LANGCHAIN · LANGGRAPH · CREWAI · MCP · CLAUDE / GPT / GEMINI · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS · TWILIO · N8N
        </div>
      </div>
    </div>
  );
}

/* G — Framed six: a hairline grid of six cells; on hover a cell floods with
   ember and its icon draws itself */
const SK_ICONS = [
  <><path pathLength="1" d="M3 6h18M3 12h18M3 18h18" /><circle pathLength="1" cx="8" cy="6" r="2.2" /><circle pathLength="1" cx="15.5" cy="12" r="2.2" /><circle pathLength="1" cx="10" cy="18" r="2.2" /></>,
  <><path pathLength="1" d="M12 21H5V3h8l4 4v5" /><path pathLength="1" d="M8 8h4M8 12h5" /><circle pathLength="1" cx="16.5" cy="16.5" r="3" /><path pathLength="1" d="M18.7 18.7 21.5 21.5" /></>,
  <><circle pathLength="1" cx="5" cy="12" r="2.4" /><circle pathLength="1" cx="19" cy="5" r="2.4" /><circle pathLength="1" cx="19" cy="19" r="2.4" /><path pathLength="1" d="M7.2 11 16.8 6M7.2 13l9.6 5" /></>,
  <><path pathLength="1" d="M3 10v4M7.5 6v12M12 3v18M16.5 7v10M21 10v4" /></>,
  <><circle pathLength="1" cx="12" cy="12" r="9" /><path pathLength="1" d="m8 12.4 2.8 2.9L16 9.4" /></>,
  <><path pathLength="1" d="M4 11a8 8 0 0 1 14.5-3.6L20 9" /><path pathLength="1" d="M20 4.5V9h-4.5" /><path pathLength="1" d="M20 13a8 8 0 0 1-14.5 3.6L4 15" /><path pathLength="1" d="M4 19.5V15h4.5" /></>,
];
export function SkillsG() {
  return (
    <div className="sF">
      <div className="wrap">
        <SkHead />
        <div className="sF-grid">
          {DISC.map(([, name, tools, line], i) => (
            <div className="sF-cell" key={name}>
              <div className="sF-top">
                <span className="mono">0{i + 1}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{SK_ICONS[i]}</svg>
              </div>
              <div className="sF-mid">
                <h3 className="sF-name disp">{name}</h3>
                <p className="sF-line">{line}</p>
              </div>
              <div className="sF-chips mono">{tools.split(" · ").map(t => <span key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════ METHOD ══════════════ */
const STEPS = [
  ["01", "Curate", "SCRAPE · CLEAN · CHUNK · EMBED", "Sites, docs and sheets become Q&A pairs and embeddings an open model can learn from."],
  ["02", "Adapt", "QLoRA · 4-BIT · QWEN 2.5", "A lightweight open model is fine-tuned on that corpus, on consumer hardware."],
  ["03", "Ground", "RAG · VECTOR DB · LIVE DATA", "Retrieval feeds the model today's truth, so answers cite live data."],
  ["04", "Orchestrate", "AGENTS · FUNCTION CALLING · MCP", "Tools, agent loops and MCP connect the model to calendars, payments and channels."],
  ["05", "Ship", "EVALS · OLLAMA · OBSERVABILITY", "Evaluated on real questions, served, monitored. Finished means measured."],
];
const MethodHead = () => (
  <div className="m-head">
    <div className="label mono reveal"><span className="acc">( 04 )</span>&nbsp;&nbsp;METHOD</div>
    <h2 className="h2 disp">
      <span className="reveal-mask"><span>RAW MODEL IN.</span></span>
      <span className="reveal-mask"><span><em>REAL PRODUCT OUT.</em></span></span>
    </h2>
  </div>
);
/* A — Ember rail: the line draws down the page, each step lights as it arrives */
export function MethodA() {
  const ref = useProgress(0.7, 0.45);
  return (
    <div className="methodA">
      <div className="wrap">
        <MethodHead />
        <ol className="rail" ref={ref}>
          {STEPS.map(([no, name, sub, body]) => (
            <li className="rail-step" data-step key={no}>
              <i className="rail-node" />
              <span className="rail-no disp">{no}</span>
              <div><h3 className="rail-name disp">{name}</h3><span className="rail-sub mono">{sub}</span></div>
              <p className="rail-body">{body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
/* B — Five columns: one line fills left to right, columns rise in turn */
export function MethodB() {
  const ref = useProgress(0.85, 0.5);
  return (
    <div className="methodB">
      <div className="wrap">
        <MethodHead />
        <div className="cols5" ref={ref}>
          <i className="cols5-line" />
          {STEPS.map(([no, name, sub, body]) => (
            <div className="col5" data-step key={no}>
              <span className="col5-no disp">{no}</span>
              <h3 className="col5-name disp">{name}</h3>
              <span className="col5-sub mono">{sub}</span>
              <p className="col5-body">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* C — Pinned stage: the section pins, one step at a time takes the stage;
   the numeral rolls, the copy swaps, a plate of gradient fills as you go */
export function MethodC() {
  const ref = useRef(null);
  const [act, setAct] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stick = el.firstElementChild;
    if (reduced()) { stick.style.setProperty("--mp", 1); setAct(4); return; }
    const top = parseFloat(getComputedStyle(stick).top) || 0;
    let raf, last = -1, cur = 0;
    const loop = () => {
      const r = el.getBoundingClientRect();
      const travel = Math.max(r.height - stick.offsetHeight, 1);
      const p = Math.min(Math.max((top - r.top) / travel, 0), 1);
      if (Math.abs(p - last) > 0.001) {
        last = p;
        stick.style.setProperty("--mp", p.toFixed(4));
        const idx = Math.min(4, Math.floor(p * 5));
        if (idx !== cur) { cur = idx; setAct(idx); }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="mP" ref={ref}>
      <div className="mP-stick">
        <div className="wrap mP-in">
          <div className="mP-top">
            <div className="label mono"><span className="acc">( 04 )</span>&nbsp;&nbsp;METHOD</div>
            <div className="mP-claim disp">RAW MODEL IN. <em>REAL PRODUCT OUT.</em></div>
          </div>
          <div className="mP-main">
            <div className="mP-num disp" aria-hidden="true">
              <span>0</span>
              <span className="mP-roll"><span className="mP-strip" style={{ transform: `translateY(${-act * 20}%)` }}>
                {STEPS.map((_, i) => <span key={i}>{i + 1}</span>)}
              </span></span>
            </div>
            <div className="mP-steps">
              {STEPS.map(([no, name, sub, body], i) => (
                <div className={`mP-step${i === act ? " on" : i < act ? " past" : ""}`} key={no}>
                  <span className="mP-sub mono">{sub}</span>
                  <h3 className="mP-name disp">{name}</h3>
                  <p className="mP-body">{body}</p>
                </div>
              ))}
            </div>
            <div className="mP-plate on-dark">
              <Grain look="bright" />
              <div className="mP-cover" />
              <div className="mP-meter mono"><span>0{act + 1}</span><span>/ 05</span></div>
            </div>
          </div>
          <div className="mP-bar">
            {STEPS.map(([no, name], i) => (
              <div className={`mP-seg${i <= act ? " on" : ""}`} style={{ "--i": i }} key={no}>
                <i /><span className="mono">{no}&nbsp;&nbsp;{name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* D — Stacking cards: each step is a card that slides up and stacks on the
   last one; the final card is the gradient */
export function MethodD() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    const cards = [...el.children];
    let raf, lastKey = "";
    const loop = () => {
      const tops = cards.map(c => c.getBoundingClientRect().top);
      const h = cards[0].offsetHeight;
      const ks = cards.map((_, i) => {
        let k = 0;
        for (let j = i + 1; j < cards.length; j++) k += Math.min(Math.max(1 - (tops[j] - tops[i] - 16 * (j - i)) / h, 0), 1);
        return k;
      });
      const key = ks.map(k => k.toFixed(3)).join();
      if (key !== lastKey) { lastKey = key; cards.forEach((c, i) => c.style.setProperty("--k", ks[i].toFixed(3))); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="mS">
      <div className="wrap">
        <MethodHead />
        <div className="mS-stack" ref={ref}>
          {STEPS.map(([no, name, sub, body], i) => (
            <article className={`mS-card${i === 4 ? " mS-last on-dark" : ""}`} style={{ "--i": i }} key={no}>
              {i === 4 && <Grain look="bright" />}
              <div className="mS-in">
                <div className="mS-row mono"><span>STEP {no} / 05</span><span>{sub}</span></div>
                <div className="mS-mid">
                  <h3 className="mS-name disp">{name}</h3>
                  <span className="mS-no disp" aria-hidden="true">{no}</span>
                </div>
                <div className="mS-foot">
                  <p>{body}</p>
                  <div className="mS-meter"><i style={{ width: `${(i + 1) * 20}%` }} /></div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

/* E — Grain accordion: five doors on one gradient; the open door is a window
   onto it. Opens with scroll, or on hover */
export function MethodE() {
  const ref = useRef(null);
  const hover = useRef(false);
  const [act, setAct] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) return;
    let raf, cur = 0;
    const loop = () => {
      if (!hover.current) {
        const r = el.getBoundingClientRect(), vh = window.innerHeight;
        const p = Math.min(Math.max((vh * 0.52 - r.top) / (vh * 0.5), 0), 0.999);
        const idx = Math.floor(p * 5);
        if (idx !== cur) { cur = idx; setAct(idx); }
      } else cur = -1;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="mA">
      <div className="wrap">
        <MethodHead />
        <div className="mA-row" ref={ref} onMouseLeave={() => { hover.current = false; }}>
          <Grain look="bright" />
          {STEPS.map(([no, name, sub, body], i) => (
            <div className={`mA-col${i === act ? " on" : ""}`} key={no}
              onMouseEnter={() => { hover.current = true; setAct(i); }} onClick={() => { hover.current = true; setAct(i); }}>
              <div className="mA-shut"><span className="mono">{no}</span><span className="mA-vname disp">{name}</span></div>
              <div className="mA-open on-dark">
                <div className="mA-otop mono"><span>{no} / 05</span><span>{sub}</span></div>
                <div>
                  <h3 className="mA-name disp">{name}</h3>
                  <p className="mA-body">{body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════ CONTACT ══════════════ */

/* C — Running call: the whole band is the link, the words never stop */
export function ContactC() {
  const m = useMarquee(1, 0.07);
  const time = useISTClock();
  return (
    <div className="contactC">
      <div className="wrap cc-top">
        <div className="label mono reveal"><span className="acc">( 06 )</span>&nbsp;&nbsp;CONTACT</div>
        <p className="cc-sub disp reveal">Open to roles across AI — generative AI, LLM engineering, agents, applied AI &amp; automation.</p>
      </div>
      <a className="cc-band on-dark" href={`mailto:${EMAIL}`} data-cursor="none" aria-label="Email Vishnu">
        <Grain look="bright" />
        <div className="cc-track disp" ref={m} aria-hidden="true">
          {[0, 1, 2, 3].map(i => <span key={i}>LET'S TALK <i>↗</i> <em>LET'S TALK</em> <i>↗</i>&nbsp;</span>)}
        </div>
      </a>
      <div className="wrap cc-foot mono">
        <span>{EMAIL.toUpperCase()}</span><span>GITHUB ↗</span><span>LINKEDIN ↗</span><span>HYDERABAD — IST {time}</span><span>© 2026 VISHNU VARDHAN</span>
      </div>
    </div>
  );
}

/* ══════════════ QUOTE — more options ══════════════ */
const QUOTE_WORDS = [["INTELLIGENCE", 0], ["IS", 0], ["CHEAP.", 0], ["TRUST", 0], ["IS", 0], ["ENGINEERED.", 1]];

/* B — Scroll-ink: the line inks in word by word on the white page */
export function QuoteB() {
  const ref = useScrub();
  return (
    <div className="qB">
      <Grain look="mist" className="qB-glow" />
      <div className="wrap">
        <div className="qB-top mono reveal"><span className="acc">( N°01 )</span><span>WORKING PRINCIPLE</span></div>
        <blockquote className="qB-text disp" ref={ref}>
          {QUOTE_WORDS.map(([w, em], i) => <span key={i} className={`w${em ? " em" : ""}`}>{w} </span>)}
        </blockquote>
        <div className="qB-rule reveal" />
      </div>
    </div>
  );
}

/* C — Pinned switch: the section pins; a hairline between the two lines
   opens into a full grain panel, pushing the old words off screen */
export function QuoteC() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stick = el.firstElementChild;
    if (reduced()) { stick.style.setProperty("--e", 1); return; }
    const top = parseFloat(getComputedStyle(stick).top) || 0;
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect();
      const travel = Math.max(r.height - stick.offsetHeight, 1);
      const p = Math.min(Math.max((top - r.top) / travel, 0), 1);
      let e = Math.min(Math.max((p - 0.06) / 0.7, 0), 1);
      e = e * e * (3 - 2 * e);
      if (Math.abs(e - last) > 0.0015) { last = e; stick.style.setProperty("--e", e.toFixed(4)); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="qP" ref={ref}>
      <div className="qP-stick">
        <div className="qP-base">
          <div className="qP-tag mono"><span className="acc">( N°01 )</span><span>WORKING PRINCIPLE</span></div>
          <div className="qP-l1 disp"><span className="reveal-mask"><span>INTELLIGENCE IS</span></span></div>
          <div className="qP-l2 disp"><span className="reveal-mask"><span>CHEAP.</span></span></div>
          <div className="qP-hint mono">KEEP SCROLLING ↓</div>
        </div>
        <div className="qP-panel on-dark">
          <Grain look="bright" />
          <div className="qP-in">
            <div className="qP-tag mono"><span>( N°01 )</span><span>WORKING PRINCIPLE</span></div>
            <blockquote className="qP-big disp">TRUST IS<br />ENGINEERED.</blockquote>
            <div className="qP-by mono">EVALS · RETRIES · OBSERVABILITY</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* D — Grain capsule: the line inks in on white, then a capsule of live
   gradient wipes across the last word */
export function QuoteD() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll(".w")];
    const cap = el.querySelector(".qK-cap");
    if (reduced()) { words.forEach(w => (w.style.opacity = 1)); cap.style.setProperty("--k", 1); return; }
    let raf, last = -1;
    const loop = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.9 - r.top) / (vh * 0.64), 0), 1);
      if (Math.abs(p - last) > 0.002) {
        last = p;
        const n = words.length, t = p * (n + 2.6);
        words.forEach((w, i) => { w.style.opacity = 0.13 + 0.87 * Math.min(Math.max(t - i, 0), 1); });
        let k = Math.min(Math.max((t - n + 0.4) / 2, 0), 1);
        k = 1 - Math.pow(1 - k, 3);
        cap.style.setProperty("--k", k.toFixed(4));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="qK">
      <div className="wrap">
        <div className="qK-top mono reveal"><span className="acc">( N°01 )</span><span>WORKING PRINCIPLE</span></div>
        <blockquote className="qK-text disp" ref={ref}>
          <span className="qK-line"><span className="w">INTELLIGENCE </span><span className="w">IS</span></span>
          <span className="qK-line"><span className="w">CHEAP. </span><span className="w">TRUST </span><span className="w">IS</span></span>
          <span className="qK-line">
            <span className="qK-cap">
              <span className="qK-ghost">ENGINEERED.</span>
              <span className="qK-fill" aria-hidden="true"><Grain look="bright" /><span>ENGINEERED.</span></span>
            </span>
          </span>
        </blockquote>
        <div className="qK-foot mono reveal"><span>EVALS</span><i /><span>RETRIES</span><i /><span>OBSERVABILITY</span></div>
      </div>
    </div>
  );
}

/* E — Editorial split: a tall grain plate opens like a curtain beside the line */
export function QuoteE() {
  return (
    <div className="qE">
      <div className="wrap qE-grid">
        <div className="qE-panel reveal on-dark">
          <div className="qE-plate">
            <Grain look="bright" />
            <div className="qE-in">
              <span className="mono">WORKING PRINCIPLE</span>
              <span className="qE-no disp">N°01</span>
            </div>
          </div>
        </div>
        <div className="qE-right">
          <blockquote className="qE-text disp">
            <span className="reveal-mask"><span>INTELLIGENCE</span></span>
            <span className="reveal-mask"><span>IS CHEAP.</span></span>
            <span className="reveal-mask"><span>TRUST IS</span></span>
            <span className="reveal-mask"><span><em>ENGINEERED.</em></span></span>
          </blockquote>
          <div className="qE-foot mono reveal"><span>VISHNU VARDHAN</span><span>AI ENGINEER — 2026</span></div>
        </div>
      </div>
    </div>
  );
}
