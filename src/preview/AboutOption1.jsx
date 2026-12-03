import { isTouchDevice } from "../hooks.js";
import { EMAIL } from "../hooks.js";

const mailHref = () =>
  isTouchDevice()
    ? `mailto:${EMAIL}?subject=Hi%20Vishnu`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=Hi%20Vishnu`;

export function AboutOption1() {
  return (
    <section id="about" className="editorial-about">
      <header className="sec-head">
        <div className="sec-label mono reveal">
          <span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT
        </div>
      </header>

      {/* Clean Swiss Typographic Spread: Big Punchy Heading Left + Authoritative Copy Right */}
      <div className="about-editorial-grid">
        <div className="about-editorial-l">
          <h2 className="about-editorial-heading disp reveal-mask">
            <span>ENGINEERING&nbsp;AI</span>
            <span>THAT&nbsp;RUNS&nbsp;IN</span>
            <span><em className="acc-i">PRODUCTION</em><span className="acc">.</span></span>
          </h2>
          <div className="about-editorial-cta reveal">
            <a className="btn-line mono" href="/assets/Vishnu_Resume.pdf" download>
              <span>RÉSUMÉ</span><span className="arr">↧</span>
            </a>
            <a className="btn-line mono" href={mailHref()} target="_blank" rel="noreferrer">
              <span>INQUIRY</span><span className="arr">↗</span>
            </a>
          </div>
        </div>

        <div className="about-editorial-r reveal">
          <p className="about-body-p disp">
            I turn open models into reliable systems people use every day. I fine-tune
            weights on real domain data, ground them in retrieval so they tell the
            truth, and give them voices and tools — held to strict production standards:
            evals, retries, and observability.
          </p>
          <p className="about-body-sub">
            At <strong>EventTitans</strong>, I own the AI infrastructure end-to-end:
            25+ self-hosted automation pipelines, a domain-adapted Qwen 2.5 model tuned
            via QLoRA, and an autonomous outbound voice agent handling high-volume
            qualification calls without human touches.
          </p>
        </div>
      </div>

      {/* Classic 4-Column Hairline Grid */}
      <div className="about-cols">
        <div className="a-col reveal">
          <h4 className="mono">/ FOCUS</h4>
          <div className="a-li mono">GENERATIVE AI &amp; LLM SYSTEMS</div>
          <div className="a-li mono">AGENTIC AI · MCP · TOOL USE</div>
          <div className="a-li mono">CONVERSATIONAL &amp; VOICE AI</div>
          <div className="a-li mono">APPLIED AI &amp; AUTOMATION</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ AT EVENTTITANS</h4>
          <div className="a-li mono">AI AUTOMATION ENGINEER</div>
          <div className="a-li mono">25+ PRODUCTION PIPELINES</div>
          <div className="a-li mono">QWEN 2.5 DOMAIN FINE-TUNE</div>
          <div className="a-li mono">AUTONOMOUS VOICE AGENTS</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ ACCREDITATIONS</h4>
          <div className="a-li mono">ANTHROPIC CLAUDE API (2026)</div>
          <div className="a-li mono">DATABRICKS GENAI FUNDAMENTALS</div>
          <div className="a-li mono">B.TECH COMPUTER SCIENCE</div>
          <div className="a-li mono">HYDERABAD, INDIA · IST</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ ELSEWHERE</h4>
          <a className="a-li mono" href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a className="a-li mono" href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a className="a-li mono" href={mailHref()} target="_blank" rel="noreferrer">EMAIL ↗</a>
        </div>
      </div>

      {/* Categorized Stack Line */}
      <div className="about-stack mono reveal">
        <span className="acc">STACK —&nbsp;</span>
        PYTHON · QLORA · HUGGING FACE · OLLAMA · LANGCHAIN · LANGGRAPH · CREWAI · MCP ·
        CLAUDE API · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS ·
        TWILIO · META GRAPH API · N8N · MAKE.COM · FIREBASE · GCP
      </div>
    </section>
  );
}
