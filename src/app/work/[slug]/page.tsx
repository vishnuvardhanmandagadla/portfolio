import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import DottedDivider from "@/components/DottedDivider";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} — Vishnu Vardhan`,
    description: project.oneLiner,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const idx = projects.findIndex((p) => p.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <div className="mx-auto w-full max-w-5xl px-6 py-16 sm:px-10 sm:py-24">
      {/* Breadcrumb */}
      <div className="hero-eyebrow text-muted flex flex-wrap items-center gap-3">
        <Link href="/work" className="transition hover:text-foreground">
          [ /work ]
        </Link>
        <span className="h-px w-6 bg-line" />
        <span className="counter-tick">[ {project.index} / 04 ]</span>
        <span>{project.tag}</span>
      </div>

      {/* Title block */}
      <h1 className="hero-name mt-5 text-foreground" style={{ fontSize: "clamp(2.5rem, 8vw, 5.5rem)" }}>
        {project.title}
      </h1>

      <p className="mt-6 max-w-3xl text-[19px] leading-[1.5] text-foreground/85">
        {project.oneLiner}
      </p>

      {/* Stack + status */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-muted">
          <span className="pulse-glow h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {project.status}
        </span>
        {project.stack.map((s) => (
          <span
            key={s}
            className="rounded-md border border-line bg-surface px-2 py-1 font-mono text-[11px] text-foreground/80"
          >
            {s}
          </span>
        ))}
      </div>

      {/* Outcomes panel */}
      <DottedDivider className="mt-12 mb-6" label="[ outcomes ]" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {project.outcomes.map((o) => (
          <div
            key={o.label}
            className="rounded-xl border border-line bg-surface p-5"
          >
            <div className="font-display text-[40px] leading-none tracking-tight text-accent">
              {o.metric}
            </div>
            <div className="mt-2 text-[13.5px] leading-tight text-muted">
              {o.label}
            </div>
          </div>
        ))}
      </div>

      {/* The body */}
      <DottedDivider className="mt-12 mb-6" label="[ the problem ]" />
      <p className="max-w-3xl text-[16px] leading-[1.65] text-foreground/85">
        {project.problem}
      </p>

      <DottedDivider className="mt-12 mb-6" label="[ the approach ]" />
      <ol className="max-w-3xl space-y-3">
        {project.approach.map((step, i) => (
          <li key={i} className="flex gap-4">
            <span className="font-display text-[28px] leading-none tracking-tight text-muted/60">
              0{i + 1}
            </span>
            <span className="pt-1 text-[15px] leading-[1.6] text-foreground/85">
              {step}
            </span>
          </li>
        ))}
      </ol>

      <DottedDivider className="mt-12 mb-6" label="[ summary ]" />
      <p className="max-w-3xl text-[16px] leading-[1.65] text-foreground/85">
        {project.summary}
      </p>

      {/* Next-up */}
      <DottedDivider className="mt-16 mb-6" label="[ next ]" />
      <Link
        href={`/work/${next.slug}`}
        className="group flex items-baseline justify-between gap-6 rounded-xl border border-line bg-surface p-6 transition hover:border-foreground/30 sm:p-8"
      >
        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
            {next.tag}
          </div>
          <div className="mt-2 font-display text-[28px] tracking-tight transition group-hover:text-accent sm:text-[34px]">
            {next.title}
          </div>
        </div>
        <span aria-hidden className="text-[20px] transition group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}
