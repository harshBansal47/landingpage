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
import { AuctionRadarGallery } from "@/components/auction-radar-carousel";
import { sitePath } from "@/lib/site-path";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const skillGroups = [
  {
    area: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "SQL"],
  },
  {
    area: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "TanStack Query"],
  },
  {
    area: "Backend & APIs",
    items: ["FastAPI", "Flask", "Node.js", "REST", "WebSockets", "AsyncIO"],
  },
  {
    area: "Data",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "SQL"],
  },
  {
    area: "AI & automation",
    items: ["LLM APIs", "LangChain", "LlamaIndex", "RAG", "n8n"],
  },
  {
    area: "Cloud, DevOps & testing",
    items: ["Docker", "NGINX", "AWS", "CI/CD", "pytest", "Playwright", "Selenium", "Postman"],
  },
];

const experience = [
  {
    role: "Full-Stack Engineer",
    company: "NearBro.com · Remote",
    dates: "Oct 2024 – Present",
    metric: "2+ years in the role",
    summary:
      "Owned database and server operations while delivering frontend and backend features and resolving production bugs across a remote consultancy team.",
  },
  {
    role: "Software Development Engineer in Test",
    company: "Miisco LLP",
    dates: "July 2023 – Sept 2024",
    metric: "14 months of test ownership",
    summary:
      "Built API and frontend test suites, integrated testing into CI/CD, and worked with engineers to diagnose bugs and improve release confidence.",
  },
  {
    role: "Backend Development Intern",
    company: "Cyborg Network Communication",
    dates: "April 2022 – July 2022",
    metric: "3 months",
    summary:
      "Built and tested Node.js REST APIs and reusable utilities for database operations and request handling.",
  },
];

const projects = [
  {
    name: "Durza: deals platform with verified community ratings",
    kind: "Independent product · In active development",
    href: "https://durza.in/",
    video: sitePath("/assets/durza-demo.mp4"),
    problem: "Indian shoppers need a reliable way to compare deals without trusting unverified recommendations.",
    pipeline: "Affiliate integrations → Scheduled offer sync → PostgreSQL → Community ratings → SEO pages → Tracked links → Telegram posts",
    outcome: "1 production deals platform",
    hardProblem: "Building reliable scheduled synchronization and preserving source accuracy across changing affiliate feeds.",
    stack: ["Next.js", "React", "TypeScript", "FastAPI", "PostgreSQL", "Docker"],
  },
  {
    name: "Auction Radar",
    kind: "Delivered client project",
    href: "https://ebay-frontend-five.vercel.app/",
    problem: "Auction buyers lose time and availability because listings and prices are too slow to monitor manually.",
    pipeline: "Listings source → Background sync → Filters and saved searches → Alert workers → Notifications → Stripe plans",
    outcome: "1 real-time auction tracking SaaS",
    hardProblem: "Coordinating frequent background synchronization, filtering, alerts, and subscription state without blocking user workflows.",
    stack: ["React", "FastAPI", "MongoDB", "Redis", "Docker", "NGINX", "Stripe"],
  },
];

const auctionRadarScreenshots = [
  {
    src: sitePath("/assets/auctionradar/screencapture-localhost-5173-2026-01-29-05_39_22.png"),
    alt: "Auction Radar product landing page and feature overview",
    caption: "Product overview",
    width: 1300,
    height: 4722,
  },
  {
    src: sitePath("/assets/auctionradar/image%20(1).png"),
    alt: "Auction Radar saved searches and listings dashboard",
    caption: "Saved searches dashboard",
    width: 2984,
    height: 1318,
  },
  {
    src: sitePath("/assets/auctionradar/Screenshot%20from%202026-01-29%2005-24-07.png"),
    alt: "Auction Radar search groups and tracked listings",
    caption: "Tracked listings",
    width: 1036,
    height: 512,
  },
  {
    src: sitePath("/assets/auctionradar/Screenshot%20from%202026-01-29%2005-24-19.png"),
    alt: "Auction Radar create search form with price and listing filters",
    caption: "Search setup and filters",
    width: 978,
    height: 598,
  },
  {
    src: sitePath("/assets/auctionradar/pricing.png"),
    alt: "Auction Radar pricing plans and feature comparison",
    caption: "Pricing and plans",
    width: 1300,
    height: 2127,
  },
];

