/**
 * Firecrawl ANIMATION 4 — Floating bracket tag with optional
 * "scraping highlight" border pulse (orange flash through gray).
 */
export default function ScrapingTag({
  children,
  highlight = false,
  className = "",
}: {
  children: React.ReactNode;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border bg-surface px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/70 shadow-sm ${
        highlight ? "hero-scraping-highlight" : ""
      } ${className}`}
      style={{
        borderColor: "var(--border-loud)",
      }}
    >
      {children}
    </span>
  );
}
