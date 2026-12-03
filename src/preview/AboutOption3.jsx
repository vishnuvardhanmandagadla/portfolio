import { isTouchDevice } from "../hooks.js";
import { EMAIL } from "../hooks.js";

const mailHref = () =>
  isTouchDevice()
    ? `mailto:${EMAIL}?subject=Hi%20Vishnu`
    : `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}&su=Hi%20Vishnu`;

export function AboutOption3() {
  return (
    <section id="about" className="editorial-about">
      <header className="sec-head">
        <div className="sec-label mono reveal">
          <span className="acc">( 05 )</span>&nbsp;&nbsp;ABOUT
        </div>
      </header>

      {/* Clean Swiss Typographic Spread: Heading Left + Wide-Leaded Manifesto Right */}
      <div className="about-editorial-grid">
        <div className="about-editorial-l">
          <h2 className="about-editorial-heading disp reveal-mask">
            <span>I&nbsp;BUILD&nbsp;THE&nbsp;SYSTEMS</span>
            <span>THAT&nbsp;PUT&nbsp;LLMS</span>
            <span><em className="acc-i">TO&nbsp;WORK</em><span className="acc">.</span></span>
          </h2>
          <div className="about-editorial-cta reveal">
            <a className="btn-line mono" href="/assets/Vishnu_Resume.pdf" download>
              <span>RÉSUMÉ</span><span className="arr">↧</span>
            </a>
            <a className="btn-line mono" href={mailHref()} target="_blank" rel="noreferrer">
              <span>GET IN TOUCH</span><span className="arr">↗</span>
            </a>
          </div>
        </div>

        <div className="about-editorial-r reveal">
          <p className="about-body-p disp">
            Raw models predict tokens. Production systems deliver reliability. I architect
            the infrastructure that bridges open weights and enterprise reality:
            fine-tuning, grounded vector retrieval, and autonomous agent loops.
          </p>
          <div className="about-meta-strip mono">
            <div className="about-meta-col">
              <span className="acc">TENURE</span>
              <span>AI AUTOMATION ENG @ EVENTTITANS</span>
            </div>
            <div className="about-meta-col">
              <span className="acc">PIPELINES</span>
              <span>25+ LIVE PRODUCTION WORKFLOWS</span>
            </div>
            <div className="about-meta-col">
              <span className="acc">BASE</span>
              <span>HYDERABAD, INDIA · IST</span>
            </div>
          </div>
        </div>
      </div>

      {/* Classic 4-Column Hairline Grid */}
      <div className="about-cols">
        <div className="a-col reveal">
          <h4 className="mono">/ SPECIALIZATION</h4>
          <div className="a-li mono">GENERATIVE AI &amp; LLM SYSTEMS</div>
          <div className="a-li mono">AGENTIC AI · MCP · TOOL USE</div>
          <div className="a-li mono">CONVERSATIONAL &amp; VOICE AI</div>
          <div className="a-li mono">APPLIED AI &amp; AUTOMATION</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ PRODUCTION ROLE</h4>
          <div className="a-li mono">AI AUTOMATION ENGINEER</div>
          <div className="a-li mono">EVENTTITANS (MAY 2025 — PRESENT)</div>
          <div className="a-li mono">25+ PRODUCTION PIPELINES</div>
          <div className="a-li mono">END-TO-END INFRASTRUCTURE</div>
        </div>

        <div className="a-col reveal">
          <h4 className="mono">/ ACCREDITATIONS</h4>
          <div className="a-li mono">ANTHROPIC CLAUDE API (2026)</div>
          <div className="a-li mono">DATABRICKS GENAI FUNDAMENTALS</div>
          <div className="a-li mono">B.TECH IN COMPUTER SCIENCE</div>
          <div className="a-li mono">HYDERABAD, INDIA · IST</div>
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
        CLAUDE API · FAISS · CHROMADB · FASTAPI · RETELL AI · ELEVENLABS ·
        TWILIO · META GRAPH API · N8N · MAKE.COM · FIREBASE · GCP
      </div>
    </section>
  );
}
