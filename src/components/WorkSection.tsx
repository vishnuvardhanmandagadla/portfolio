import { projects, type Project } from "@/data/projects";

export default function WorkSection() {
  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative pb-16 pt-2"
    >
      <header className="mb-10 flex items-end justify-between gap-6">
        <h2 className="max-w-xl text-[28px] font-semibold leading-tight tracking-tight sm:text-[34px]">
          Production AI systems shipped at{" "}
          <span className="relative inline-block">
            <span className="relative z-10">EventTitans</span>
            <span className="accent-shift absolute inset-x-0 bottom-1 z-0 h-2.5" />
          </span>
        </h2>
        <div className="hidden font-mono text-[11px] uppercase tracking-[0.18em] text-muted sm:flex sm:items-center sm:gap-3">
          <span>4 case studies</span>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span>2025 — present</span>
        </div>
      </header>

      <ul className="flex flex-col gap-3">
        {projects.map((p) => (
          <ProjectRow key={p.slug} project={p} />
        ))}
      </ul>
    </section>
  );
}

function ProjectRow({ project: p }: { project: Project }) {
  return (
    <li className="group relative overflow-hidden rounded-xl border border-line bg-surface transition hover:border-foreground/30">
      {/* Left ember accent strip — appears on hover */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-px bg-accent/0 transition group-hover:bg-accent/80" />

      <div className="grid grid-cols-12 gap-6 p-6 sm:p-8">
        {/* Index + tag */}
        <div className="col-span-12 flex items-start gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:gap-3">
          <div className="font-mono text-[42px] font-semibold leading-none tracking-tight text-muted/70 transition group-hover:text-accent">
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

        {/* Body */}
        <div className="col-span-12 lg:col-span-6">
          <h3 className="text-[20px] font-semibold leading-tight tracking-tight sm:text-[22px]">
            {p.title}
          </h3>
          <p className="mt-2 text-[14.5px] leading-[1.6] text-foreground/80">
            {p.oneLiner}
          </p>
          <p className="mt-3 text-[13.5px] leading-[1.6] text-muted">
            {p.summary}
          </p>

          {/* Stack badges */}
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

        {/* Outcomes */}
        <div className="col-span-12 lg:col-span-3">
          <div className="flex flex-col gap-3 rounded-lg border border-line bg-background/60 p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
              ▸ outcomes
            </div>
            {p.outcomes.map((o) => (
              <div key={o.label} className="flex items-baseline gap-2">
                <span className="font-mono text-[18px] font-semibold tracking-tight text-foreground">
                  {o.metric}
                </span>
                <span className="text-[12px] leading-tight text-muted">
                  {o.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}
