export default function ProofBar() {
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
