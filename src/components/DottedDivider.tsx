"use client";

/**
 * Dotted divider with one ember dot that travels along the line.
 * Pure CSS — no JS scheduler.
 */
export default function DottedDivider({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`relative flex items-center gap-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted ${className}`}>
      {label && <span className="shrink-0">{label}</span>}
      <div className="relative h-px flex-1 overflow-visible">
        {/* Dotted base line */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(10,10,10,0.35) 1px, transparent 1.2px)",
            backgroundSize: "8px 1px",
            backgroundRepeat: "repeat-x",
            backgroundPosition: "left center",
          }}
        />
        {/* Travelling ember */}
        <span
          aria-hidden="true"
          className="ember-run absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_8px_rgba(232,83,34,0.7)]"
        />
      </div>
      <span className="shrink-0 opacity-60">▸</span>
    </div>
  );
}