const clientWork = [
  {
    title: "HRLocker",
    period: "2023–2024 · Contract",
    description:
      "Worked with a remote QA team to run sanity testing and automated validation for an HR SaaS platform, helping identify defects before release.",
  },
  {
    title: "Everlight Radiology",
    period: "Engagement period available on request · Contract",
    description:
      "Contributed to quality engineering by validating radiology workflows and adding test coverage within a cross-functional delivery team.",
  },
  {
    title: "Algorithmic trading software",
    period: "Engagement period available on request · Contract",
    description:
      "Built Binance market-data collection and strategy execution workflows, replacing repetitive manual data handling with automated pipelines.",
  },
  {
    title: "Telegram AI assistant",
    period: "Engagement period available on request · Contract",
    description:
      "Built an agent-based Telegram chatbot that combined data analysis with server-side background revalidation and automated responses.",
  },
  {
    title: "Additional delivery work",
    period: "Engagement period available on request · Contract",
    description:
      "Set up server-side CI/CD pipelines and delivered matchmaking application workflows within a cross-functional team.",
  },
];

const faqs = [
  {
    question: "What roles are you looking for?",
    answer:
      "Full-stack, backend, or software engineering roles in remote teams, especially those building SaaS products, APIs, AI-enabled workflows, or data-heavy applications.",
  },
  {
    question: "Can you join an existing engineering team?",
    answer:
      "Yes. I can learn the current architecture, identify reliability or performance issues, and contribute improvements iteratively without requiring a rewrite.",
  },
  {
    question: "What does your end-to-end ownership look like?",
    answer:
      "I can contribute across database design, API contracts, frontend implementation, integrations, deployment, testing, and ongoing production support.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "My core stack includes Next.js, React, TypeScript, Python, FastAPI, PostgreSQL, MongoDB, Redis, Docker, and AWS. I also build with LLM APIs, LangChain, and related AI tooling.",
  },
  {
    question: "What timezone do you work in and how much overlap can you offer?",
    answer: "I am based in India, working in IST (UTC+5:30). My exact overlap is agreed per role or project, with core collaboration typically scheduled around team availability.",
  },
  {
    question: "How do you work with clients?",
    answer: "I prefer discovery first, then a scoped milestone plan, regular progress updates, handover documentation, and a clear support or maintenance arrangement.",
  },
  {
    question: "Do you do QA and test automation?",
    answer: "Yes. My SDET background includes API and frontend test suites with pytest, Playwright, Selenium and Postman, plus CI/CD pipeline integration.",
  },
  {
    question: "Are you looking for full-time roles, contracts, or both?",
    answer: "I am open to full-time remote engineering roles and well-scoped contract engagements.",
  },
  {
    question: "Where are you available to work?",
    answer: "I am based in India and available for full-time remote roles, with flexible collaboration across international time zones.",
  },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:translate-y-0"
      >
        Skip to main content
      </a>
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pt-16 pb-8 sm:pt-20 sm:pb-10 lg:pt-24 lg:pb-12">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.72fr)] lg:gap-16">
            <div>
              <p className="font-mono text-sm text-primary">
                Harsh Bansal · Full-Stack Engineer
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
                I build and ship SaaS products, APIs and AI workflows, end to end.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Full-stack engineer with Next.js, FastAPI and PostgreSQL and a QA-automation background. I build Durza, an affiliate deals platform for Indian shoppers, and have delivered a real-time auction-tracking SaaS. I also manage full-stack software delivery for NearBro.
              </p>

              <div className="mt-6 flex w-fit max-w-full items-start gap-3 rounded-lg border border-border bg-card px-4 py-3 text-card-foreground">
                <span className="relative mt-1.5 flex size-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                <p className="text-sm leading-6">
                  <span className="font-semibold">Open to remote roles</span>
                  <span className="text-muted-foreground"> · India · IST (UTC+5:30) · Notice period on request</span>
                </p>
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={sitePath("/harsh-bansal-resume.pdf")}
                  download
                  className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  Download résumé
                </a>
                <a
                  href="#work"
                  className="rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  View projects
                </a>
              </div>
            </div>

            <div className="mx-auto w-full max-w-sm lg:max-w-none">
              <Image
                src={sitePath("/assets/image.png")}
                alt="Portrait of Harsh Bansal"
                width={1198}
                height={1378}
                priority
                sizes="(max-width: 1023px) 100vw, 38vw"
                className="aspect-[6/7] w-full rounded-2xl border border-border object-cover shadow-lg"
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6" aria-hidden="true">
          <svg
            viewBox="0 0 1200 48"
            preserveAspectRatio="none"
            className="h-8 w-full text-border sm:h-10"
          >
            <path
              d="M0 24 C180 24 180 8 360 8 S540 40 720 40 900 16 1200 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <circle cx="720" cy="40" r="3" fill="var(--primary)" />
          </svg>
        </div>

        {/* Work */}
        <section id="work" className="scroll-mt-28 mx-auto flex max-w-6xl flex-col px-6 pt-10 pb-20 sm:pt-12">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Experience &amp; selected work
          </h2>
          <div id="experience" className="mt-14 scroll-mt-28 divide-y divide-border border-y border-border">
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
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm text-primary">{job.dates}</p>
                    {"metric" in job ? (
                      <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted-foreground">
                        {job.metric}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {job.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-semibold">Selected projects</h3>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {projects.map((project) => (
                <article
                  key={project.name}
                  className="py-5"
                >
                  <p className="text-xs font-medium uppercase text-primary">
                    {project.kind}
                  </p>
                  <h4 className="mt-2 text-lg font-semibold">{project.name}</h4>
                  {project.problem && (
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="text-xs font-medium uppercase text-primary">Problem</p>
                        <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.problem}</p>
                      </div>
                      {"outcome" in project ? (
                        <div>
                          <p className="text-xs font-medium uppercase text-primary">Outcome</p>
                          <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.outcome}</p>
                        </div>
                      ) : null}
                    </div>
                  )}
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
                  {project.pipeline && (
                    <div className="mt-5">
                      <p className="text-xs font-medium uppercase text-primary">How it works</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.pipeline}</p>
                    </div>
                  )}
                  {project.hardProblem && (
                    <div className="mt-4">
                      <p className="text-xs font-medium uppercase text-primary">Why it is challenging</p>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.hardProblem}</p>
                    </div>
                  )}
                  {project.stack && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technology stack">
                      {project.stack.map((item) => (
                        <li key={item} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{item}</li>
                      ))}
                    </ul>
                  )}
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
              <h4 className="text-lg font-semibold">Auction Radar showcase</h4>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Explore the product journey from discovery and saved searches to tracked auctions, search configuration, and plans.
              </p>
              <AuctionRadarGallery screenshots={auctionRadarScreenshots} />
            </div>
          </div>

          <div className="order-3 mt-12">
            <h3 className="text-xl font-semibold">Selected client experience</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
              A selection of remote engagements, described without client names.
            </p>
            <div className="mt-5 grid gap-x-12 sm:grid-cols-2">
              {clientWork.map((item) => (
                <article key={item.title} className="border-t border-border py-5">
                  <h4 className="font-medium">{item.title}</h4>
                  {"period" in item ? (
                    <p className="mt-1 text-xs text-primary">{item.period}</p>
                  ) : null}
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-28 border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Skills &amp; tools</h2>
            <dl className="mt-8 grid gap-x-12 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.area} className="border-t border-border py-5">
                  <dt className="font-medium">{group.area}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">{item}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* About / highlights */}
        <section id="about" className="scroll-mt-28 border-t border-border bg-muted/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">About me</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
              I’m Harsh, a full-stack engineer based in India and working remotely. I started in backend and test automation, building Node.js APIs and owning API and UI test suites in CI at Miisco, which is why I care about reliability, release confidence and fast feedback. Since then I’ve moved across the stack: Next.js and TypeScript on the front end, FastAPI and PostgreSQL behind it, Docker for deployment, and LLM-based workflows where they earn their place. Today I deliver full-stack software for NearBro and build Durza independently.
            </p>
            <div className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
              <article>
                <h3 className="font-semibold">Full-stack products</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Build SaaS workflows and dashboards with Next.js, React, FastAPI and PostgreSQL.</p>
              </article>
              <article>
                <h3 className="font-semibold">Backend &amp; reliability</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Design APIs, background workers and integrations with deployment and failure handling in mind.</p>
              </article>
              <article>
                <h3 className="font-semibold">AI &amp; automation</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Use RAG, LLM APIs and agents for document analysis and practical workflow automation.</p>
              </article>
              <article>
                <h3 className="font-semibold">Technical SEO &amp; maintenance</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Improve indexing, metadata and performance across Next.js products and existing codebases.</p>
              </article>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="border-t border-border">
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
              Hiring, or have something to build?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
              Email me about the role or project, your stack, expected timeline and location. Include as much context as you can; I typically reply within 2–3 business days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:harshbansal472000@gmail.com?subject=Full-stack%20role%20or%20project%20from%20your%20portfolio"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Mail className="size-4" aria-hidden="true" />
                Discuss a role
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
              <a
                href={sitePath("/harsh-bansal-resume.pdf")}
                download
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-card-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Download résumé PDF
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

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((item) => ({
                "@type": "Question",
                name: item.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: item.answer,
                },
              })),
            }),
          }}
        />
      </main>

      <SiteFooter />
    </div>
  );
}
