import RevealText from "@/components/RevealText";
import RotatingWords from "@/components/RotatingWords";
import TypewriterCode from "@/components/TypewriterCode";
import DotField from "@/components/fc/DotField";
import GridFrame from "@/components/fc/GridFrame";
import FcDecoration from "@/components/fc/FcDecoration";
import ScrapingTag from "@/components/fc/ScrapingTag";

/**
 * Home-page hero — massive name treatment in v1's portfolio
 * spirit, layered over the Firecrawl chassis (DotField + GridFrame
 * + sparkles + ASCII corners). The right-hand RAG code card is its
 * AI-engineer signal.
 */
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Layer 0 — breathing dot field */}
      <div className="absolute inset-0 z-0">
        <DotField spacing={22} dotRadius={1.1} baseAlpha={0.07} amplitude={0.05} />
      </div>

      {/* Layer 0.5 — geometric grid chassis with sparkles */}
      <GridFrame
        slots={[1100, 800, 600, 420, 240]}
        rowHeight={120}
        rows={5}
        className="z-[1]"
      />

      {/* Layer 1 — fc-decoration at bottom corners, bleeding outward
          (Firecrawl positions theirs at `bottom-0 -left-380`, mirrored on the right). */}
      <FcDecoration
        className="pointer-events-none absolute -bottom-2 -left-24 z-[2] hidden md:block lg:-left-44"
        width={300} height={170}
      />
      <div className="pointer-events-none absolute -bottom-2 -right-24 z-[2] hidden md:block lg:-right-44 -scale-x-100">
        <FcDecoration width={300} height={170} />
      </div>

      {/* Layer 2 — content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <div className="fade-up fade-up-1 flex flex-wrap items-center gap-3 hero-eyebrow text-muted">
          <span className="counter-tick">[ 01 / 04 ]</span>
          <span className="h-px w-8 bg-line" />
          <span>this is</span>
          <span className="font-script text-foreground/80 normal-case tracking-normal text-[1.2em]">
            an AI engineer
          </span>
        </div>

        <h1 className="hero-name mt-5 fade-up fade-up-2">
          <RevealText as="span" delay={150} staggerMs={26} className="block text-foreground">
            VISHNU
          </RevealText>
          <span className="relative inline-block">
            <RevealText as="span" delay={620} staggerMs={26} className="relative z-10 block text-foreground">
              VARDHAN
            </RevealText>
            <span className="accent-shift absolute inset-x-0 bottom-[12%] z-0 h-[18%]" />
          </span>
        </h1>

        <div className="fade-up fade-up-3 mt-4 hero-rotation flex items-baseline gap-3 text-foreground/85">
          <span className="text-accent">▸</span>
          <RotatingWords
            words={["AI Engineer", "Automator", "Builder", "RAG Tinkerer"]}
            intervalMs={2400}
          />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div className="fade-up fade-up-3 flex flex-wrap items-center gap-2">
              <ScrapingTag highlight>[ scraping ]</ScrapingTag>
              <ScrapingTag>[ .py ]</ScrapingTag>
              <ScrapingTag>[ qwen-2.5 ]</ScrapingTag>
              <ScrapingTag>[ 200 ok ]</ScrapingTag>
            </div>

            <p className="fade-up fade-up-4 mt-6 max-w-xl text-[18px] leading-[1.55] text-foreground/80">
              I ship <span className="font-display tracking-tight">production AI systems</span> —
              RAG pipelines, fine-tuned LLMs, and n8n automations that replace real
              workflows. With{" "}
              <span className="text-foreground">LangChain, FastAPI,</span> and{" "}
              <span className="text-foreground">self-hosted Ollama</span>.
            </p>

            <div className="fade-up fade-up-5 mt-9 flex flex-wrap items-center gap-3">
              <a
                href="/work"
                className="group inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-[13px] font-semibold text-white shadow-sm transition hover:bg-foreground"
              >
                View work
                <span className="transition group-hover:translate-x-0.5" aria-hidden>→</span>
              </a>
              <a
                href="/Vishnu_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-md border border-foreground/20 bg-surface px-5 py-3 font-mono text-[13px] font-semibold text-foreground transition hover:border-foreground"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download resume
              </a>
            </div>

            <div className="fade-up fade-up-5 mt-8 flex items-center gap-2 font-mono text-[11px] text-muted">
              <span className="pulse-glow inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              available for AI engineering contracts · responding within 24h
            </div>
          </div>

          <div className="fade-up fade-up-4 lg:col-span-5">
            <CodeCard />
          </div>
        </div>
      </div>
    </section>
  );
}

function CodeCard() {
  return (
    <div className="relative">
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

        <div className="flex items-center gap-2 border-t border-white/5 bg-black/40 px-5 py-2.5 font-mono text-[11px] text-white/60">
          <span className="text-[#7af2a3]">▸</span>
          <span>uvicorn main:app --host 0.0.0.0 --port 8000</span>
          <span className="caret text-white">▌</span>
        </div>
      </div>
    </div>
  );
}
