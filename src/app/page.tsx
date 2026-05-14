import Link from "next/link";
import RevealText from "@/components/RevealText";
import TypewriterCode from "@/components/TypewriterCode";
import DottedDivider from "@/components/DottedDivider";
import WorkSection from "@/components/WorkSection";
import AboutSection from "@/components/AboutSection";
import ContactCTA from "@/components/ContactCTA";
import DotField from "@/components/fc/DotField";
import GridFrame from "@/components/fc/GridFrame";
import FcDecoration from "@/components/fc/FcDecoration";
import ScrapingTag from "@/components/fc/ScrapingTag";
import BlobDots from "@/components/fc/BlobDots";
import Snowfall from "@/components/fc/Snowfall";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteNav />

      <main className="relative flex-1">
        <Hero />

        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <DottedDivider className="mt-2 mb-4" label="[ 02 / 04 ] · in production" />
          <ProofBar />

          <DottedDivider className="mt-16 mb-6" label="[ 03 / 04 ] · what i build" />
          <FeatureRow />

          <DottedDivider className="mt-20 mb-6" label="[ 04 / 04 ] · selected work" />
          <WorkSection />

          <DottedDivider className="mt-12 mb-6" label="[ ABOUT ]" />
          <AboutSection />

          <ContactCTA />
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */

function SiteNav() {
  return (
    <header className="relative z-20 border-b border-line bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-foreground font-mono text-[11px] font-bold text-background">
            VV
          </span>
          <span className="font-mono text-[13px] tracking-tight">vishnu.dev</span>
        </Link>

        <div className="hidden items-center gap-8 font-mono text-[12px] text-muted sm:flex">
          <a href="#work" className="transition hover:text-foreground">[ work ]</a>
          <a href="#stack" className="transition hover:text-foreground">[ stack ]</a>
          <a href="#about" className="transition hover:text-foreground">[ about ]</a>
          <a href="#contact" className="transition hover:text-foreground">[ contact ]</a>
        </div>

        <a
          href="mailto:vishnuvardhanmandagadla@gmail.com"
          className="group relative inline-flex items-center gap-2 rounded-md bg-foreground px-3.5 py-2 font-mono text-[12px] font-medium text-background transition hover:bg-accent"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent group-hover:bg-background" />
          hire me
          <span aria-hidden>→</span>
        </a>
      </nav>
    </header>
  );
}

