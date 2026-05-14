import DotFire from "@/components/DotFire";

export default function ContactCTA() {
  return (
    <section
      id="contact"
      aria-label="Get in touch"
      className="relative my-16 overflow-hidden rounded-2xl border border-line bg-[#0d0d0d] text-white"
    >
      {/* Dot fire bleeding from the bottom of the panel */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex justify-center opacity-90">
        <DotFire cols={140} rows={22} cellSize={5} decay={1.3} />
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/50">
            [ 04 / 04 ] · let&apos;s build
          </div>
          <h2 className="mt-4 text-[32px] font-semibold leading-[1.05] tracking-tight sm:text-[44px]">
            Got a workflow that should be{" "}
            <span className="text-accent">automated</span>?
          </h2>
          <p className="mt-5 max-w-lg text-[15px] leading-[1.6] text-white/65">
            If your team is doing the same thing fifty times a week, there&apos;s a
            very high chance an LLM, a queue, and a couple of webhooks can do it
            for them. Tell me about it.
          </p>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end lg:justify-center">
          <a
            href="mailto:vishnuvardhanmandagadla@gmail.com"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-md bg-accent px-6 py-3.5 font-mono text-[13px] font-semibold text-white shadow-[0_8px_24px_-8px_rgba(232,83,34,0.6)] transition hover:bg-white hover:text-foreground lg:w-auto"
          >
            email me
            <span className="transition group-hover:translate-x-0.5" aria-hidden>
              →
            </span>
          </a>
          <a
            href="https://www.linkedin.com/in/vishnu-vardhan-412962285"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-white/15 px-6 py-3.5 font-mono text-[13px] font-medium text-white/80 transition hover:border-white/40 hover:text-white lg:w-auto"
          >
            linkedin
            <span aria-hidden>↗</span>
          </a>

          <div className="mt-2 flex items-center gap-2 font-mono text-[10.5px] text-white/50">
            <span className="pulse-glow inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            currently accepting AI engineering contracts
          </div>
        </div>
      </div>
    </section>
  );
}
