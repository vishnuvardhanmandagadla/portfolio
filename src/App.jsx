import { useCallback, useState } from "react";
import { useReveals, usePageTransition, useLenis, useScrollMemory, scrollNow } from "./hooks.js";
import { Boot, Grain, Cursor, MetaCorner, TopBar, Curtain } from "./components/Chrome.jsx";
import { Hero, Marquee, Work, Quote, Numbers, Method, About, Contact, Footer } from "./components/Sections.jsx";
import { ProjectPage } from "./components/Project.jsx";
import { projects } from "./data/projects.js";

import "./preview/preview.css";
import { AboutOption1 } from "./preview/AboutOption1.jsx";
import { AboutOption2 } from "./preview/AboutOption2.jsx";
import { AboutOption3 } from "./preview/AboutOption3.jsx";
import { AboutPreviewPage } from "./preview/AboutPreviewPage.jsx";
import { PreviewSwitcher } from "./preview/PreviewSwitcher.jsx";

/* restores the pre-reload scroll position before first paint;
   must mount BEFORE TopBar so the bar reads the restored offset */
function ScrollMemory() {
  useScrollMemory();
  return null;
}

export default function App() {
  const [booted, setBooted] = useState(false);
  const [aboutDesign, setAboutDesign] = useState("opt1");
  const onBootDone = useCallback(() => setBooted(true), []);
  const { route, phase, target, navigate, onCovered, onRevealed } = usePageTransition();

  useLenis();
  useReveals(booted, `${route}-${aboutDesign}`);

  const isPreview = route === "/preview";
  const projNo = route.startsWith("/work/") ? route.split("/")[2] : null;

  // curtain titling for the destination being navigated to
  const destProj = target && projects.find(p => `/work/${p.no}` === target);
  const curKicker = isPreview
    ? "DESIGN LAB"
    : destProj
    ? `N°${destProj.no} — CASE STUDY`
    : "VISHNU VARDHAN";
  const curTitle = isPreview
    ? "About Section Previews"
    : destProj
    ? destProj.title
    : "Selected Work";

  // section links from a project page: curtain home, land on the section
  const goSection = useCallback(
    id => navigate("/", () => {
      const el = document.getElementById(id);
      if (el) scrollNow(el.offsetTop);
    }),
    [navigate]
  );

  const handleAboutChange = (opt) => {
    setAboutDesign(opt);
    const el = document.getElementById("about");
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 50);
    }
  };

  const renderAboutSection = () => {
    switch (aboutDesign) {
      case "opt1":
        return <AboutOption1 />;
      case "opt2":
        return <AboutOption2 />;
      case "opt3":
        return <AboutOption3 />;
      case "original":
      default:
        return <About />;
    }
  };

  return (
    <>
      <ScrollMemory />
      <Boot onDone={onBootDone} />
      <Grain />
      <Cursor />
      <TopBar onNav={projNo || isPreview ? goSection : null} />
      <MetaCorner />

      {isPreview ? (
        <AboutPreviewPage onBack={() => navigate("/")} />
      ) : projNo ? (
        <ProjectPage no={projNo} onOpen={navigate} />
      ) : (
        <main id="top">
          <Hero />
          <Marquee />
          <Work onOpen={navigate} />
          <Quote />
          <Numbers />
          <Method />
          {renderAboutSection()}
          <Contact />
        </main>
      )}

      <Footer onNav={projNo || isPreview ? goSection : null} />

      {!isPreview && (
        <PreviewSwitcher
          current={aboutDesign}
          onChange={handleAboutChange}
          onOpenHub={() => navigate("/preview")}
        />
      )}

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

