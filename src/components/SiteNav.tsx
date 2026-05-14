"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/",        label: "[ home ]" },
  { href: "/work",    label: "[ work ]" },
  { href: "/about",   label: "[ about ]" },
  { href: "/contact", label: "[ contact ]" },
];

export default function SiteNav() {
  const path = usePathname();

  const isActive = (href: string) =>
    href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 sm:px-10">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-foreground font-mono text-[11px] font-bold text-background">
            VV
          </span>
          <span className="font-mono text-[13px] tracking-tight">vishnu.dev</span>
        </Link>

        <div className="hidden items-center gap-8 font-mono text-[12px] sm:flex">
          {links.map((l) => {
            const active = isActive(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`transition ${
                  active ? "text-accent" : "text-muted hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="/contact"
          className="group relative inline-flex items-center gap-2 rounded-md bg-foreground px-3.5 py-2 font-mono text-[12px] font-medium text-background transition hover:bg-accent"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent group-hover:bg-background" />
          hire me
          <span aria-hidden>→</span>
        </Link>
      </nav>
    </header>
  );
}
