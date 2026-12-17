import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  ChevronDown,
  CodeXml,
  Mail,
  MapPin,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const skillGroups = [
  {
    area: "Frontend",
    items: "Next.js, React, TypeScript, Tailwind CSS",
  },
  {
    area: "Backend",
    items: "Python, FastAPI, Flask, Node.js, AsyncIO, Celery",
  },
  {
    area: "Data & storage",
    items: "PostgreSQL, MongoDB, MySQL, Redis, SQL, data pipelines",
  },
  {
    area: "AI & automation",
    items: "RAG, LangChain, LlamaIndex, LLM APIs, agents, n8n, Selenium, BeautifulSoup",
  },
  {
    area: "Infrastructure",
    items: "Docker, NGINX, AWS, Vercel, Linux, CI/CD",
  },
  {
    area: "APIs & testing",
    items: "REST, GraphQL, WebSockets, Stripe, webhooks, test automation",
  },
];

const experience = [
  {
    role: "Full-Stack Engineer",
    company: "NearBro.com · Remote",
    dates: "Oct 2024 – Present",
    summary:
      "Working remotely at a consultancy firm as a Full-Stack Engineer.",
  },
  {
    role: "Software Development Engineer in Test",
    company: "Miisco LLP",
    dates: "July 2023 – Sept 2024",
    summary:
      "Developed API and frontend test suites, integrated testing into CI/CD, and worked with engineers to diagnose bugs and improve release reliability.",
  },
  {
    role: "Backend Development Intern",
    company: "Cyborg Network Communication",
    dates: "April 2022 – July 2022",
    summary:
      "Built and tested Node.js REST APIs and reusable utilities for database operations and request handling.",
  },
];

const projects = [
  {
    name: "Durza Deals Platform with Verified Community Ratings",
    kind: "Independent product",
    href: "https://durza.in/",
    video: "/assets/durza-demo.mp4",
    description:
      "Building an affiliate deals platform for Indian shoppers with community ratings. Developed with Next.js, React, TypeScript, FastAPI, PostgreSQL, and Docker, with affiliate integrations, scheduled offer syncs, tracked links, automated Telegram posts, and SEO-focused pages.",
  },
  {
    name: "eBay Auction Radar",
    kind: "Client project",
    href: "https://ebay-frontend-five.vercel.app/",
    description:
      "A real-time auction tracking app with background synchronization, alert workers, filtering, Stripe payments, and Docker deployment.",
  },
];

const auctionRadarScreenshots = [
  {
    src: "/assets/auctionradar/screencapture-localhost-5173-2026-01-29-05_39_22.png",
    alt: "Auction Radar product landing page and feature overview",
    caption: "Product overview",
    width: 1300,
    height: 4722,
  },
  {
    src: "/assets/auctionradar/image%20(1).png",
    alt: "Auction Radar saved searches and listings dashboard",
    caption: "Saved searches dashboard",
    width: 2984,
    height: 1318,
  },
  {
    src: "/assets/auctionradar/Screenshot%20from%202026-01-29%2005-24-07.png",
    alt: "Auction Radar search groups and tracked listings",
    caption: "Tracked listings",
    width: 1036,
    height: 512,
  },
  {
    src: "/assets/auctionradar/Screenshot%20from%202026-01-29%2005-24-19.png",
    alt: "Auction Radar create search form with price and listing filters",
    caption: "Search setup and filters",
    width: 978,
    height: 598,
  },
  {
    src: "/assets/auctionradar/pricing.png",
    alt: "Auction Radar pricing plans and feature comparison",
    caption: "Pricing and plans",
    width: 1300,
    height: 2127,
  },
];

const clientWork = [
  {
    title: "HR SaaS quality engineering",
    description:
      "Remote QA automation and sanity testing for an Ireland-based HR platform: wrote test cases, ran pipelines, and investigated and fixed bugs.",
  },
  {
    title: "Algorithmic trading systems · Private firm, Mohali",
    description:
      "Developed Binance data-collection pipelines and systems for managing execution across multiple algorithmic trading strategies.",
  },
  {
    title: "Telegram AI assistant",
    description:
      "Developed an agent-based Telegram chatbot combining data analysis with background revalidation on the server.",
  },
  {
    title: "SaaS marketplace & data aggregator",
    description:
      "Built services with React, FastAPI, MongoDB, Redis, Docker, and NGINX, including auction tracking, alert workflows, CSV pipelines, and Stripe subscriptions.",
  },
  {
    title: "Additional delivery work",
    description:
      "Set up server-side CI/CD pipelines, contributed QA for a radiology project, and developed matchmaking applications.",
  },
];

