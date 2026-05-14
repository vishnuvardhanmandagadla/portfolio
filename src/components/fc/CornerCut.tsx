/**
 * Firecrawl-style "curvy-rect" corner connector.
 * Tiny 11×11 SVG with a quarter-circle notch — placed at every
 * intersection of the GridFrame so the corners look soft instead of
 * a hard 90° crossing.
 *
 * `corner` controls which way the notch faces.
 */
export type CornerKind = "tl" | "tr" | "bl" | "br";

export default function CornerCut({
  corner,
  size = 11,
  className = "",
}: {
  corner: CornerKind;
  size?: number;
  className?: string;
}) {
  // Path describes a quarter-circle filled with the page background,
  // outlined by the faint border colour. Points are arranged so that
  // when the SVG is rotated/flipped per `corner`, the notch always
  // tucks into the inside corner of the surrounding box.
  const transform =
    corner === "tl"
      ? "rotate(0)"
      : corner === "tr"
        ? "rotate(90)"
        : corner === "br"
          ? "rotate(180)"
          : /* bl */ "rotate(270)";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 11 11"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
      className={className}
    >
      <g transform={`${transform} 5.5 5.5`}>
        <path
          d="M0 0H11V11H10C10 5.0294 6.5706 1 0.5 1H0V0Z"
          fill="var(--background)"
          stroke="var(--border-faint)"
          strokeWidth="1"
        />
      </g>
    </svg>
  );
}
