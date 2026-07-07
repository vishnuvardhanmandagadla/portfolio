import { useEffect, useRef, useState } from "react";
import { useMagnet, useCountUp, useStepRail, useISTClock, isTouchDevice, prefersReducedMotion, EMAIL } from "../hooks.js";
import { projects } from "../data/projects.js";

/* ── HERO ───────────────────────────────────────────────── */
export function Hero() {
  const workBtn = useMagnet();
  const cvBtn = useMagnet();
  return (
    <section id="hero">
      <div className="light-shadows" aria-hidden="true"><i></i><i></i><i></i></div>

      <div className="hero-inner">
        <div className="hero-eyebrow mono reveal">
          <span className="acc">●</span>&nbsp; AI ENGINEER&nbsp;&nbsp;·&nbsp;&nbsp;GENERATIVE AI &amp; LLM SYSTEMS&nbsp;&nbsp;·&nbsp;&nbsp;OPEN TO WORK
        </div>

        <h1 className="hero-title disp">
          <span className="line reveal-mask"><span>ENGINEERING</span></span>
          <span className="line line-indent reveal-mask">
            <span><em className="acc-i">INTELLIGENCE</em><span className="acc">.</span></span>
          </span>
        </h1>

        <div className="hero-cols">
          <div className="hero-col-l reveal">
            <div className="mono h-list-head">/ PRACTICE</div>
            <ul className="h-list mono">
              <li>LLM&nbsp;FINE-TUNING&nbsp;(QLoRA)</li>
              <li>RAG&nbsp;&amp;&nbsp;RETRIEVAL&nbsp;SYSTEMS</li>
              <li>AGENTIC&nbsp;AI&nbsp;·&nbsp;MCP</li>
              <li>CONVERSATIONAL&nbsp;&amp;&nbsp;VOICE&nbsp;AI</li>
              <li>PROMPT&nbsp;ENGINEERING&nbsp;&amp;&nbsp;EVALS</li>
              <li>INTELLIGENT&nbsp;AUTOMATION</li>
            </ul>
          </div>
          <div className="hero-col-r reveal">
            <p className="hero-lede disp">
              Production AI, <em>not demos</em> — from fine-tuned models and grounded
              retrieval to agents, voice and automation, I build the systems that put
              LLMs to work.
            </p>
            <div className="hero-cta">
              <a className="btn-line mono" href="#work" ref={workBtn}>
                <span>SELECTED&nbsp;WORK</span><span className="arr">↓</span>
              </a>
              <a className="btn-line mono" href="/assets/Vishnu_Resume.pdf" download ref={cvBtn}>
                <span>RÉSUMÉ</span><span className="arr">↧</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-base mono reveal">
        <span>SCROLL</span>
        <span className="hero-base-mid">FINE-TUNED&nbsp;·&nbsp;GROUNDED&nbsp;·&nbsp;SHIPPED</span>
        <span>( 01 — 06 )</span>
      </div>
    </section>
  );
}

/* ── MARQUEE ────────────────────────────────────────────── */
const ROW_A = ["GENERATIVE AI", "LLM FINE-TUNING", "RAG PIPELINES", "AGENTIC SYSTEMS", "CONVERSATIONAL AI", "VOICE AGENTS", "PROMPT ENGINEERING", "SELF-HOSTED LLMs"];
const ROW_B = ["CLAUDE API", "LANGCHAIN", "LANGGRAPH", "CREWAI", "OLLAMA", "HUGGING FACE", "MCP", "FAISS", "CHROMADB", "FASTAPI", "RETELL AI", "n8n"];

