import { ThemeToggle } from "@/components/theme-toggle";
import { sitePath } from "@/lib/site-path";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex h-16 items-center justify-between">
          <a href="#top" className="font-semibold tracking-tight">
            harsh<span className="text-primary">.</span>dev
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-6 sm:flex">
            <ul className="flex items-center gap-5 text-sm text-muted-foreground">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={sitePath("/harsh-bansal-resume.pdf")}
              download
              className="rounded-md border border-border px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              Download résumé
            </a>
            <ThemeToggle />
          </nav>
          <div className="flex items-center gap-2 sm:hidden">
            <a
              href={sitePath("/harsh-bansal-resume.pdf")}
              download
              className="rounded-md border border-border px-2.5 py-1.5 text-xs font-medium text-foreground"
            >
              Résumé
            </a>
            <ThemeToggle />
          </div>
        </div>
        <nav
          aria-label="Mobile primary"
          className="-mx-6 border-t border-border sm:hidden"
        >
          <ul className="grid grid-cols-3 gap-x-4 gap-y-2 px-6 py-3 text-sm text-muted-foreground">
            {links.map((link) => (
                <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
