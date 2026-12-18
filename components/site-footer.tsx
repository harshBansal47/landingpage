// `cacheComponents` is enabled in next.config.ts, so reading the current time
// has to be cached (or moved to the client). The year is computed once and
// cached rather than on every request.
export async function SiteFooter() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-col justify-between gap-3 border-b border-border pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-medium text-foreground">Harsh Bansal</p>
            <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
              Software engineer building full-stack products, reliable backends, and practical AI systems. Available remotely from India.
            </p>
          </div>
          <p className="font-mono text-xs text-muted-foreground">
            Next.js · Python · FastAPI
          </p>
        </div>
        <div className="flex flex-col justify-between gap-4 pt-5 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {year} Harsh Bansal. All rights reserved.</p>
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
            <a href="https://github.com/harshBansal47" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
            <a href="https://linkedin.com/in/hrs473" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
            <a href="/harsh-bansal-resume.pdf" download className="hover:text-foreground">Résumé PDF</a>
            <a href="#top" className="hover:text-foreground">Back to top</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
