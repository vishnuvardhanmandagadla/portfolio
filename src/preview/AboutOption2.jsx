import { isTouchDevice } from "../hooks.js";
import { EMAIL } from "../hooks.js";

const mailHref = () =>
  isTouchDevice()
    ? `mailto:${EMAIL}?subject=Hi%20Vishnu`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=Hi%20Vishnu`;

export function AboutOption2() {
  return (
    <section id="about" className="editorial-about">
      <header className="sec-head">
        <div className="sec-label mono reveal">
          <span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT&nbsp;&nbsp;·&nbsp;&nbsp;PRACTICE &amp; ARCHITECTURE
        </div>
      </header>

      {/* Clean Swiss Typographic Spread: Heading Left + 3-Part Typographic Breakdown Right */}
      <div className="about-editorial-grid">
        <div className="about-editorial-l">
          <h2 className="about-editorial-heading disp reveal-mask">
            <span>FROM&nbsp;OPEN&nbsp;WEIGHTS</span>
            <span>TO&nbsp;AUTONOMOUS</span>
            <span><em className="acc-i">SYSTEMS</em><span className="acc">.</span></span>
          </h2>
          <div className="about-editorial-cta reveal">
            <a className="btn-line mono" href="/assets/Vishnu_Resume.pdf" download>
              <span>RÉSUMÉ</span><span className="arr">↧</span>
            </a>
            <a className="btn-line mono" href={mailHref()} target="_blank" rel="noreferrer">
              <span>LET'S TALK</span><span className="arr">↗</span>
            </a>
          </div>
        </div>

        <div className="about-editorial-r reveal">
          <div className="about-points-list">
            <div className="about-point-row">
              <span className="about-point-no mono">01</span>
              <div className="about-point-text">
                <strong className="disp">DOMAIN FINE-TUNING &amp; PRIVACY</strong>
                <p>Fine-tuning lightweight open models (Qwen 2.5) via QLoRA, self-hosted on Ollama to protect client data and eliminate per-query API fees.</p>
              </div>
            </div>

            <div className="about-point-row">
              <span className="about-point-no mono">02</span>
              <div className="about-point-text">
                <strong className="disp">GROUNDED RAG &amp; LIVE DATA</strong>
                <p>Connecting models to live operational truth with sub-100ms vector retrieval and strict citation guardrails that eliminate hallucinations.</p>
              </div>
            </div>

            <div className="about-point-row">
              <span className="about-point-no mono">03</span>
              <div className="about-point-text">
                <strong className="disp">AUTONOMOUS ORCHESTRATION</strong>
                <p>25+ production pipelines, multi-channel FastAPI services, and Retell AI voice agents running 24/7 with zero human supervision.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Classic 4-Column Hairline Grid */}
      <div className="about-cols">
        <div className="a-col reveal">
          <h4 className="mono">/ DOMAINS</h4>
          <div className="a-li mono">LLM FINE-TUNING (QLORA)</div>
          <div className="a-li mono">RAG &amp; VECTOR SEARCH</div>
          <div className="a-li mono">AGENTIC AI &amp; MCP PROTOCOL</div>
          <div className="a-li mono">VOICE &amp; INTELLIGENT AUTOMATION</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ AT EVENTTITANS</h4>
          <div className="a-li mono">AI AUTOMATION ENGINEER</div>
          <div className="a-li mono">25+ PRODUCTION PIPELINES</div>
          <div className="a-li mono">DOMAIN-TUNED QWEN 2.5</div>
          <div className="a-li mono">AUTONOMOUS VOICE AGENTS</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ ACCREDITATIONS</h4>
          <div className="a-li mono">ANTHROPIC CLAUDE API (2026)</div>
          <div className="a-li mono">DATABRICKS GENAI FUNDAMENTALS</div>
          <div className="a-li mono">B.TECH IN COMPUTER SCIENCE</div>
          <div className="a-li mono">HYDERABAD, INDIA · IST</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ CHANNELS</h4>
          <a className="a-li mono" href="https://github.com/vishnuvardhanmandagadla" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a className="a-li mono" href="https://www.linkedin.com/in/vishnu-vardhan-412962285" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a className="a-li mono" href={mailHref()} target="_blank" rel="noreferrer">EMAIL ↗</a>
        </div>
      </div>

      <div className="about-stack mono reveal">
        <span className="acc">STACK —&nbsp;</span>
        PYTHON · QLORA · HUGGING FACE · OLLAMA · LANGCHAIN · LANGGRAPH · CREWAI · MCP ·
        CLAUDE API · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS ·
        TWILIO · META GRAPH API · N8N · MAKE.COM · FIREBASE · GCP
      </div>
    </section>
  );
}
