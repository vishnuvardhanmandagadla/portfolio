export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 font-mono text-[11px] text-muted sm:flex-row sm:items-center sm:px-10">
        <div className="flex items-center gap-3">
          <span>© 2026 vishnu vardhan</span>
          <span className="h-1 w-1 rounded-full bg-line" />
          <span>hyderabad, in</span>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/vishnuvardhanmandagadla"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            github
          </a>
          <a
            href="https://www.linkedin.com/in/vishnu-vardhan-412962285"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-foreground"
          >
            linkedin
          </a>
          <a
            href="mailto:vishnuvardhanmandagadla@gmail.com"
            className="transition hover:text-foreground"
          >
            email
          </a>
        </div>
      </div>
    </footer>
  );
}
