import { ThemeToggle } from "@/components/theme-toggle";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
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
            <ThemeToggle />
          </nav>
          <div className="sm:hidden">
            <ThemeToggle />
          </div>
        </div>
        <nav
          aria-label="Mobile primary"
          className="-mx-6 border-t border-border sm:hidden"
        >
          <ul className="flex items-center gap-5 overflow-x-auto px-6 py-3 text-sm text-muted-foreground">
            {links.map((link) => (
              <li key={link.href} className="shrink-0">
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
