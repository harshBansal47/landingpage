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
        <div className="flex flex-col justify-between gap-2 pt-5 text-sm text-muted-foreground sm:flex-row">
          <p>© {year} Harsh Bansal. All rights reserved.</p>
          <p className="font-mono text-xs">Built with Next.js &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
