import { useState } from "react";
import { AboutOption1 } from "./AboutOption1.jsx";
import { AboutOption2 } from "./AboutOption2.jsx";
import { AboutOption3 } from "./AboutOption3.jsx";
import { About as OriginalAbout } from "../components/Sections.jsx";

export function AboutPreviewPage({ onBack }) {
  const [selected, setSelected] = useState("opt1");

  return (
    <main className="preview-hub-page">
      <div style={{ maxWidth: "var(--maxw)", margin: "0 auto", padding: "0 var(--pad)" }}>
        {/* Back Link */}
        <div style={{ marginBottom: "28px" }}>
          <button
            onClick={onBack}
            className="proj-back mono"
            style={{ cursor: "pointer", background: "transparent" }}
          >
            ← BACK TO PORTFOLIO
          </button>
        </div>

        {/* Hero Banner */}
        <div className="preview-hub-banner">
          <div className="mono" style={{ color: "var(--accent)", marginBottom: "12px", letterSpacing: "0.2em" }}>
            [ DESIGN LAB &amp; PREVIEW HUB ]
          </div>
          <h1 className="preview-hub-title">Clean Swiss Editorial Layouts</h1>
          <p className="preview-hub-sub">
            Pure typographic mastery: bold punchy headlines, balanced two-column spreads with zero empty space, and classic hairline hierarchy.
          </p>
        </div>

        {/* Selection Tabs */}
        <div className="preview-nav-tabs">
          <button
            className={`preview-nav-tab ${selected === "opt1" ? "active" : ""}`}
            onClick={() => setSelected("opt1")}
          >
            <span className="preview-nav-tab-no">OPTION 01 · RECOMMENDED</span>
            <span className="preview-nav-tab-name">Engineering AI in Production</span>
            <span className="preview-nav-tab-desc">
              Heading: “ENGINEERING AI THAT RUNS IN PRODUCTION” + Balanced two-paragraph narrative.
            </span>
          </button>

          <button
            className={`preview-nav-tab ${selected === "opt2" ? "active" : ""}`}
            onClick={() => setSelected("opt2")}
          >
            <span className="preview-nav-tab-no">OPTION 02</span>
            <span className="preview-nav-tab-name">From Open Weights to Autonomy</span>
            <span className="preview-nav-tab-desc">
              Heading: “FROM OPEN WEIGHTS TO AUTONOMOUS SYSTEMS” + 3-point structured breakdown.
            </span>
          </button>

          <button
            className={`preview-nav-tab ${selected === "opt3" ? "active" : ""}`}
            onClick={() => setSelected("opt3")}
          >
            <span className="preview-nav-tab-no">OPTION 03</span>
            <span className="preview-nav-tab-name">Putting LLMs to Work</span>
            <span className="preview-nav-tab-desc">
              Heading: “I BUILD THE SYSTEMS THAT PUT LLMS TO WORK” + Monospace metadata strip.
            </span>
          </button>

          <button
            className={`preview-nav-tab ${selected === "original" ? "active" : ""}`}
            onClick={() => setSelected("original")}
          >
            <span className="preview-nav-tab-no">BASELINE</span>
            <span className="preview-nav-tab-name">Original About</span>
            <span className="preview-nav-tab-desc">
              The unmodified original About section for direct before/after comparison.
            </span>
          </button>
        </div>

        {/* Live Preview Display Box */}
        <div className="preview-display-frame">
          <div className="preview-frame-header">
            <span className="preview-frame-tag">
              ACTIVE TYPOGRAPHY: {selected === "opt1" ? "OPTION 1 (ENGINEERING AI IN PRODUCTION)" : selected === "opt2" ? "OPTION 2 (FROM OPEN WEIGHTS TO AUTONOMOUS SYSTEMS)" : selected === "opt3" ? "OPTION 3 (PUTTING LLMS TO WORK)" : "ORIGINAL"}
            </span>
            <span className="mono" style={{ color: "var(--accent)", fontSize: "10px", letterSpacing: "0.14em" }}>
              ● EDITORIAL SPREAD
            </span>
          </div>

          <div style={{ marginTop: "10px" }}>
            {selected === "opt1" && <AboutOption1 />}
            {selected === "opt2" && <AboutOption2 />}
            {selected === "opt3" && <AboutOption3 />}
            {selected === "original" && <OriginalAbout />}
          </div>
        </div>
      </div>
    </main>
  );
}