/* ─────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Layer 0 — breathing dot field across the entire hero */}
      <div className="absolute inset-0 z-0">
        <DotField spacing={22} dotRadius={1.1} baseAlpha={0.07} amplitude={0.05} />
      </div>

      {/* Layer 0.5 — geometric grid chassis (with sparkle stars at outer intersections) */}
      <GridFrame
        slots={[1100, 800, 600, 420, 240]}
        rowHeight={120}
        rows={5}
        className="z-[1]"
      />

      {/* Layer 1 — fc-decoration ASCII char fields tucked into the hero corners */}
      <FcDecoration
        className="absolute left-2 top-32 z-[2] sm:left-8 hidden md:block"
        width={200}
        height={140}
        rows={11}
        cols={20}
        focus="bottom-centre"
      />
      <FcDecoration
        className="absolute right-2 top-32 z-[2] sm:right-8 hidden md:block"
        width={200}
        height={140}
        rows={11}
        cols={20}
        focus="bottom-centre"
      />

      {/* Layer 2 — content */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 gap-10 px-6 py-16 sm:px-10 sm:py-24 lg:grid-cols-12 lg:gap-12">
        {/* Left: copy */}
        <div className="lg:col-span-7">
          <div className="fade-up fade-up-1 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span className="counter-tick">[ 01 / 04 ]</span>
            <span className="h-px w-8 bg-line" />
            <span>AI Automation Engineer · Hyderabad, IN</span>
          </div>

          {/* Floating scraping tags above the headline */}
          <div className="fade-up fade-up-2 mt-5 flex flex-wrap items-center gap-2">
            <ScrapingTag highlight>[ scraping ]</ScrapingTag>
            <ScrapingTag>[ .py ]</ScrapingTag>
            <ScrapingTag>[ qwen-2.5 ]</ScrapingTag>
            <ScrapingTag>[ 200 ok ]</ScrapingTag>
          </div>

          <h1 className="mt-5 text-[44px] font-semibold leading-[1.05] tracking-tight sm:text-[58px] lg:text-[68px]">
            <RevealText as="span" delay={120}>{"Ship "}</RevealText>
            <span className="relative inline-block">
              <RevealText as="span" className="relative z-10" delay={520}>
                AI systems
              </RevealText>
              <span className="accent-shift absolute inset-x-0 bottom-1 z-0 h-3" />
            </span>{" "}
            <RevealText as="span" delay={1100}>
              {"that replace real workflows."}
            </RevealText>
          </h1>

          <p className="fade-up fade-up-3 mt-6 max-w-xl text-[17px] leading-[1.55] text-muted">
            I build production-grade RAG pipelines, fine-tune open-source LLMs on
            private data, and orchestrate end-to-end automations across WhatsApp,
            voice, and the web — with{" "}
            <span className="text-foreground">n8n, LangChain, FastAPI,</span> and{" "}
            <span className="text-foreground">self-hosted models via Ollama</span>.
          </p>

          <div className="fade-up fade-up-4 mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-[13px] font-medium text-white shadow-sm transition hover:bg-foreground"
            >
              View work
              <span className="transition group-hover:translate-x-0.5" aria-hidden>→</span>
            </a>
            <a
              href="/Vishnu_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md border border-foreground/20 bg-surface px-5 py-3 font-mono text-[13px] font-medium text-foreground transition hover:border-foreground"
            >
              <svg
                width="14" height="14" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download resume
            </a>
          </div>

          <div className="fade-up fade-up-5 mt-10 flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className="pulse-glow inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            available for AI engineering contracts · responding within 24h
          </div>
        </div>

        {/* Right: code-snippet card */}
        <div className="fade-up fade-up-3 lg:col-span-5">
          <CodeCard />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */

function CodeCard() {
  return (
    <div className="relative">
      {/* Floating scraping tags around the card */}
      <div className="absolute -top-3 left-4 z-10">
        <ScrapingTag>
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          rag_pipeline.py
        </ScrapingTag>
      </div>
      <div className="absolute -top-3 right-4 z-10">
        <ScrapingTag highlight>[ 200 ok ] · 184ms</ScrapingTag>
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-[#0d0d0d] shadow-[0_24px_64px_-32px_rgba(0,0,0,0.45)]">
        {/* terminal header */}
        <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="font-mono text-[10.5px] text-white/40">
            ~/eventtitans/support-bot
          </span>
          <span className="font-mono text-[10.5px] text-white/40">[.PY]</span>
        </div>

        {/* code body — typewriter */}
        <TypewriterCode
          className="overflow-x-auto px-5 py-5 font-mono text-[12.5px] leading-[1.7] text-white/85 whitespace-pre"
          speedMs={11}
          startDelayMs={400}
          tokens={[
            { text: "from langchain.chains import RetrievalQA\n" },
            { text: "from langchain_community.llms import Ollama\n" },
            { text: "from langchain_community.vectorstores import Chroma\n\n" },
            { text: "# self-hosted Qwen 2.5 (QLoRA fine-tuned on company FAQs)\n", className: "text-[#7a7a7a]" },
            { text: "llm = Ollama(model=" },
            { text: '"qwen-eventtitans:latest"', className: "text-[#ff8c5a]" },
            { text: ")\n" },
            { text: "db  = Chroma(persist_directory=" },
            { text: '".vectors"', className: "text-[#ff8c5a]" },
            { text: ")\n\n" },
            { text: "qa = RetrievalQA.from_chain_type(\n    llm=llm,\n" },
            { text: "    retriever=db.as_retriever(search_kwargs={" },
            { text: '"k"', className: "text-[#ff8c5a]" },
            { text: ": " },
            { text: "6", className: "text-[#ffb56b]" },
            { text: "}),\n)\n\n" },
            { text: "answer = qa.run(" },
            { text: '"How do refunds work after check-in?"', className: "text-[#ff8c5a]" },
            { text: ")\n" },
            { text: "# → grounded in scraped policy docs · ~60% fewer hallucinations", className: "text-[#7a7a7a]" },
          ]}
        />

        {/* terminal strip */}
        <div className="flex items-center gap-2 border-t border-white/5 bg-black/40 px-5 py-2.5 font-mono text-[11px] text-white/60">
          <span className="text-[#7af2a3]">▸</span>
          <span>uvicorn main:app --host 0.0.0.0 --port 8000</span>
          <span className="caret text-white">▌</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */

function ProofBar() {
  const items = [
    "80% operational workload reduced",
    "25+ production n8n pipelines",
    "~$500/mo saved on LLM API costs",
    "60% fewer hallucinations after QLoRA tune",
    "20+ hrs/week of manual calls eliminated",
    "100% data privacy (self-hosted Ollama)",
  ];
  const reel = [...items, ...items];

  return (
    <section
      aria-label="Production impact"
      className="relative overflow-hidden rounded-xl border border-line bg-surface py-4"
    >
      <div className="relative flex overflow-hidden">
        <div className="animate-marquee flex shrink-0 gap-10 px-5 font-mono text-[13px] text-foreground/80">
          {reel.map((item, i) => (
            <span key={i} className="flex shrink-0 items-center gap-3">
              <span className="text-accent">▸</span>
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-surface to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-surface to-transparent" />
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */

function FeatureRow() {
  const features = [
    {
      tag: "[ RAG ]",
      title: "Domain-grounded LLMs",
      body: "QLoRA fine-tunes on Qwen 2.5 + LangChain retrieval over private corpora. Self-hosted via Ollama for zero per-query cost and full data privacy.",
    },
    {
      tag: "[ AGENTS ]",
      title: "n8n workflow systems",
      body: "Self-hosted n8n pipelines orchestrating Claude, OpenAI, WhatsApp, Twilio, voice agents (Retell), and Google Sheets — replacing manual ops at 80%+ scale.",
    },
    {
      tag: "[ APIs ]",
      title: "FastAPI + webhooks",
      body: "Single FastAPI backend serving multi-channel chat (WhatsApp, web, mobile) for two products. Stateless, observable, ready for retries and idempotency.",
    },
  ];

  return (
    <section
      id="stack"
      aria-label="What I build"
      className="relative grid grid-cols-1 gap-4 pb-20 sm:grid-cols-3"
    >
      {/* Faint blob dots floating behind the cards */}
      <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center opacity-70">
        <BlobDots width={1100} height={420} count={3800} />
      </div>

      {features.map((f, i) => (
        <article
          key={f.title}
          className="group relative overflow-hidden rounded-xl border border-line bg-surface/95 p-6 backdrop-blur-sm transition hover:border-foreground/30"
        >
          {/* fc-decoration in the orange "heat" tone — appears on hover */}
          <div className="pointer-events-none absolute -bottom-2 -right-2 opacity-0 transition group-hover:opacity-100">
            <FcDecoration
              tone="heat"
              width={160}
              height={90}
              rows={8}
              cols={18}
              focus="bottom-centre"
            />
          </div>
          {/* accent corner glow on hover */}
          <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/0 blur-xl transition group-hover:bg-accent/20" />

          <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{f.tag}</span>
            <span>0{i + 1}</span>
          </div>
          <h3 className="relative mt-3 text-[19px] font-semibold tracking-tight">
            {f.title}
          </h3>
          <p className="relative mt-2 text-[14px] leading-[1.55] text-muted">
            {f.body}
          </p>
          <div className="relative mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/70 transition group-hover:text-accent">
            read more
            <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
          </div>
        </article>
      ))}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────── */

function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-center gap-3">
          <span>© 2026 vishnu vardhan</span>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span>hyderabad, in</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/vishnuvardhanmandagadla"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            github
          </a>
          <a
            href="https://www.linkedin.com/in/vishnu-vardhan-412962285"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            linkedin
          </a>
          <a
            href="mailto:vishnuvardhanmandagadla@gmail.com"
            className="transition hover:text-foreground"
          >
            email
          </a>
        </div>
      </div>
    </footer>
  );
}
