export default function AboutSection() {
  return (
    <section id="about" aria-label="About" className="grid grid-cols-1 gap-10 pt-2 pb-16 lg:grid-cols-12 lg:gap-12">
      {/* Left: bio */}
      <div className="lg:col-span-7">
        <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          [ WHO ] · vishnu vardhan mandagadla
        </div>
        <h2 className="mt-4 text-[28px] font-semibold leading-tight tracking-tight sm:text-[34px]">
          A practitioner, not a prompt engineer.
        </h2>
        <p className="mt-5 text-[15.5px] leading-[1.65] text-foreground/85">
          I&apos;ve spent the last year building AI automations that actually run in
          production — owning the full path from architecture to deploy. My favourite
          shape of problem: someone is doing a thing manually, and that thing can be
          replaced by an LLM, a queue, and a webhook.
        </p>
        <p className="mt-4 text-[14.5px] leading-[1.65] text-muted">
          At EventTitans I own the AI infrastructure end-to-end — 25+ self-hosted n8n
          pipelines, a fine-tuned LLM serving customer support, and an outbound voice
          agent that books demos without a human in the loop. I write the Python and
          the prompts; I also document the runbook and onboard the rest of the team
          to the workflow.
        </p>

        <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
          <Pill>Hyderabad, IN</Pill>
          <Pill>open to contracts</Pill>
          <Pill>responding within 24h</Pill>
        </div>
      </div>

      {/* Right: timeline */}
      <div className="lg:col-span-5">
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            [ TIMELINE ]
          </div>
          <ol className="relative mt-4 flex flex-col gap-5 border-l border-line pl-5">
            <TimelineItem
              when="May 2025 — present"
              role="AI Automation Engineer"
              org="EventTitans (Elevents Metaestate Pvt. Ltd.)"
              detail="Owning AI infra: RAG, fine-tuning, n8n, voice agents."
              live
            />
            <TimelineItem
              when="Apr 2025"
              role="B.Tech, Computer Science"
              org="Rajamahendri Institute of Engineering and Tech (JNTUK)"
              detail="Graduated; pivoted full-time into applied AI."
            />
            <TimelineItem
              when="2026"
              role="Developing with Anthropic's Claude API"
              org="Anthropic Academy"
              detail="Certification."
            />
            <TimelineItem
              when="2025"
              role="Generative AI Fundamentals"
              org="Databricks"
              detail="Certification."
            />
          </ol>
        </div>
      </div>
    </section>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-line bg-surface px-3 py-1">
      {children}
    </span>
  );
}

function TimelineItem({
  when,
  role,
  org,
  detail,
  live,
}: {
  when: string;
  role: string;
  org: string;
  detail: string;
  live?: boolean;
}) {
  return (
    <li className="relative">
      <span
        className={`absolute -left-[27px] top-1.5 grid h-3 w-3 place-items-center rounded-full border ${
          live
            ? "border-accent bg-accent"
            : "border-line bg-background"
        }`}
      >
        {live && <span className="pulse-glow h-1 w-1 rounded-full bg-white" />}
      </span>
      <div className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">
        {when}
      </div>
      <div className="mt-1 text-[14px] font-semibold tracking-tight text-foreground">
        {role}
      </div>
      <div className="text-[12.5px] text-muted">{org}</div>
      <div className="mt-1 text-[12.5px] text-foreground/70">{detail}</div>
    </li>
  );
}
