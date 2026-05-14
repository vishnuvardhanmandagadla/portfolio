import Link from "next/link";
import Hero from "@/components/Hero";
import ProofBar from "@/components/ProofBar";
import FeatureRow from "@/components/FeatureRow";
import DottedDivider from "@/components/DottedDivider";

/**
 * Home — landing page only. Hero + small proof + 3-card feature row,
 * then a CTA pointing to the deeper pages.
 */
export default function Home() {
  return (
    <>
      <Hero />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
        <DottedDivider className="mt-6 mb-4" label="[ 02 / 04 ] · in production" />
        <ProofBar />

        <DottedDivider className="mt-16 mb-6" label="[ 03 / 04 ] · what i build" />
        <FeatureRow />

        <DottedDivider className="mt-12 mb-6" label="[ go deeper ]" />

        <section
          aria-label="Site map"
          className="grid grid-cols-1 gap-3 pb-20 sm:grid-cols-3"
        >
          {[
            { href: "/work", label: "Selected work", body: "Four production AI systems shipped at EventTitans." },
            { href: "/about", label: "About me", body: "Bio, timeline, and the way I think about AI in production." },
            { href: "/contact", label: "Get in touch", body: "Open to AI engineering contracts. Email or LinkedIn." },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group rounded-xl border border-line bg-surface p-6 transition hover:border-foreground/30 hover:shadow-sm"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                {c.href}
              </div>
              <h3 className="mt-3 font-display text-[24px] tracking-tight transition group-hover:text-accent">
                {c.label}
              </h3>
              <p className="mt-2 text-[13.5px] leading-[1.55] text-muted">
                {c.body}
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground/70 transition group-hover:text-accent">
                visit
                <span aria-hidden className="transition group-hover:translate-x-0.5">→</span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </>
  );
}
