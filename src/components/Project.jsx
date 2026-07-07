import { useEffect } from "react";
import { scrollNow } from "../hooks.js";
import { projects } from "../data/projects.js";

/* ── dedicated case-study page (#/work/:no) ─────────────── */
export function ProjectPage({ no, onOpen }) {
  const p = projects.find(x => x.no === no);
  const idx = projects.findIndex(x => x.no === no);
  const next = projects[(idx + 1) % projects.length];

  // unknown project id → home
  useEffect(() => {
    if (!p) window.location.hash = "";
  }, [p]);
  if (!p) return null;

  const back = e => {
    e.preventDefault();
    onOpen("/", () => {
      const el = document.getElementById("work");
      if (el) scrollNow(el.offsetTop);
    });
  };

  return (
    <main className="proj" id="top">
      <section className="proj-hero">
        <a className="proj-back mono reveal" href="#/" onClick={back}>← ALL WORK</a>
        <div className="case-meta mono reveal">
          <span className="acc">N°{p.no} / 04</span>
          <span>{p.tag}</span>
          <span className="case-status">● IN PRODUCTION</span>
        </div>
        <h1 className="proj-title disp reveal-mask"><span>{p.title}</span></h1>
        <p className="proj-one reveal">{p.oneLiner}</p>
        <div className={`case-art art-${p.no} proj-banner reveal`} aria-hidden="true">
          <i></i><i></i><i></i>
          <span className="case-art-tag mono">{p.tag}</span>
          <span className="wcard-no disp">{p.no}</span>
        </div>
      </section>

      <section className="proj-body">
        <div className="proj-grid">
          <div className="case-col reveal">
            <h4 className="mono">PROBLEM</h4>
            <p>{p.problem}</p>
            <h4 className="mono">BUILD</h4>
            <ul>{p.build.map((b, i) => <li key={i}>{b}</li>)}</ul>
            <div className="case-stack mono">{p.stack}</div>
            {p.link && (
              <a className="case-link mono" href={p.link} target="_blank" rel="noreferrer">
                VIEW SOURCE ↗
              </a>
            )}
          </div>
          <div className="case-col case-outcomes reveal">
            <h4 className="mono">OUTCOME</h4>
            {p.outcomes.map((o, i) => (
              <div className="oc" key={i}>
                <span className="oc-num disp">
                  {o.num}{o.sub && <span className="oc-sub">{o.sub}</span>}
                </span>
                <span className="oc-label mono">{o.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="proj-next">
        <div className="sec-label mono reveal">NEXT PROJECT</div>
        <a
          className="proj-next-link disp reveal"
          href={`#/work/${next.no}`}
          onClick={e => { e.preventDefault(); onOpen(`/work/${next.no}`); }}
        >
          {next.title} <span className="arr">→</span>
        </a>
      </section>
    </main>
  );
}
