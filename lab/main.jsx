import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import { Grain, LOOKS, introBus, Chars, useMagnet, useMarquee, useScrub, useISTClock, reduced, touch } from "./shared.jsx";
import { projects } from "../src/data/projects.js";
import { LoaderA, LoaderB, LoaderC, HeroD, HeroE, SkillsD, WorkD, NumbersA, NumbersB, NumbersC, NumbersD, NumbersE, NumbersF, NumbersG, NumbersH, SkillsE, SkillsF, SkillsG, MethodA, MethodB, MethodC, MethodD, MethodE, ContactC, QuoteB, QuoteC, QuoteD, QuoteE } from "./more.jsx";
import "./preview.css";
import "./more.css";
import { NumbersI, NumbersJ, ContactD, HeroF, AboutD, WorkE } from "./remix.jsx";
import "./remix.css";
import { ProjectHost, warmProjectGrains } from "./project.jsx";
import "./project.css";

/* ══════════════════════════════════════════════════════════
   DESIGN LAB — component-by-component redesign previews.
   Orange + white, built on the grain gradient shader.
   Standalone: nothing here touches the live site.
   ══════════════════════════════════════════════════════════ */

const EMAIL = "vishnuvardhanmandagadla@gmail.com";

function HeroNav() {
  return (
    <div className="h-nav mono">
      <span className="h-nav-name">VISHNU&nbsp;VARDHAN<span className="dim">&nbsp;— HYD, IN</span></span>
      <span className="h-nav-links"><span>WORK</span><span>METHOD</span><span>ABOUT</span></span>
      <span className="h-nav-talk"><span>LET'S&nbsp;TALK</span></span>
    </div>
  );
}

const Cta = ({ primary = "btn-white", ghost = "btn-glass" }) => {
  const a = useMagnet(), b = useMagnet();
  return (
    <div className="cta">
      <a className={`btn ${primary} mono`} href="#work" ref={a}><span>SELECTED&nbsp;WORK</span><span className="arr">↓</span></a>
      <a className={`btn ${ghost} mono`} href="/assets/Vishnu_Resume.pdf" download ref={b}><span>RÉSUMÉ</span><span className="arr">↧</span></a>
    </div>
  );
};

const EYEBROW = <>AI ENGINEER&nbsp;&nbsp;·&nbsp;&nbsp;GENERATIVE AI &amp; LLM SYSTEMS&nbsp;&nbsp;·&nbsp;&nbsp;OPEN TO WORK</>;
const LEDE = <>Production AI, <em>not demos</em> — from fine-tuned models and grounded retrieval to agents, voice and automation, I build the systems that put LLMs to work.</>;

/* ══════════════ HERO ══════════════ */