function Track({ items, reverse }) {
  const doubled = [...items, ...items];
  return (
    <div className={`m-track${reverse ? " m-rev" : ""}`}>
      {doubled.map((w, i) => (
        <span key={i}>
          {w}&nbsp;&nbsp;<i>●</i>
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee m-solid"><Track items={ROW_A} /></div>
      <div className="marquee m-ghost"><Track items={ROW_B} reverse /></div>
    </div>
  );
}

/* ── WORK — editorial index: hairline rows, ember fill rises
   on hover, exits upward on leave. Quiet, classic. ────────── */
export function Work({ onOpen }) {
  return (
    <section id="work">
      <header className="sec-head">
        <div className="sec-label mono reveal">
          <span className="acc">( 02 )</span>&nbsp;&nbsp;SELECTED WORK&nbsp;&nbsp;·&nbsp;&nbsp;4 CASE STUDIES
        </div>
        <h2 className="sec-title disp reveal-mask">
          <span>Four AI systems, <em>all live,</em><br />all earning their keep in production.</span>
        </h2>
      </header>

      <div className="work-index">
        {projects.map(p => (
          <a
            key={p.no}
            className="wrow reveal"
            href={`#/work/${p.no}`}
            onClick={e => { e.preventDefault(); onOpen(`/work/${p.no}`); }}
          >
            <span className="wrow-no mono">N°{p.no}</span>
            <div className="wrow-main">
              <h3 className="wrow-title disp">{p.title}</h3>
              <p className="wrow-one">{p.oneLiner}</p>
            </div>
            <div className="wrow-meta mono">
              <span>{p.tag}</span>
              <span className="wrow-live">● IN PRODUCTION</span>
            </div>
            <span className="wrow-arr" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ── QUOTE ──────────────────────────────────────────────── */
export function Quote() {
  return (
    <section id="quote">
      <div className="q-mark disp acc" aria-hidden="true">“</div>
      <blockquote className="q-text disp">
        <span className="reveal-mask"><span>Intelligence is cheap.</span></span>
        <span className="reveal-mask"><span>Trust is</span></span>
        <span className="reveal-mask"><span><em>engineered.</em></span></span>
      </blockquote>
      <div className="q-by mono reveal">— WORKING PRINCIPLE N°01</div>
    </section>
  );
}

/* ── NUMBERS ────────────────────────────────────────────── */
function Num({ value, prefix, suffix, label }) {
  const ref = useCountUp(value, { prefix, suffix });
  return (
    <div className="num reveal">
      <span className="num-val disp" ref={ref}>0</span>
      <span className="mono">{label}</span>
    </div>
  );
}

export function Numbers() {
  return (
    <section id="numbers">
      <div className="sec-label mono reveal">
        <span className="acc">( 03 )</span>&nbsp;&nbsp;MEASURED IN PRODUCTION, NOT NOTEBOOKS
      </div>
      <div className="num-grid">
        <Num value={60} prefix="~" suffix="%" label="FEWER HALLUCINATIONS VS BASE MODEL" />
        <Num value={40} prefix="~" suffix="%" label="FAQ ACCURACY GAIN — QLoRA FINE-TUNE" />
        <Num value={25} suffix="+" label="AI PIPELINES IN PRODUCTION" />
        <Num value={500} prefix="$" suffix="+" label="API COST SAVED / MO — SELF-HOSTED" />
      </div>
    </section>
  );
}

/* ── METHOD — dark band, scroll-drawn pipeline rail ─────── */
const STEPS = [
  ["01", "Curate", "SCRAPE · CLEAN · CHUNK · EMBED",
   "Company sites, docs and sheets become instruction-style Q&A pairs and embeddings — data an open model can actually learn the domain from."],
  ["02", "Adapt", "QLoRA · 4-BIT · QWEN 2.5",
   "A lightweight open model is fine-tuned on that corpus — brand-accurate answers, trained on consumer hardware, no full-parameter cost."],
  ["03", "Ground", "RAG · VECTOR DB · LIVE DATA",
   "Retrieval feeds the model today's truth at inference time — answers cite live company data, not last month's training run."],
  ["04", "Orchestrate", "AGENTS · FUNCTION CALLING · MCP",
   "Function calling, agent loops and MCP connect the model to calendars, payments and channels — automation is one of its tools, not the point."],
  ["05", "Ship", "EVALS · OLLAMA · OBSERVABILITY",
   "Evaluated against the questions customers actually ask, self-hosted or API-served, monitored in production. Finished means measured."],
];
const PRINCIPLES = [
  ["P.01", "Self-host when it counts",
   "Ollama-served fine-tunes where privacy or per-query cost matters. Cloud frontier models where quality wins. The choice is an engineering decision, not a default."],
  ["P.02", "Ground everything",
   "No naked LLM answers in production. Retrieval over live data, domain fine-tunes, and evals against the questions customers actually ask."],
  ["P.03", "Automate the whole loop",
   "Triage, retries, escalation and observability are part of the build — not an afterthought. Finished means nobody has to watch it."],
];

export function Method() {
  const railRef = useStepRail();
  return (
    <section id="method">
      <header className="sec-head">
        <div className="sec-label mono reveal"><span className="acc">( 04 )</span>&nbsp;&nbsp;METHOD</div>
        <h2 className="sec-title disp reveal-mask">
          <span>Raw model in. <em>Real product out.</em></span>
        </h2>
        <p className="m-intro reveal">
          Five stages between a downloaded checkpoint and a system people trust —
          the same anatomy behind everything I ship.
        </p>
      </header>

      <ol className="m-steps" ref={railRef}>
        {STEPS.map(([no, name, sub, body]) => (
          <li className="mstep" key={no}>
            <span className="mstep-node" aria-hidden="true"></span>
            <span className="mstep-no disp" aria-hidden="true">{no}</span>
            <div className="mstep-main">
              <h3 className="mstep-name disp">{name}</h3>
              <span className="mstep-sub mono">{sub}</span>
            </div>
            <p className="mstep-body">{body}</p>
          </li>
        ))}
      </ol>

      <div className="m-principles">
        <div className="m-pr-head mono reveal">/ OPERATING PRINCIPLES</div>
        {PRINCIPLES.map(([idx, title, body]) => (
          <div className="m-pr reveal" key={idx}>
            <span className="mono m-pr-idx">{idx}</span>
            <h3 className="disp">{title}</h3>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── ABOUT ──────────────────────────────────────────────── */
export function About() {
  return (
    <section id="about">
      <header className="sec-head">
        <div className="sec-label mono reveal"><span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT</div>
      </header>
      <p className="about-lede disp">
        <span className="reveal-mask"><span>I'm Vishnu — I turn</span></span>
        <span className="reveal-mask"><span>open models into</span></span>
        <span className="reveal-mask"><span><em>systems people rely on.</em></span></span>
      </p>
      <p className="about-p reveal">
        I fine-tune models on real data, ground them in retrieval so they tell the
        truth, give them voices and tools — then hold them to production standards:
        evals, retries, observability. The interesting problems start after the
        demo works.
      </p>

      <div className="about-cols">
        <div className="a-col reveal">
          <h4 className="mono">/ FOCUS</h4>
          <div className="a-li mono">GENERATIVE AI &amp; LLM SYSTEMS</div>
          <div className="a-li mono">AGENTIC AI · MCP · TOOL USE</div>
          <div className="a-li mono">CONVERSATIONAL &amp; VOICE AI</div>
          <div className="a-li mono">APPLIED AI &amp; AUTOMATION</div>
        </div>
        <div className="a-col reveal">
          <h4 className="mono">/ CURRENTLY</h4>
          <div className="a-li mono">FINE-TUNING SMALL OPEN MODELS</div>
          <div className="a-li mono">BUILDING WITH MCP &amp; CLAUDE API</div>
          <div className="a-li mono">DESIGNING EVAL SUITES</div>
        </div>
        <div className="a-col reveal">
          <h4 className="mono">/ ELSEWHERE</h4>
          <a className="a-li mono" href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a className="a-li mono" href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a className="a-li mono" href={mailHref()} target="_blank" rel="noreferrer">EMAIL ↗</a>
        </div>
      </div>

      <div className="about-stack mono reveal">
        <span className="acc">STACK —&nbsp;</span>
        PYTHON · QLORA · HUGGING FACE · OLLAMA · LANGCHAIN · LANGGRAPH · CREWAI · MCP ·
        CLAUDE / GPT / GEMINI · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS ·
        TWILIO · META GRAPH API · N8N · MAKE.COM · FIREBASE · GCP
      </div>
    </section>
  );
}

/* ── CONTACT ────────────────────────────────────────────── */
/* Desktop: Gmail compose in a new tab (mailto: silently fails when
   no default mail app is set). Touch devices: mailto: — the native
   mail app always exists there and is the better hand-off. */
const SUBJECT = "Hi Vishnu — saw your portfolio";
const BODY = "Hi Vishnu,\n\nI came across your portfolio and would like to talk about ";
const COMPOSE =
  "https://mail.google.com/mail/?view=cm&fs=1" +
  `&to=${encodeURIComponent(EMAIL)}` +
  `&su=${encodeURIComponent(SUBJECT)}` +
  `&body=${encodeURIComponent(BODY)}`;
const MAILTO =
  `mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
const mailHref = () => (isTouchDevice() ? MAILTO : COMPOSE);

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copyRef = useMagnet();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };
  return (
    <section id="contact">
      <div className="sec-label mono reveal"><span className="acc">( 06 )</span>&nbsp;&nbsp;CONTACT</div>
      <h2 className="contact-title disp">
        <span className="reveal-mask"><span>LET'S</span></span>
        <span className="reveal-mask"><span><em className="acc-i">TALK</em><span className="acc">.</span></span></span>
      </h2>
      <p className="contact-sub reveal">
        Open to roles across AI — generative AI, LLM engineering, agents, applied AI &amp; automation.<br />
        Usually replies within a day.
      </p>
      <a className="contact-mail disp reveal" href={mailHref()} target="_blank" rel="noreferrer">{EMAIL}</a>
      <div className="contact-row mono reveal">
        <button onClick={copy} ref={copyRef}>{copied ? "COPIED ✓" : "COPY EMAIL"} ⧉</button>
        <a href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
        <a href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noreferrer">GITHUB ↗</a>
        <a href="tel:+919110360929">+91 91103 60929</a>
      </div>
    </section>
  );
}

/* ── FOOTER — the designed closing block ────────────────── */
export function Footer({ onNav }) {
  const time = useISTClock();
  const markRef = useRef(null);

  // ember glow follows the cursor along the wordmark's outline
  useEffect(() => {
    const el = markRef.current;
    if (!el || isTouchDevice() || prefersReducedMotion()) return;
    const move = e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", `${e.clientX - r.left}px`);
      el.style.setProperty("--gy", `${e.clientY - r.top}px`);
    };
    el.addEventListener("mousemove", move);
    return () => el.removeEventListener("mousemove", move);
  }, []);

  const go = id => e => {
    if (!onNav) return; // on home: plain anchor, Lenis glides
    e.preventDefault();
    onNav(id);
  };
  return (
    <footer>
      <div className="f-grid">
        <div className="f-col reveal">
          <h4 className="mono">/ MENU</h4>
          <a className="f-li mono" href="#work" onClick={go("work")}>WORK</a>
          <a className="f-li mono" href="#method" onClick={go("method")}>METHOD</a>
          <a className="f-li mono" href="#about" onClick={go("about")}>ABOUT</a>
          <a className="f-li mono" href="#contact" onClick={go("contact")}>CONTACT</a>
        </div>
        <div className="f-col reveal">
          <h4 className="mono">/ CONNECT</h4>
          <a className="f-li mono" href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a className="f-li mono" href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a className="f-li mono" href={mailHref()} target="_blank" rel="noreferrer">EMAIL ↗</a>
        </div>
        <div className="f-col reveal">
          <h4 className="mono">/ LOCALE</h4>
          <div className="f-li mono">HYDERABAD, INDIA</div>
          <div className="f-li mono">IST — {time}</div>
          <div className="f-li mono">REPLIES WITHIN A DAY</div>
        </div>
        <a className="f-top mono reveal" href="#top">BACK TO TOP&nbsp;<span>↑</span></a>
      </div>

      <div className="f-bottom mono">
        <span>© 2026 VISHNU VARDHAN MANDAGADLA</span>
        <span className="f-mid">DESIGNED &amp; ENGINEERED BY HAND — NO TEMPLATE</span>
        <span>EST. 2025</span>
      </div>

      <div className="f-mark disp" aria-hidden="true" ref={markRef}>
        VISHNU&nbsp;VARDHAN
        <span className="f-mark-glow">VISHNU&nbsp;VARDHAN</span>
      </div>
    </footer>
  );
}
