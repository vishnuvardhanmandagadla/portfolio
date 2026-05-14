/**
 * Firecrawl ANIMATION 2 — Orange 4-pointed sparkle star.
 *
 * Static SVG, 47×47 viewbox. The star path is taken verbatim from
 * Firecrawl's spec; the surrounding faint circle is the grid-corner
 * outline they use at every intersection.
 */
export default function SparkStar({
  size = 47,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 47 47"
      xmlns="http://www.w3.org/2000/svg"
      role="presentation"
      aria-hidden="true"
      className={className}
    >
      {/* faint grid-corner circle */}
      <circle
        cx="23.5"
        cy="23.5"
        r="23"
        stroke="var(--border-faint)"
        strokeWidth="1"
        fill="var(--background)"
      />
      {/* 4-pointed sparkle */}
      <path
        d="M24 18C24 21.3137 26.6863 24 30 24H34V25H30C26.6863 25 24 27.6863 24 31V35H23V31C23 27.6863 20.3137 25 17 25H13V24H17C20.3137 24 23 21.3137 23 18V14H24V18Z"
        fill="var(--heat-100)"
      />
    </svg>
  );
}
