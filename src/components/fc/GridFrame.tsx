import SparkStar from "./SparkStar";

/**
 * Firecrawl ANIMATION 3 — Geometric grid lines (the page chassis).
 *
 * Renders the nested vertical guides + horizontal lines that form
 * Firecrawl's signature "telescope stack" hero frame. Static layer,
 * pointer-events disabled; sits absolutely-positioned behind content.
 *
 * Sparkle stars are placed at the *outer* and *innermost* grid
 * intersections of the top edge — that's where Firecrawl puts theirs.
 */
export default function GridFrame({
  // Width slots, in CSS px, mirroring Firecrawl's stacking widths
  // (1314 → 910 → 708 → 506 → 304 → 102, scaled or used as-is).
  slots = [1100, 800, 600, 420, 240],
  rowHeight = 110,
  rows = 5,
  className = "",
  withSparkles = true,
}: {
  slots?: number[];
  rowHeight?: number;
  rows?: number;
  className?: string;
  withSparkles?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex justify-center ${className}`}
    >
      {/* Outer container — establishes left/right border */}
      <div
        className="relative h-full"
        style={{ width: `${slots[0]}px`, maxWidth: "100%" }}
      >
        {/* Horizontal rules */}
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute left-0 right-0"
            style={{
              top: `${(i + 1) * rowHeight}px`,
              borderTop: "1px solid var(--border-faint)",
            }}
          />
        ))}

        {/* Concentric vertical slots — each is two thin lines centred */}
        {slots.map((w, i) => (
          <div
            key={`slot-${i}`}
            className="absolute inset-y-0 left-1/2 -translate-x-1/2"
            style={{
              width: `${w}px`,
              borderLeft: "1px solid var(--border-faint)",
              borderRight: "1px solid var(--border-faint)",
            }}
          />
        ))}

        {/* Sparkle stars — at the outermost top intersections */}
        {withSparkles && (
          <>
            <SparkStar
              className="absolute"
              size={47}
              {...{
                style: {
                  // Outermost slot, top-left intersection
                  left: "-23.5px",
                  top: "76.5px",
                } as React.CSSProperties,
              }}
            />
            <SparkStar
              className="absolute"
              size={47}
              {...{
                style: {
                  left: "calc(100% - 23.5px)",
                  top: "76.5px",
                } as React.CSSProperties,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
}