const faqs = [
  {
    question: "What kind of projects can you help with?",
    answer:
      "Full-stack SaaS products, web applications, APIs, AI-enabled workflows, data pipelines, third-party integrations, and task-specific Python scripts.",
  },
  {
    question: "Can you work with an existing codebase?",
    answer:
      "Yes. I can assess the current architecture, identify reliability or performance issues, and deliver improvements iteratively without requiring a rewrite.",
  },
  {
    question: "Can you take a product from idea to deployment?",
    answer:
      "Yes. I work across database design, API contracts, frontend implementation, integrations, deployment, and ongoing production support.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "My core stack includes Next.js, React, TypeScript, Python, FastAPI, PostgreSQL, MongoDB, Redis, Docker, and AWS. I also build with LLM APIs, LangChain, and related AI tooling.",
  },
  {
    question: "Where are you available to work?",
    answer: "I am based in India and available for remote work.",
  },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-12 sm:gap-12 sm:py-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:py-24">
          <div>
            <p className="font-mono text-sm text-primary">
              Harsh Bansal · Full-Stack Software Engineer
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Full-stack products, built for production.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              From SaaS architecture and resilient APIs to polished Next.js interfaces, I take products from idea to production and help existing systems improve without an unnecessary rewrite.
            </p>

            <div className="mt-6 flex w-fit max-w-full items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground">
              <span className="relative mt-1.5 flex size-2 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              <p className="text-sm leading-6">
                <span className="font-semibold">Open to remote roles</span>
                <span className="text-muted-foreground"> · SaaS · AI agents · web apps · Python automation</span>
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
              <Link
                href="/resume"
                className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Online resume
              </Link>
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
        <section id="about" className="scroll-mt-28 border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              About me
            </h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
              I&rsquo;m a full-stack software engineer who builds dependable web products, robust backend systems, and practical AI integrations from architecture through production.
            </p>

            <details className="group mt-8 max-w-4xl border-y border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <span>Work summary</span>
                <ChevronDown
                  className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t border-border pb-7 pt-6">
                <p className="max-w-3xl leading-7 text-muted-foreground">
                  I work independently across the full product lifecycle: shaping architecture and data models, building APIs and interfaces, integrating external services, and deploying and maintaining production systems. I also take over existing codebases, improve reliability and performance, and ship changes without requiring a full rewrite.
                </p>

                <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
                  <article>
                    <h3 className="font-semibold">Full-stack products</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      SaaS and web platforms with Next.js, React, FastAPI, and Flask, including authentication, multi-tenant data, Stripe billing, and dashboards.
                    </p>
                  </article>
                  <article>
                    <h3 className="font-semibold">Backend &amp; reliability</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Async APIs, WebSockets, background workers, data pipelines, and third-party integrations built with retries, scheduled syncs, and production maintenance in mind.
                    </p>
                  </article>
                  <article>
                    <h3 className="font-semibold">AI &amp; automation</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      RAG pipelines, autonomous agents, document parsing, structured data extraction, and automated workflows using LangChain, LlamaIndex, and LLM APIs.
                    </p>
                  </article>
                  <article>
                    <h3 className="font-semibold">Technical SEO &amp; maintenance</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      Next.js metadata, sitemaps, structured data, caching, indexing fixes, codebase takeovers, and iterative performance improvements.
                    </p>
                  </article>
                </div>

                <div className="mt-8 border-t border-border pt-6">
                  <h3 className="font-semibold">Work to date</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    My work spans product engineering, QA automation, AI assistants, market-data systems, server deployments, and client applications. Private client examples are summarized below without disclosing client names.
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-28 border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Skills &amp; tools
            </h2>
            <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.area} className="border-t border-border py-5">
                  <dt className="font-medium">{group.area}</dt>
                  <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                    {group.items}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="scroll-mt-28 mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Experience &amp; selected work
          </h2>
          <div className="mt-8 divide-y divide-border border-y border-border">
            {experience.map((job) => (
              <article
                key={job.role}
                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
              >
                <div className="sm:w-1/3">
                  <h3 className="font-semibold">{job.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {job.company}
                  </p>
                </div>
                <div className="sm:w-2/3">
                  <p className="text-sm text-primary">{job.dates}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {job.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14">
            <h3 className="text-xl font-semibold">Selected projects</h3>
            <div className="mt-5 grid gap-x-12 sm:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="border-t border-border py-5"
                >
                  <p className="text-xs font-medium uppercase text-primary">
                    {project.kind}
                  </p>
                  <h4 className="mt-2 font-semibold">{project.name}</h4>
                  {project.video && (
                    <video
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${project.name} walkthrough`}
                      className="mt-4 aspect-video w-full rounded-lg border border-border bg-black"
                    >
                      <source src={project.video} type="video/mp4" />
                      Your browser does not support MP4 video.
                    </video>
                  )}
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {project.description}
                  </p>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary"
                  >
                    View project
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-12">
              <h4 className="font-semibold">Auction Radar screenshots</h4>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {auctionRadarScreenshots.map((screenshot) => (
                  <figure key={screenshot.src}>
                    <a
                      href={screenshot.src}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open full-size screenshot: ${screenshot.caption}`}
                      className="block overflow-hidden rounded-lg border border-border bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        width={screenshot.width}
                        height={screenshot.height}
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="aspect-video h-full w-full object-cover object-top"
                      />
                    </a>
                    <figcaption className="mt-2 text-sm text-muted-foreground">
                      {screenshot.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-semibold">Private client work</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              A selection of remote engagements, described without client names.
            </p>
            <div className="mt-5 grid gap-x-12 sm:grid-cols-2">
              {clientWork.map((item) => (
                <article key={item.title} className="border-t border-border py-5">
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
            <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3 className="font-medium">Rajasthan Technical University</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  B.Tech in Computer Science
                </p>
              </div>
              <p className="text-sm text-muted-foreground">2019 – Jun 2023</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Have a project in mind?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Looking to build a full-stack SaaS product, a platform for your users, or a task-specific script? Get in touch and tell me what you&rsquo;re working on.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:harshbansal472000@gmail.com"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email me
              </a>
              <a
                href="https://github.com/harshBansal47"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <CodeXml className="size-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
              <a
                href="https://linkedin.com/in/hrs473"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <BriefcaseBusiness className="size-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </a>
              <Link
                href="/resume"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Online resume
                <ArrowUpRight className="size-3.5 text-muted-foreground" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4" aria-hidden="true" />
              Remote · India
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="scroll-mt-28 border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-8 max-w-4xl divide-y divide-border border-y border-border">
              {faqs.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                    {item.question}
                    <ChevronDown
                      className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="max-w-3xl pb-5 pr-8 text-sm leading-6 text-muted-foreground">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
