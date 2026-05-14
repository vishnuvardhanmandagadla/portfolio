import ContactCTA from "@/components/ContactCTA";
import DottedDivider from "@/components/DottedDivider";

export const metadata = {
  title: "Contact — Vishnu Vardhan",
  description:
    "Email, LinkedIn, and the work I'm currently open to. Available for AI engineering contracts.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
      <div className="hero-eyebrow text-muted flex flex-wrap items-center gap-3">
        <span className="counter-tick">[ /contact ]</span>
        <span className="h-px w-8 bg-line" />
        <span>currently accepting AI engineering contracts</span>
      </div>

      <h1 className="hero-name mt-5 text-foreground">GET IN<br/>TOUCH</h1>

      <p className="mt-6 max-w-2xl text-[18px] leading-[1.55] text-foreground/80">
        Got a workflow your team is doing manually fifty times a week? There&apos;s
        a very high chance an LLM, a queue, and a couple of webhooks can do it
        for them. Tell me about it.
      </p>

      <DottedDivider className="mt-10 mb-6" label="[ channels ]" />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href="mailto:vishnuvardhanmandagadla@gmail.com"
          className="group rounded-xl border border-line bg-surface p-6 transition hover:border-foreground/30"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">[ email ]</div>
          <div className="mt-2 font-display text-[24px] tracking-tight transition group-hover:text-accent">
            vishnuvardhanmandagadla@gmail.com
          </div>
          <div className="mt-3 text-[13.5px] text-muted">
            Best for: project briefs, paid work, intros. Replies within 24h.
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/vishnu-vardhan-412962285"
          target="_blank"
          rel="noreferrer"
          className="group rounded-xl border border-line bg-surface p-6 transition hover:border-foreground/30"
        >
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">[ linkedin ]</div>
          <div className="mt-2 font-display text-[24px] tracking-tight transition group-hover:text-accent">
            in/vishnu-vardhan-412962285
          </div>
          <div className="mt-3 text-[13.5px] text-muted">
            Best for: introductions, casual chats, recruiters.
          </div>
        </a>
      </div>

      <ContactCTA />
    </div>
  );
}
