import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Placeholder content: replace with your real copy.
const highlights = [
  {
    title: "Scalable web apps",
    body: "Placeholder: describe the kind of products and systems you build.",
  },
  {
    title: "Backend & services",
    body: "Placeholder: APIs, data pipelines, infrastructure you work with.",
  },
  {
    title: "Clean engineering",
    body: "Placeholder: testing, performance and maintainability practices.",
  },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <p className="font-mono text-sm text-primary">Software Engineer</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Building scalable web applications and services.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
            Placeholder hero copy. Short, specific statement about what you do
            and who you do it for.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Get in touch
            </a>
            <a
              href="#work"
              className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              View work
            </a>
          </div>
        </section>

        {/* About / highlights */}
        <section id="about" className="border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              What I do
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {highlights.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-border bg-card p-6 text-card-foreground"
                >
                  <h3 className="font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Selected work
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Placeholder: add project cards here.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Let&rsquo;s talk
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Placeholder: contact details or a form.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
