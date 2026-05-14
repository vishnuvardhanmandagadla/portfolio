import BlobDots from "@/components/fc/BlobDots";
import FcDecoration from "@/components/fc/FcDecoration";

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

export default function FeatureRow() {
  return (
    <section
      id="stack"
      aria-label="What I build"
      className="relative grid grid-cols-1 gap-4 pb-20 sm:grid-cols-3"
    >
      <div className="pointer-events-none absolute inset-0 -z-0 flex items-center justify-center opacity-70">
        <BlobDots width={1100} height={420} count={3800} />
      </div>

      {features.map((f, i) => (
        <article
          key={f.title}
          className="group relative overflow-hidden rounded-xl border border-line bg-surface/95 p-6 backdrop-blur-sm transition hover:border-foreground/30"
        >
          <div className="pointer-events-none absolute -bottom-2 -right-2 opacity-0 transition group-hover:opacity-100">
            <FcDecoration tone="heat" width={160} height={90} rows={8} cols={18} focus="bottom-centre" />
          </div>
          <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent/0 blur-xl transition group-hover:bg-accent/20" />

          <div className="relative flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{f.tag}</span>
            <span>0{i + 1}</span>
          </div>
          <h3 className="relative mt-3 text-[19px] font-semibold tracking-tight">
            {f.title}
          </h3>
          <p className="relative mt-2 text-[14px] leading-[1.55] text-muted">{f.body}</p>
          <div className="relative mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/70 transition group-hover:text-accent">
            read more
            <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
          </div>
        </article>
      ))}
    </section>
  );
}
