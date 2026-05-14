import Link from "next/link";
import { projects } from "@/data/projects";
import DottedDivider from "@/components/DottedDivider";

export const metadata = {
  title: "Selected work — Vishnu Vardhan",
  description:
    "Production AI systems shipped at EventTitans — RAG pipelines, fine-tuned LLMs, n8n automations, and a voice agent.",
};

export default function WorkPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      {/* Page header */}
      <div className="hero-eyebrow text-muted flex flex-wrap items-center gap-3">
        <span className="counter-tick">[ /work ]</span>
        <span className="h-px w-8 bg-line" />
        <span>4 case studies · 2025 — present</span>
      </div>

      <h1 className="hero-name mt-5 text-foreground">SELECTED<br/>WORK</h1>

      <p className="mt-6 max-w-2xl text-[18px] leading-[1.55] text-foreground/80">
        Production AI systems I&apos;ve owned end-to-end at EventTitans — from
        architecture through deploy. Each one replaced manual work that was
        burning real hours every week.
      </p>

      <DottedDivider className="mt-10 mb-8" label="[ projects ]" />

      <ul className="flex flex-col gap-3">
        {projects.map((p) => (
          <li
            key={p.slug}
            className="group relative overflow-hidden rounded-xl border border-line bg-surface transition hover:border-foreground/30"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-accent/0 transition group-hover:bg-accent/80" />

            <Link href={`/work/${p.slug}`} className="block">
              <div className="grid grid-cols-12 gap-6 p-6 sm:p-8">
                <div className="col-span-12 flex items-start gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:gap-3">
                  <div className="font-display text-[56px] leading-none tracking-tight text-muted/70 transition group-hover:text-accent">
                    {p.index}
                  </div>
                  <div className="flex flex-col gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                    <span>{p.tag}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="pulse-glow h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{p.status}</span>
                    </span>
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-6">
                  <h2 className="text-[22px] font-semibold leading-tight tracking-tight sm:text-[26px] transition group-hover:text-accent">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-[15px] leading-[1.55] text-foreground/85">
                    {p.oneLiner}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span
                        key={s}
                        className="rounded-md border border-line bg-background px-2 py-0.5 font-mono text-[10.5px] text-foreground/80"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-span-12 lg:col-span-3">
                  <div className="flex flex-col gap-3 rounded-lg border border-line bg-background/60 p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                      ▸ outcomes
                    </div>
                    {p.outcomes.map((o) => (
                      <div key={o.label} className="flex items-baseline gap-2">
                        <span className="font-display text-[20px] tracking-tight text-foreground">
                          {o.metric}
                        </span>
                        <span className="text-[12px] leading-tight text-muted">
                          {o.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/70 transition group-hover:text-accent">
                    full case study
                    <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