/* A — Ember Window: bone page, the grain lives in an inset rounded panel */
function HeroA() {
  return (
    <div className="hero heroA">
      <div className="heroA-panel on-dark">
        <Grain look="hero" intro />
        <HeroNav />
        <div className="heroA-body">
          <div className="eyebrow mono rise" style={{ "--d": "0.1s" }}><i className="pulse" />{EYEBROW}</div>
          <h1 className="title disp">
            <span className="line"><Chars text="ENGINEERING" /></span>
            <span className="line indent tone"><Chars text="INTELLIGENCE." start={7} /></span>
          </h1>
          <div className="heroA-cols">
            <div className="rise" style={{ "--d": "0.75s" }}>
              <div className="mono list-head">/ PRACTICE</div>
              <ul className="h-list mono">
                <li>LLM FINE-TUNING (QLoRA)</li><li>RAG &amp; RETRIEVAL SYSTEMS</li><li>AGENTIC AI · MCP</li>
                <li>CONVERSATIONAL &amp; VOICE AI</li><li>PROMPT ENGINEERING &amp; EVALS</li><li>INTELLIGENT AUTOMATION</li>
              </ul>
            </div>
            <div className="rise" style={{ "--d": "0.9s" }}>
              <p className="lede disp">{LEDE}</p>
              <Cta />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* B — White Heat: full-bleed white field with orange smoke, ink type */
function HeroB() {
  return (
    <div className="hero heroB on-light">
      <Grain look="light" intro />
      <HeroNav />
      <div className="heroB-tab mono rise" style={{ "--d": "0.9s" }}>
        <span>BASED IN<br />HYDERABAD, INDIA</span><i />
      </div>
      <div className="heroB-side rise" style={{ "--d": "0.7s" }}>
        <span className="heroB-arrow">↘</span>
        <p className="lede disp">{LEDE}</p>
        <Cta primary="btn-ember" ghost="btn-line" />
      </div>
      <div className="heroB-foot">
        <div className="eyebrow mono rise" style={{ "--d": "0.1s" }}><i className="pulse" />{EYEBROW}</div>
        <h1 className="title title-xl disp">
          <span className="line"><Chars text="ENGINEERING" /></span>
          <span className="line tone"><Chars text="INTELLIGENCE." start={7} /></span>
        </h1>
      </div>
    </div>
  );
}

/* C — Orange Field: all-orange grain, the headline runs as a giant marquee */
function HeroC() {
  const m = useMarquee(1, 0.06);
  return (
    <div className="hero heroC on-dark">
      <Grain look="bright" intro />
      <HeroNav />
      <div className="heroC-body">
        <div className="eyebrow mono rise" style={{ "--d": "0.1s" }}><i className="pulse" />{EYEBROW}</div>
        <p className="lede lede-lg disp rise" style={{ "--d": "0.3s" }}>{LEDE}</p>
        <div className="rise" style={{ "--d": "0.5s" }}><Cta primary="btn-white" ghost="btn-glass" /></div>
      </div>
      <div className="heroC-run disp rise" style={{ "--d": "0.6s" }} aria-label="Engineering intelligence">
        <div className="heroC-track" ref={m} aria-hidden="true">
          {[0, 1, 2, 3].map(i => <span key={i}>ENGINEERING <em>INTELLIGENCE</em> —&nbsp;</span>)}
        </div>
      </div>
      <div className="heroC-facts mono rise" style={{ "--d": "0.8s" }}>
        <span>BASED IN HYDERABAD, INDIA</span><span>FINE-TUNED · GROUNDED · SHIPPED</span><span>( SCROLL )</span>
      </div>
    </div>
  );
}

/* ══════════════ SKILLS ══════════════ */
const ROW_A = ["GENERATIVE AI", "LLM FINE-TUNING", "RAG PIPELINES", "AGENTIC SYSTEMS", "CONVERSATIONAL AI", "VOICE AGENTS", "PROMPT ENGINEERING", "SELF-HOSTED LLMs"];
const ROW_B = ["CLAUDE API", "LANGCHAIN", "LANGGRAPH", "CREWAI", "OLLAMA", "HUGGING FACE", "MCP", "FAISS", "CHROMADB", "FASTAPI", "RETELL AI", "n8n"];
const PRACTICE = [
  ["LLM Fine-Tuning", "QLoRA · 4-bit · Hugging Face · Qwen 2.5", "Open models adapted to a domain on consumer hardware."],
  ["RAG & Retrieval", "LangChain · FAISS · ChromaDB · Embeddings", "Answers grounded in live company data, not last month's training run."],
  ["Agentic AI", "MCP · LangGraph · CrewAI · Function calling", "Models that use tools, plan steps and finish the job."],
  ["Conversational & Voice", "Retell AI · ElevenLabs · Twilio · WhatsApp", "Agents that talk, qualify and book — on calls and in chat."],
  ["Prompt Engineering & Evals", "Claude · GPT · Gemini · Eval suites", "Measured against the questions customers actually ask."],
  ["Intelligent Automation", "n8n · Make.com · FastAPI · Webhooks", "The whole loop — triage, retries, escalation — runs itself."],
];

/* A — Velocity marquee: two giant rows that surge with scroll speed */
function SkillsA() {
  const a = useMarquee(1, 0.05), b = useMarquee(-1, 0.04);
  const track = (items, ref) => (
    <div className="mq-track" ref={ref}>{[...items, ...items].map((w, i) => <span key={i}>{w}<i>●</i></span>)}</div>
  );
  return (
    <div className="skillsA">
      <div className="wrap sk-head">
        <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
      </div>
      <div className="mq">{track(ROW_A, a)}</div>
      <div className="mq mq-ghost">{track(ROW_B, b)}</div>
    </div>
  );
}

/* B — Capability index: classic rows, ember rises on hover and the tools slide in */
function SkillsB() {
  return (
    <div className="skillsB">
      <div className="wrap">
        <div className="sk-top">
          <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
          <h2 className="h2 disp">
            <span className="reveal-mask"><span>SIX DISCIPLINES,</span></span>
            <span className="reveal-mask"><span><em>ONE PRACTICE.</em></span></span>
          </h2>
        </div>
      </div>
      <div className="cap-index">
        {PRACTICE.map(([name, tools, line], i) => (
          <div className="cap-row" key={name}>
            <div className="cap-in wrap reveal">
              <span className="cap-no mono">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="cap-name disp">{name}</h3>
              <p className="cap-line">{line}</p>
              <span className="cap-tools mono">{tools}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* C — Spotlight wall: one giant sentence of skills that inks in as you scroll */
function SkillsC() {
  const ref = useScrub();
  const words = ["FINE-TUNING", "RAG", "AGENTS", "MCP", "VOICE AI", "EVALS", "PROMPTING", "SELF-HOSTED LLMs", "LANGGRAPH", "AUTOMATION"];
  return (
    <div className="skillsC">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 01 )</span>&nbsp;&nbsp;CAPABILITIES</div>
        <p className="wall disp" ref={ref}>
          {words.map((w, i) => (
            <React.Fragment key={w}><span className="w">{w}{i < words.length - 1 && <i>/</i>}</span>{" "}</React.Fragment>
          ))}
        </p>
        <div className="wall-foot mono reveal">
          <span className="acc">STACK —&nbsp;</span>
          PYTHON · QLORA · HUGGING FACE · OLLAMA · LANGCHAIN · LANGGRAPH · CREWAI · MCP · CLAUDE / GPT / GEMINI · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS · TWILIO · N8N
        </div>
      </div>
    </div>
  );
}

/* ══════════════ WORK ══════════════ */
const WorkHead = () => (
  <div className="wrap work-head">
    <div className="label mono reveal"><span className="acc">( 02 )</span>&nbsp;&nbsp;SELECTED WORK&nbsp;&nbsp;·&nbsp;&nbsp;4 CASE STUDIES</div>
    <h2 className="h2 disp">
      <span className="reveal-mask"><span>FOUR AI SYSTEMS, <em>ALL LIVE,</em></span></span>
      <span className="reveal-mask"><span>ALL EARNING THEIR KEEP</span></span>
      <span className="reveal-mask"><span>IN <em>PRODUCTION.</em></span></span>
    </h2>
  </div>
);

/* A — Grain window: hovering a row opens a window onto the live gradient */
function WorkA() {
  return (
    <div className="workA">
      <WorkHead />
      <div className="win-index">
        <Grain look="dark" />
        {projects.map(p => (
          <a key={p.no} className="wrow" href={`#/work/${p.no}`} data-project={p.no} data-cursor="open" onClick={e => e.preventDefault()}>
            <div className="wrow-in wrap reveal">
              <span className="wrow-no mono">N°{p.no}</span>
              <div className="wrow-main">
                <h3 className="wrow-title disp">{p.title}</h3>
                <p className="wrow-one">{p.oneLiner}</p>
              </div>
              <div className="wrow-meta mono"><span>{p.tag}</span><span className="live">● IN PRODUCTION</span></div>
              <span className="wrow-arr" aria-hidden="true">→</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

/* B — Split showcase: titles on the left, one live panel on the right */
function WorkB() {
  const [on, setOn] = useState(0);
  const p = projects[on];
  return (
    <div className="workB">
      <WorkHead />
      <div className="wrap split">
        <div className="split-list">
          {projects.map((x, i) => (
            <button key={x.no} className={`split-item${i === on ? " on" : ""}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}>
              <span className="mono split-no">N°{x.no}</span>
              <span className="disp split-title">{x.title}</span>
              <span className="mono split-tag">{x.tag}</span>
            </button>
          ))}
        </div>
        <div className="split-panel on-dark reveal" data-cursor="open">
          <Grain look="dark" />
          <div className="split-body" key={p.no}>
            <span className="split-ghost disp">{p.no}</span>
            <div className="mono split-live">● IN PRODUCTION&nbsp;&nbsp;·&nbsp;&nbsp;{p.tag}</div>
            <p className="split-one disp">{p.oneLiner}</p>
            <div className="split-stats">
              {p.outcomes.map((o, i) => (
                <div key={i} style={{ "--k": i }}>
                  <span className="disp">{o.num}{o.sub && <small>{o.sub}</small>}</span>
                  <span className="mono">{o.label}</span>
                </div>
              ))}
            </div>
            <span className="btn btn-white mono split-open" data-project={p.no}><span>READ CASE STUDY</span><span className="arr">→</span></span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* C — Horizontal gallery: vertical scroll drives a sideways run of big cards */
function WorkC() {
  const zone = useRef(null), track = useRef(null), bar = useRef(null);
  useEffect(() => {
    const z = zone.current, t = track.current;
    if (!z || !t) return;
    let raf, last = -1;
    const loop = () => {
      const r = z.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(Math.max(-r.top / span, 0), 1) : 0;
      if (Math.abs(p - last) > 0.0004) {
        last = p;
        const max = Math.max(t.scrollWidth - window.innerWidth, 0);
        t.style.transform = `translate3d(${-p * max}px,0,0)`;
        if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="workC">
      <div className="gal-zone" ref={zone}>
        <div className="gal-stick">
          <div className="gal-top wrap">
            <div className="label mono"><span className="acc">( 02 )</span>&nbsp;&nbsp;SELECTED WORK&nbsp;&nbsp;·&nbsp;&nbsp;KEEP SCROLLING →</div>
            <div className="gal-bar"><i ref={bar} /></div>
          </div>
          <div className="gal-track" ref={track}>
            <div className="gal-intro">
              <h2 className="h2 disp">FOUR AI<br />SYSTEMS,<br /><em>ALL LIVE.</em></h2>
            </div>
            {projects.map((p, i) => (
              <article className={`gal-card${i % 2 ? " gal-light" : " on-dark"}`} key={p.no} data-project={p.no} data-cursor="open">
                {i % 2 === 0 && <Grain look={i === 0 ? "dark" : "bright"} />}
                <div className="gal-card-in">
                  <div className="gal-row mono"><span>N°{p.no} / 04</span><span>{p.tag}</span></div>
                  <span className="gal-ghost disp">{p.no}</span>
                  <h3 className="gal-title disp">{p.title}</h3>
                  <p className="gal-one">{p.oneLiner}</p>
                  <div className="gal-stats">
                    {p.outcomes.map((o, k) => (
                      <div key={k}><span className="disp">{o.num}{o.sub && <small>{o.sub}</small>}</span><span className="mono">{o.label}</span></div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            <div className="gal-end disp">ALL<br />WORK&nbsp;→</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════ ABOUT ══════════════ */
const MANIFESTO = [["I'M", 0], ["VISHNU", 0], ["—", 0], ["I", 0], ["TURN", 0], ["OPEN", 0], ["MODELS", 0], ["INTO", 0], ["SYSTEMS", 1], ["PEOPLE", 1], ["RELY", 1], ["ON.", 1]];
const ABOUT_P = "I fine-tune models on real data, ground them in retrieval so they tell the truth, give them voices and tools — then hold them to production standards: evals, retries, observability. The interesting problems start after the demo works.";
const AboutCols = () => (
  <div className="a-cols">
    <div className="a-col reveal"><h4 className="mono">/ FOCUS</h4>
      <div className="a-li mono">GENERATIVE AI &amp; LLM SYSTEMS</div><div className="a-li mono">AGENTIC AI · MCP · TOOL USE</div><div className="a-li mono">CONVERSATIONAL &amp; VOICE AI</div></div>
    <div className="a-col reveal"><h4 className="mono">/ CURRENTLY</h4>
      <div className="a-li mono">FINE-TUNING SMALL OPEN MODELS</div><div className="a-li mono">BUILDING WITH MCP &amp; CLAUDE API</div><div className="a-li mono">DESIGNING EVAL SUITES</div></div>
    <div className="a-col reveal"><h4 className="mono">/ ELSEWHERE</h4>
      <a className="a-li mono" href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noopener noreferrer">GITHUB ↗</a><a className="a-li mono" href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a><a className="a-li mono" href={`mailto:${EMAIL}`}>EMAIL ↗</a></div>
  </div>
);

/* A — Scroll-ink manifesto on the white page */
function AboutA() {
  const ref = useScrub();
  return (
    <div className="aboutA">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT</div>
        <p className="manifesto disp" ref={ref}>
          {MANIFESTO.map(([w, em], i) => <span key={i} className={`w${em ? " em" : ""}`}>{w} </span>)}
        </p>
        <p className="about-p reveal">{ABOUT_P}</p>
        <AboutCols />
      </div>
    </div>
  );
}

/* B — Ember statement: the manifesto set in white inside a grain panel */
function AboutB() {
  return (
    <div className="aboutB">
      <div className="aboutB-panel on-dark">
        <Grain look="bright" />
        <div className="aboutB-in">
          <div className="label mono reveal">( 05 )&nbsp;&nbsp;ABOUT</div>
          <p className="manifesto disp">
            <span className="reveal-mask"><span>I'M VISHNU — I TURN</span></span>
            <span className="reveal-mask"><span>OPEN MODELS INTO</span></span>
            <span className="reveal-mask"><span>SYSTEMS PEOPLE RELY ON.</span></span>
          </p>
          <div className="aboutB-grid">
            <p className="about-p reveal">{ABOUT_P}</p>
            <AboutCols />
          </div>
        </div>
      </div>
    </div>
  );
}

/* C — Ember drift: the white manifesto with grain smoke drifting in from the right wall */
function AboutC() {
  const ref = useScrub();
  return (
    <div className="aboutA aboutC">
      <Grain look="mist" className="aboutC-glow" />
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT</div>
        <p className="manifesto disp" ref={ref}>
          {MANIFESTO.map(([w, em], i) => <span key={i} className={`w${em ? " em" : ""}`}>{w} </span>)}
        </p>
        <p className="about-p reveal">{ABOUT_P}</p>
        <AboutCols />
      </div>
    </div>
  );
}

/* ══════════════ QUOTE (upgraded ember band) ══════════════ */
function Quote() {
  return (
    <div className="quote on-dark">
      <Grain look="bright" />
      <blockquote className="q-text disp">
        <span className="reveal-mask"><span>INTELLIGENCE IS CHEAP.</span></span>
        <span className="reveal-mask"><span>TRUST IS</span></span>
        <span className="reveal-mask"><span><u>ENGINEERED.</u></span></span>
      </blockquote>
      <div className="q-by mono reveal">— WORKING PRINCIPLE N°01</div>
    </div>
  );
}

/* ══════════════ CONTACT + FOOTER ══════════════ */
function FootCols({ time }) {
  return (
    <div className="f-grid">
      <div className="f-col reveal"><h4 className="mono">/ MENU</h4><span className="f-li mono">WORK</span><span className="f-li mono">METHOD</span><span className="f-li mono">ABOUT</span></div>
      <div className="f-col reveal"><h4 className="mono">/ CONNECT</h4><span className="f-li mono">GITHUB ↗</span><span className="f-li mono">LINKEDIN ↗</span><span className="f-li mono">EMAIL ↗</span></div>
      <div className="f-col reveal"><h4 className="mono">/ LOCALE</h4><span className="f-li mono">HYDERABAD, INDIA</span><span className="f-li mono">IST — {time}</span><span className="f-li mono">REPLIES WITHIN A DAY</span></div>
    </div>
  );
}
const CONTACT_SUB = "Open to roles across AI — generative AI, LLM engineering, agents, applied AI & automation. Usually replies within a day.";

/* A — Grain finale: contact and footer share one tall gradient panel */
function ContactA() {
  const time = useISTClock();
  const m = useMagnet();
  return (
    <div className="contactA">
      <div className="contactA-panel on-dark">
        <Grain look="dark" />
        <div className="contactA-in">
          <div className="label mono reveal">( 06 )&nbsp;&nbsp;CONTACT</div>
          <h2 className="talk disp">
            <span className="reveal-mask"><span>LET'S</span></span>
            <span className="reveal-mask"><span className="tone">TALK.</span></span>
          </h2>
          <p className="contact-sub reveal">{CONTACT_SUB}</p>
          <a className="btn btn-white btn-lg mono reveal" href={`mailto:${EMAIL}`} ref={m}><span>{EMAIL.toUpperCase()}</span><span className="arr">↗</span></a>
          <FootCols time={time} />
          <div className="f-bottom mono"><span>© 2026 VISHNU VARDHAN MANDAGADLA</span><span>DESIGNED &amp; ENGINEERED BY HAND — NO TEMPLATE</span></div>
          <div className="f-mark disp" aria-hidden="true">VISHNU&nbsp;VARDHAN</div>
        </div>
      </div>
    </div>
  );
}

/* B — White finale: ink type, one big magnetic ember button, grain in the wordmark */
function ContactB() {
  const time = useISTClock();
  const m = useMagnet(0.28);
  return (
    <div className="contactB">
      <div className="wrap">
        <div className="label mono reveal"><span className="acc">( 06 )</span>&nbsp;&nbsp;CONTACT</div>
        <div className="cb-top">
          <h2 className="talk disp">
            <span className="reveal-mask"><span>LET'S WORK</span></span>
            <span className="reveal-mask"><span>TOGETHER<em>.</em></span></span>
          </h2>
          <a className="hello reveal" href={`mailto:${EMAIL}`} ref={m} data-cursor="none">
            <Grain look="bright" />
            <span className="mono">SAY HELLO&nbsp;↗</span>
          </a>
        </div>
        <div className="cb-row reveal">
          <p className="contact-sub">{CONTACT_SUB}</p>
          <div className="cb-pills mono"><span>{EMAIL.toUpperCase()}</span><span>+91 91103 60929</span></div>
        </div>
        <FootCols time={time} />
        <div className="f-bottom mono"><span>© 2026 VISHNU VARDHAN MANDAGADLA</span><span>DESIGNED &amp; ENGINEERED BY HAND — NO TEMPLATE</span></div>
      </div>
      <div className="f-mark f-mark-grad disp" aria-hidden="true">VISHNU&nbsp;VARDHAN</div>
    </div>
  );
}

/* ══════════════ LAB SHELL ══════════════ */
const LAB = [
  { id: "loader", no: "00", title: "PRELOADER", options: [
    { key: "A", name: "Ink Counter", note: "Dark curtain · ember counter · lifts to reveal the name", C: LoaderA },
    { key: "B", name: "Grain Counter", note: "The curtain itself is the orange gradient", C: LoaderB },
    { key: "C", name: "Grain Iris", note: "Light grain, ink counter — the page opens through a soft growing circle instead of a shutter", C: LoaderC },
  ]},
  { id: "hero", no: "01", title: "HERO", options: [
    { key: "A", name: "Ember Window", note: "Bone page · gradient in a rounded panel · letters rise", C: HeroA },
    { key: "B", name: "White Heat", note: "White field with orange smoke · giant ink title", C: HeroB },
    { key: "C", name: "Orange Field", note: "All-orange grain · headline runs as a marquee", C: HeroC },
    { key: "D", name: "Expanding Frame", note: "White page · framed gradient grows full-width on scroll", C: HeroD },
    { key: "E", name: "Grain Orb", note: "White page · breathing orb behind a centred title", C: HeroE },
    { key: "F", name: "Capsule Title", note: "Grain Capsule style — white page, a capsule of live gradient wipes across INTELLIGENCE.", C: HeroF },
  ]},
  { id: "skills", no: "02", title: "SKILLS", options: [
    { key: "A", name: "Velocity Marquee", note: "Two giant rows that speed up with your scroll", C: SkillsA },
    { key: "B", name: "Capability Index", note: "Classic rows · ember rises on hover, tools slide in", C: SkillsB },
    { key: "C", name: "Spotlight Wall", note: "One giant line of skills that inks in on scroll", C: SkillsC },
    { key: "D", name: "Typed Sentence", note: "Your practice types itself out as you scroll", C: SkillsD },
    { key: "E", name: "Stacked Giants", note: "Six giant names, tight — the one you reach opens a drawer with a strip of live gradient", C: SkillsE },
    { key: "F", name: "Inline Windows", note: "One giant centred sentence with pills of gradient tucked between the words — hover a pill", C: SkillsF },
    { key: "G", name: "Framed Six", note: "Hairline grid of six cells — hover floods a cell with ember and its icon draws itself", C: SkillsG },
  ]},
  { id: "work", no: "03", title: "WORK", options: [
    { key: "A", name: "Grain Window", note: "Hover a row — it opens onto the live gradient", C: WorkA },
    { key: "B", name: "Split Showcase", note: "Titles left · one live panel with results right", C: WorkB },
    { key: "C", name: "Horizontal Gallery", note: "Scroll down, the cards travel sideways", C: WorkC },
    { key: "D", name: "Framed Grid", note: "Four cells on hairlines · hover opens the gradient", C: WorkD },
    { key: "E", name: "Running Titles", note: "Running Call style — each project is a running band of its title; hover opens the gradient", C: WorkE },
  ]},
  { id: "quote", no: "04", title: "QUOTE", options: [
    { key: "A", name: "Grain Band", note: "Your ember band, now a living gradient", C: Quote },
    { key: "B", name: "Scroll-Ink Line", note: "White page, the line inks in word by word as you scroll", C: QuoteB },
    { key: "C", name: "Pinned Switch", note: "Section pins — a hairline between the lines opens into a full grain panel", C: QuoteC },
    { key: "D", name: "Grain Capsule", note: "The line inks in on white, then a capsule of live gradient wipes over the last word", C: QuoteD },
    { key: "E", name: "Editorial Split", note: "A tall grain plate opens like a curtain beside the stacked line", C: QuoteE },
  ]},
  { id: "numbers", no: "05", title: "NUMBERS", options: [
    { key: "A", name: "Stat Strip", note: "The quiet one-row strip, kept small", C: NumbersA },
    { key: "B", name: "Grain Scoreboard", note: "Same numbers, big, on a gradient panel", C: NumbersB },
    { key: "C", name: "Giant Ledger", note: "Full-width rows, digits roll in — hover a row and it becomes a window onto the gradient", C: NumbersC },
    { key: "D", name: "Number Stage", note: "Section pins — one colossal number at a time rolls in as you scroll", C: NumbersD },
    { key: "E", name: "Bento", note: "One gradient card, three white — each number with a small drawing of what it means", C: NumbersE },
    { key: "F", name: "Capsules", note: "Each stat is a two-part capsule — number on gradient, label on white — that clicks together", C: NumbersF },
    { key: "G", name: "In a Sentence", note: "One giant line inks in as you scroll, the four numbers rolling in ember inside it", C: NumbersG },
    { key: "H", name: "The Receipts", note: "The numbers print out on a paper receipt as you scroll", C: NumbersH },
    { key: "I", name: "Expanding Scoreboard", note: "Expanding Frame style — the framed gradient grows full-width as the numbers roll in", C: NumbersI },
    { key: "J", name: "Running Figures", note: "Running Call style — the four numbers run as one giant gradient band", C: NumbersJ },
  ]},
  { id: "method", no: "06", title: "METHOD", options: [
    { key: "A", name: "Ember Rail", note: "A line draws down, each step lights as it arrives", C: MethodA },
    { key: "B", name: "Five Columns", note: "A line fills left to right, columns rise in turn", C: MethodB },
    { key: "C", name: "Pinned Stage", note: "Section pins — numeral rolls, copy swaps, a plate of gradient fills step by step", C: MethodC },
    { key: "D", name: "Stacking Cards", note: "Each step slides up and stacks on the last; the final card is the gradient", C: MethodD },
    { key: "E", name: "Grain Accordion", note: "Five doors on one gradient — opens with scroll or hover", C: MethodE },
  ]},
  { id: "about", no: "07", title: "ABOUT", options: [
    { key: "A", name: "Scroll-Ink Manifesto", note: "Words fill with ink as you scroll", C: AboutA },
    { key: "B", name: "Ember Statement", note: "Manifesto in white inside an orange grain panel", C: AboutB },
    { key: "C", name: "Ember Drift", note: "White manifesto, grain smoke drifting in from the right wall", C: AboutC },
    { key: "D", name: "Capsule Manifesto", note: "Grain Capsule style — the manifesto inks in, then a capsule wipes over the last words", C: AboutD },
  ]},
  { id: "contact", no: "08", title: "CONTACT + FOOTER", options: [
    { key: "A", name: "Grain Finale", note: "One tall gradient panel closes the page", C: ContactA },
    { key: "B", name: "White Finale", note: "Ink type · big magnetic button · gradient wordmark", C: ContactB },
    { key: "C", name: "Running Call", note: "A giant running LET'S TALK band is the link", C: ContactC },
    { key: "D", name: "Expanding Finale", note: "Expanding Frame style — the page ends on a frame that grows until it fills the screen", C: ContactD },
  ]},
];

function LabBlock({ block, choice, onPick }) {
  const [run, setRun] = useState(0);
  const root = useRef(null);
  const opt = block.options.find(o => o.key === choice) || block.options[0];
  const View = opt.C;

  // entrance + reveals re-arm every time the option changes or is replayed
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const enter = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("go"))); enter.disconnect(); }
    }, { threshold: 0.05 });
    enter.observe(el);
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
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    el.querySelectorAll(".reveal, .reveal-mask").forEach(n => io.observe(n));
    return () => { enter.disconnect(); io.disconnect(); };
  }, [choice, run]);

  return (
    <section className="lab-block" id={block.id}>
      <div className="lab-bar mono">
        <span className="lab-id"><b>{block.no}</b>{block.title}</span>
        <div className="lab-tabs">
          {block.options.map(o => (
            <button key={o.key} className={o.key === opt.key ? "on" : ""} onClick={() => { onPick(block.id, o.key); setRun(r => r + 1); }}>
              <b>{o.key}</b><span>{o.name}</span>
            </button>
          ))}
        </div>
        <span className="lab-note">{opt.note}</span>
        <button className="lab-replay" onClick={() => setRun(r => r + 1)} title="Replay the entrance animation">↻ REPLAY</button>
      </div>
      <div className="lab-view" ref={root} key={`${opt.key}-${run}`}>
        <View />
      </div>
    </section>
  );
}

function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const cur = ref.current;
    if (!cur || touch() || reduced()) return;
    let mx = -100, my = -100, x = -100, y = -100, raf;
    const move = e => { mx = e.clientX; my = e.clientY; };
    const over = e => {
      const open = e.target.closest?.('[data-cursor="open"]');
      const none = e.target.closest?.('[data-cursor="none"]');
      const link = e.target.closest?.("a, button");
      cur.classList.toggle("is-open", !!open);
      cur.classList.toggle("is-link", !open && !!link && !none);
      cur.classList.toggle("is-none", !!none);
    };
    const loop = () => {
      const dx = mx - x, dy = my - y;
      if (Math.abs(dx) > 0.08 || Math.abs(dy) > 0.08) {
        x += dx * 0.2; y += dy * 0.2;
        cur.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`;
      }
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseover", over); cancelAnimationFrame(raf); };
  }, []);
  return <div id="cur" ref={ref} aria-hidden="true"><span>OPEN&nbsp;↗</span></div>;
}

function App() {
  const [picks, setPicks] = useState(() => {
    const base = Object.fromEntries(LAB.map(b => [b.id, b.options[0].key]));
    try { Object.assign(base, JSON.parse(localStorage.getItem("vm-lab-picks") || "{}")); } catch {}
    // ?hero=B&work=C … lets a specific combination be linked
    const q = new URLSearchParams(location.search);
    LAB.forEach(b => { const v = (q.get(b.id) || "").toUpperCase(); if (b.options.some(o => o.key === v)) base[b.id] = v; });
    return base;
  });
  const pick = (id, key) => setPicks(p => {
    const next = { ...p, [id]: key };
    try { localStorage.setItem("vm-lab-picks", JSON.stringify(next)); } catch {}
    return next;
  });

  useLenis();

  return (
    <>
      <Cursor />
      <header className="lab-intro">
        <div className="wrap">
          <div className="label mono"><span className="acc">●</span>&nbsp;&nbsp;DESIGN LAB — PORTFOLIO REDESIGN PREVIEWS</div>
          <h1 className="disp">Pick one option per component.</h1>
          <p>Each section below has options <b>A, B, C…</b> in its dark bar — switch them, scroll through, hover everything.
            Tell me your picks (for example “Hero B, Skills B, Work A…”) and I'll build the final portfolio from them.</p>
          <div className="lab-sites">
            {Object.entries(SITE_PRESETS).map(([v, x]) => <a key={v} className="lab-site mono" href={`./site.html?v=${v}`}><span>PREVIEW {v} — {x.name}</span><i>→</i></a>)}
          </div>
          <a className="lab-site alt mono" href="./site.html?mine"><span>SEE YOUR PICKS — AS ONE COMPLETE SITE</span><i>→</i></a>
          <div className="lab-map">
            {LAB.map(b => (
              <div className="lab-map-row" key={b.id}>
                <a className="mono lab-map-id" href={`#${b.id}`}><b>{b.no}</b>{b.title}</a>
                <div className="lab-map-opts">
                  {b.options.map(o => (
                    <button key={o.key} className={picks[b.id] === o.key ? "on" : ""} title={o.note}
                      onClick={() => {
                        pick(b.id, o.key);
                        const el = document.getElementById(b.id);
                        if (window.__lenis) window.__lenis.scrollTo(el, { duration: 1.4 });
                        else el.scrollIntoView({ behavior: "smooth" });
                      }}>
                      <b className="mono">{o.key}</b>
                      <span><strong>{o.name}</strong><small>{o.note}</small></span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>
      <main>
        {LAB.map(b => <LabBlock key={b.id} block={b} choice={picks[b.id]} onPick={pick} />)}
      </main>
      <div className="lab-picks mono" aria-live="polite">
        <span>YOUR PICKS</span>
        {LAB.filter(b => b.options.length > 1).map(b => <b key={b.id}>{b.title.split(" ")[0]} {picks[b.id]}</b>)}
        <a href="./site.html?mine">VIEW AS ONE SITE →</a>
      </div>
    </>
  );
}

/* ══════════════ FULL SITE PREVIEW ══════════════
   One complete page assembled from the lab: my own pick per component.
   Served at /lab/site.html — still nothing here touches the live site. */
const SITE_DEFAULT = { loader: "B", hero: "D", skills: "B", work: "B", numbers: "E", quote: "B", method: "E", about: "C", contact: "A" };
const SITE_ORDER = [["top", "hero"], ["skills", "skills"], ["work", "work"], ["numbers", "numbers"], ["quote", "quote"], ["method", "method"], ["about", "about"], ["contact", "contact"]];
// site.html        -> my own pick
// site.html?mine   -> whatever is picked in the lab (saved in this browser); ?hero=B... overrides either
const SITE_Q = new URLSearchParams(location.search);
const SITE_MINE = SITE_Q.has("mine");
// site.html?v=1|2|3 -> three complete directions of my own
const SITE_PRESETS = {
  1: { name: "THE CAPSULE", picks: { loader: "B", hero: "F", skills: "F", work: "B", numbers: "I", quote: "B", method: "E", about: "C", contact: "A" } },
  2: { name: "THE RUNNING LINE", picks: { loader: "A", hero: "E", skills: "E", work: "E", numbers: "E", quote: "B", method: "E", about: "D", contact: "D" } },
  3: { name: "WHITE HEAT", picks: { loader: "B", hero: "B", skills: "G", work: "A", numbers: "J", quote: "B", method: "E", about: "C", contact: "B" } },
};
const SITE_V = SITE_PRESETS[SITE_Q.get("v")] ? SITE_Q.get("v") : "";
// The approved build (root index.html, <html data-live="1">): the user's confirmed
// picks, fixed — no query overrides, no saved lab picks, no preview switcher.
const SITE_LIVE = document.documentElement.dataset.live === "1";
const LIVE_PICKS = { loader: "A", hero: "A", skills: "F", work: "A", numbers: "B", quote: "B", method: "E", about: "C", contact: "D" };
const SITE_PICKS = (() => {
  if (SITE_LIVE) return { ...SITE_DEFAULT, ...LIVE_PICKS };
  const base = { ...SITE_DEFAULT, ...(SITE_V ? SITE_PRESETS[SITE_V].picks : {}) };
  if (SITE_MINE) { try { Object.assign(base, JSON.parse(localStorage.getItem("vm-lab-picks") || "{}")); } catch {} }
  LAB.forEach(b => { const v = (SITE_Q.get(b.id) || "").toUpperCase(); if (b.options.some(o => o.key === v)) base[b.id] = v; });
  return base;
})();
const siteOpt = id => { const b = LAB.find(x => x.id === id); return b.options.find(o => o.key === SITE_PICKS[id]) || b.options[0]; };
const SITE = SITE_ORDER.map(([sec, id]) => [sec, siteOpt(id).C]);
const SITE_NAV = [["work", "WORK"], ["method", "METHOD"], ["about", "ABOUT"]];

function useLenis() {
  useEffect(() => {
    if (reduced() || touch()) return;
    const lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, anchors: true });
    window.__lenis = lenis;
    let raf;
    const loop = t => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); window.__lenis = null; };
  }, []);
}

/* a section of the page: arms the entrance + scroll reveals once `ready` */
function SiteSection({ id, ready, children }) {
  const root = useRef(null);
  useEffect(() => {
    const el = root.current;
    if (!el || !ready) return;
    const enter = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("go"))); enter.disconnect(); }
    }, { threshold: 0.05 });
    enter.observe(el);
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
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    el.querySelectorAll(".reveal, .reveal-mask").forEach(n => io.observe(n));
    return () => { enter.disconnect(); io.disconnect(); };
  }, [ready]);
  return <section className="lab-view site-sec" id={id} ref={root}>{children}</section>;
}

/* intro: the hero's own canvas starts as a light grain field under a counter.
   At 100, air is blown through it: the hero's real gradient arrives as smoke from
   the bottom-right corner to the top-left, the panel settles into its rounded
   frame, the content rises, and the gust slowly dies down to the normal drift.
   One canvas from start to finish — nothing is swapped, so nothing can flicker. */
const INTRO_HEROES = ["A", "B", "C"]; // heroes whose gradient fills the panel
function SiteLoader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [phase, setPhase] = useState("count"); // count → spread → gone
  const led = INTRO_HEROES.includes(SITE_PICKS.hero);
  useEffect(() => {
    if (reduced()) { onDone(); setPhase("gone"); return; }
    let timer, raf, p = 0;
    const set = cfg => introBus.apis.forEach(a => a.set(cfg));
    const blow = () => {
      setPhase("spread");
      if (!led) { timer = setTimeout(() => { onDone(); setPhase("gone"); }, 900); return; }
      const SPREAD = 3400, REVEAL = 2350, END = 7200;
      const wind = [0.07, 0.07], off = [0, 0];
      const t0 = performance.now();
      let prev = t0, revealed = false;
      const step = t => {
        const e = t - t0, dt = Math.min(t - prev, 50) / 1000; prev = t;
        const k = Math.min(e / SPREAD, 1);
        const spread = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        // the gust rises fast, holds while the smoke crosses, then dies away slowly
        const up = Math.min(e / 500, 1);
        const gust = up * up * (3 - 2 * up) * (e < 1900 ? 1 : Math.exp(-(e - 1900) / 1500));
        off[0] += wind[0] * gust * 5 * dt; off[1] += wind[1] * gust * 5 * dt;
        set({ spread, gust, offset: [off[0], off[1]] });
        if (!revealed && e >= REVEAL) { revealed = true; onDone(); setPhase("gone"); }
        if (e < END) raf = requestAnimationFrame(step);
        else set({ spread: -1, gust: 0 });
      };
      raf = requestAnimationFrame(step);
    };
    const tick = () => {
      p = Math.min(p + 2 + Math.random() * 7, 100);
      setPct(Math.floor(p));
      timer = setTimeout(p < 100 ? tick : blow, p < 100 ? 40 + Math.random() * 50 : 380);
    };
    timer = setTimeout(tick, 300);
    return () => { clearTimeout(timer); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div className={`sload smoke ${phase}${led ? "" : " plain"}`} aria-hidden="true">
      {!led && <Grain look="light" />}
      <span className="loader-mark disp">V·M</span>
      <span className="loader-count disp">{String(pct).padStart(2, "0")}</span>
      <span className="loader-foot mono">PORTFOLIO — 2026 EDITION</span>
      <i className="loader-bar" style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
}

/* nav: a full-width row at the top that tightens into a floating pill,
   steps aside when you scroll down and returns when you scroll up */
function SiteNav({ ready }) {
  const ref = useRef(null), bar = useRef(null);
  const [active, setActive] = useState("");
  useEffect(() => {
    const ids = SITE.map(s => s[0]);
    let raf, lastY = window.scrollY, cur = "", frame = 0;
    const loop = () => {
      const y = window.scrollY, el = ref.current, vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      bar.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      el.classList.toggle("pill", y > 80);
      // over a gradient panel the nav drops its plate and turns white
      if (frame++ % 5 === 0) {
        const r = el.getBoundingClientRect();
        const under = document.elementsFromPoint(window.innerWidth / 2, r.top + r.height / 2).find(n => n.closest("main, .sstrip"));
        el.classList.toggle("over", !!(under && under.closest(".on-dark")));
      }
      if (Math.abs(y - lastY) > 4) { el.classList.toggle("hide", y > lastY && y > 700); lastY = y; }
      let a = "";
      for (const id of ids) { const s = document.getElementById(id); if (s && s.getBoundingClientRect().top < vh * 0.45) a = id; }
      if (a !== cur) { cur = a; setActive(a); }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <>
      <i className="sprog" ref={bar} aria-hidden="true" />
      <header className={`snav mono${ready ? " in" : ""}`} ref={ref}>
        <a className="snav-name" href="#top">VISHNU&nbsp;VARDHAN<span className="dim">&nbsp;— AI ENGINEER</span></a>
        <nav className="snav-links">
          {SITE_NAV.map(([id, t]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{t}</a>)}
        </nav>
        <a className="snav-talk" href="#contact"><span>LET'S&nbsp;TALK</span><i>↗</i></a>
      </header>
    </>
  );
}

/* the lab's black bar, reused: an index strip under the hero and a closing strip */
const STRIP = [["skills", "CAPABILITIES"], ["work", "WORK"], ["numbers", "NUMBERS"], ["quote", "PRINCIPLE"], ["method", "METHOD"], ["about", "ABOUT"], ["contact", "CONTACT"]];
function SiteStrip() {
  const time = useISTClock();
  return (
    <nav className="sstrip mono" aria-label="Page index">
      <span className="sstrip-id"><b>00</b>INDEX</span>
      <div className="sstrip-tabs">
        {STRIP.map(([id, t], i) => <a key={id} href={`#${id}`}><b>{i + 1}</b><span>{t}</span></a>)}
      </div>
      <span className="sstrip-r"><i />OPEN TO WORK&nbsp;&nbsp;·&nbsp;&nbsp;HYDERABAD — IST {time}</span>
    </nav>
  );
}
const SiteEnd = () => (
  <div className="sstrip sstrip-end mono">
    <span className="sstrip-id"><b>©</b>2026 VISHNU VARDHAN MANDAGADLA</span>
    <span className="sstrip-mid">DESIGNED &amp; ENGINEERED BY HAND — NO TEMPLATE</span>
    <div className="sstrip-tabs"><a href="#top"><b>↑</b><span>BACK TO TOP</span></a></div>
  </div>
);

function Site() {
  const [ready, setReady] = useState(false);
  const [hasProj, setHasProj] = useState(false);
  useLenis();
  useEffect(() => { warmProjectGrains(); }, []);
  useEffect(() => {
    document.documentElement.style.overflow = ready ? "" : "hidden";
    if (window.__lenis) ready ? window.__lenis.start() : window.__lenis.stop();
  }, [ready]);
  return (
    <div className={`site${ready ? "" : " pre"}${hasProj ? " has-proj" : ""}`}>
      <Cursor />
      <SiteLoader onDone={() => setReady(true)} />
      <SiteNav ready={ready} />
      <main>
        {SITE.map(([id, C], i) => (
          <React.Fragment key={id}>
            <SiteSection id={id} ready={ready}><C /></SiteSection>
            {i === 0 && <SiteStrip />}
          </React.Fragment>
        ))}
      </main>
      <SiteEnd />
      {ready && <ProjectHost onChange={setHasProj} />}
      {!SITE_LIVE && <nav className="site-chip mono" aria-label="Preview switcher">
        <span>{SITE_V ? `PREVIEW ${SITE_V} — ${SITE_PRESETS[SITE_V].name}` : SITE_MINE ? "YOUR PICKS" : "FIRST PREVIEW"}</span>
        {Object.keys(SITE_PRESETS).map(v => <a key={v} className={v === SITE_V ? "on" : ""} href={`./site.html?v=${v}`} title={SITE_PRESETS[v].name}>{v}</a>)}
        <a className={SITE_MINE ? "on" : ""} href="./site.html?mine">YOURS</a>
        <a href="./index.html" title={LAB.map(b => `${b.title.split(" ")[0]} ${SITE_PICKS[b.id]} - ${siteOpt(b.id).name}`).join(" · ")}>← LAB</a>
      </nav>}
    </div>
  );
}

const isSite = document.documentElement.dataset.page === "site";
// The intro belongs to the hero: always start a (re)load at the top, instead of letting
// the browser restore the old scroll position and play the intro over another section.
if (isSite) { try { history.scrollRestoration = "manual"; } catch {} window.scrollTo(0, 0); }
introBus.active = isSite && !reduced();
createRoot(document.getElementById("root")).render(isSite ? <Site /> : <App />);
