import { useCallback, useState } from "react";
import { useReveals, usePageTransition, useLenis, scrollNow } from "./hooks.js";
import { Boot, Grain, Cursor, MetaCorner, TopBar, Curtain } from "./components/Chrome.jsx";
import { Hero, Marquee, Work, Quote, Numbers, Method, About, Contact, Footer } from "./components/Sections.jsx";
import { ProjectPage } from "./components/Project.jsx";
import { projects } from "./data/projects.js";

export default function App() {
  const [booted, setBooted] = useState(false);
  const onBootDone = useCallback(() => setBooted(true), []);
  const { route, phase, target, navigate, onCovered, onRevealed } = usePageTransition();

  useLenis();
  useReveals(booted, route);

  const projNo = route.startsWith("/work/") ? route.split("/")[2] : null;

  // curtain titling for the destination being navigated to
  const destProj = target && projects.find(p => `/work/${p.no}` === target);
  const curKicker = destProj ? `N°${destProj.no} — CASE STUDY` : "VISHNU VARDHAN";
  const curTitle = destProj ? destProj.title : "Selected Work";

  // section links from a project page: curtain home, land on the section
  const goSection = useCallback(
    id => navigate("/", () => {
      const el = document.getElementById(id);
      if (el) scrollNow(el.offsetTop);
    }),
    [navigate]
  );

  return (
    <>
      <Boot onDone={onBootDone} />
      <Grain />
      <Cursor />
      <TopBar onNav={projNo ? goSection : null} />
      <MetaCorner />

      {projNo ? (
        <ProjectPage no={projNo} onOpen={navigate} />
      ) : (
        <main id="top">
          <Hero />
          <Marquee />
          <Work onOpen={navigate} />
          <Quote />
          <Numbers />
          <Method />
          <About />
          <Contact />
        </main>
      )}

      <Footer onNav={projNo ? goSection : null} />
      <Curtain
        phase={phase}
        kicker={curKicker}
        title={curTitle}
        onCovered={onCovered}
        onRevealed={onRevealed}
      />
    </>
  );
}
