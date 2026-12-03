export function PreviewSwitcher({ current, onChange, onOpenHub }) {
  return (
    <div className="preview-hud" role="toolbar" aria-label="About Section Preview Switcher">
      <span className="preview-hud-label">EDITORIAL DESIGN:</span>

      <button
        className={`preview-hud-btn ${current === "original" ? "active" : ""}`}
        onClick={() => onChange("original")}
      >
        ORIGINAL
      </button>

      <button
        className={`preview-hud-btn ${current === "opt1" ? "active" : ""}`}
        onClick={() => onChange("opt1")}
      >
        OPT 1 · PRODUCTION
      </button>

      <button
        className={`preview-hud-btn ${current === "opt2" ? "active" : ""}`}
        onClick={() => onChange("opt2")}
      >
        OPT 2 · AUTONOMY
      </button>

      <button
        className={`preview-hud-btn ${current === "opt3" ? "active" : ""}`}
        onClick={() => onChange("opt3")}
      >
        OPT 3 · PUT TO WORK
      </button>

      <button
        className="preview-hud-btn"
        style={{ borderLeft: "1px solid rgba(255,255,255,0.2)", marginLeft: "4px" }}
        onClick={onOpenHub}
      >
        HUB ↗
      </button>
    </div>
  );
}
