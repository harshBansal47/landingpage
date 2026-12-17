// `cacheComponents` is enabled in next.config.ts, so reading the current time
// has to be cached (or moved to the client). The year is computed once and
// cached rather than on every request.
export async function SiteFooter() {
  "use cache";

  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <p>© {year} Harsh Bansal. All rights reserved.</p>
        <p className="font-mono text-xs">Built with Next.js &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}
