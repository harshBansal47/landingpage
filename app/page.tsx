import Image from "next/image";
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
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:py-32">
          <div>
            <p className="font-mono text-sm text-primary">Harsh Bansal | Lead full stack Software developer</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Full stack commercial apps or saas built and ship
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              I can develop and ship complete web applications or backend support scripts that support existing application frameworks as well as new projects built on themes and designs with full customizations beyond AI, enabling additional functionality and features to meet your specific needs. I can also provide support for existing applications, ensuring they run smoothly and efficiently. We work for both (large scale and small scale) businesses and individuals, providing tailored solutions to meet their unique requirements.
            </p>

            <div className="mt-6 flex w-fit max-w-full items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground shadow-sm">
              <span className="relative mt-1.5 flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <p className="text-sm leading-6">
                <span className="font-semibold">Open to remote roles</span>
                <span className="text-muted-foreground">: leading or building SaaS apps with Next.js, FastAPI, and Node.js; AI agents with LangChain; Next.js web applications; and task-based Python scripts.</span>
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="mailto:harshbansal472000@gmail.com"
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
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Resume
              </a>
            </div>
          </div>

          <Image
            src="/assets/image.png"
            alt="Portrait of Harsh Bansal"
            width={1198}
            height={1378}
            priority
            className="mx-auto w-full max-w-[27rem] rounded-xl object-cover lg:ml-auto"
          />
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
