import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CodeXml,
  Mail,
} from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { sitePath } from "@/lib/site-path";

export const metadata: Metadata = {
  title: "Harsh Bansal – Full-Stack Engineer (Next.js, FastAPI, AI automation)",
  description:
    "Full-stack engineer in India building SaaS products, APIs and AI workflows with Next.js, FastAPI and PostgreSQL. Open to remote roles and select projects.",
};

const skills = [
  { area: "Languages", items: "Python, TypeScript, JavaScript, SQL" },
  { area: "Frontend", items: "Next.js, React, Tailwind CSS, TanStack Query" },
  { area: "Backend & APIs", items: "FastAPI, Flask, Node.js, REST, WebSockets, AsyncIO" },
  { area: "Data", items: "PostgreSQL, MongoDB, MySQL, Redis" },
  { area: "AI & automation", items: "LLM APIs, LangChain, LlamaIndex, RAG, n8n" },
  { area: "Cloud, DevOps & testing", items: "Docker, NGINX, AWS, CI/CD, pytest, Playwright, Selenium, Postman" },
];

const projects = [
  {
    name: "Durza Deals Platform with Verified Community Ratings",
    context: "Independent product",
    href: "https://durza.in/",
    details: [
      "Building an affiliate deals platform for Indian e-commerce shoppers with community ratings using Next.js, React, TypeScript, FastAPI, PostgreSQL, and Docker.",
      "Developing affiliate integrations, scheduled offer syncs, tracked links, automated Telegram posts, SEO pages, and social distribution.",
      "Managing product development from architecture and implementation through deployment and ongoing optimization.",
    ],
  },
  {
    name: "eBay Auction Radar",
    context: "Delivered client project",
    href: "https://ebay-frontend-five.vercel.app/",
    details: [
      "Built a real-time auction tracking system with continuous background synchronization and asynchronous alert workers.",
      "Implemented services for frequent polling, filtering, and notifications; integrated Stripe and deployed with Docker.",
    ],
  },
];

const experience = [
  {
    role: "Full-Stack Engineer",
    company: "NearBro.com · Remote",
    dates: "Oct 2024 – Present",
    details: [
      "Manage database and server operations while delivering frontend and backend features.",
      "Resolve production bugs and support reliable application maintenance across a remote consultancy team.",
    ],
  },
  {
    role: "Software Development Engineer in Test",
    company: "Miisco LLP",
    dates: "Jul 2023 – Sep 2024",
    details: [
      "Built API and frontend test suites and integrated reusable testing into CI/CD.",
      "Triaged defects with developers and improved release reliability and regression feedback.",
    ],
  },
  {
    role: "Backend Development Intern",
    company: "Cyborg Network Communication",
    dates: "Apr 2022 – Jul 2022",
    details: [
      "Built and tested Node.js REST APIs and reusable database and request-handling utilities.",
    ],
  },
];

const clientEngagements = [
  {
    title: "HRLocker",
    detail:
      "2023–2024 · Contract · Worked with a remote QA team to run sanity testing and automated validation for an HR SaaS platform, helping identify defects before release.",
  },
  {
    title: "Algorithmic trading software",
    detail:
      "Contract · Built Binance market-data collection and strategy execution workflows, replacing repetitive manual data handling with automated pipelines.",
  },
  {
    title: "Telegram AI assistant",
    detail:
      "Developed an agent-based chatbot with data analysis and background revalidation on the server.",
  },
  {
    title: "Everlight Radiology",
    detail:
      "Contract · Contributed to quality engineering by validating radiology workflows and adding test coverage within a cross-functional team.",
  },
  {
    title: "Other client delivery",
    detail:
      "Set up server-side CI/CD pipelines, contributed testing and QA to a radiology project, and developed matchmaking applications.",
  },
];

export default function ResumePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-4xl flex-1 px-6 py-12 sm:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to portfolio
        </Link>

        <header className="border-b border-border pb-8 pt-10">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Harsh Bansal
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Full-Stack Engineer · SaaS, APIs &amp; AI Workflows
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a
              href="mailto:harshbansal472000@gmail.com"
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Mail className="size-4" aria-hidden="true" />
              harshbansal472000@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/hrs473"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <BriefcaseBusiness className="size-4" aria-hidden="true" />
              linkedin.com/in/hrs473
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href={sitePath("/harsh-bansal-resume.pdf")}
              download
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              Download résumé PDF
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <a
              href="https://github.com/harshBansal47"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            >
              <CodeXml className="size-4" aria-hidden="true" />
              github.com/harshBansal47
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
            <span className="text-muted-foreground">Remote · India</span>
          </div>
        </header>

        <section className="border-b border-border py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Summary
          </h2>
          <p className="mt-3 max-w-3xl leading-7 text-muted-foreground">
            Full-stack engineer with a test-automation background, experienced across Next.js and TypeScript, Python and FastAPI, PostgreSQL and MongoDB, Docker, CI/CD, APIs and LLM-based workflows. Builds SaaS products end to end and prioritizes release confidence, reliability and fast feedback.
          </p>
        </section>

        <section className="border-b border-border py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Skills
          </h2>
          <dl className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.area}>
                <dt className="text-sm font-medium">{skill.area}</dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">
                  {skill.items}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-b border-border py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Experience
          </h2>
          <div className="mt-5 space-y-8">
            {experience.map((job) => (
              <article key={job.role}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-semibold">{job.role}</h3>
                  <p className="text-sm text-muted-foreground">{job.dates}</p>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {job.company}
                </p>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
                  {job.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-border py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Projects
          </h2>
          <div className="mt-5 space-y-7">
            {projects.map((project) => (
              <article key={project.name}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-semibold">{project.name}</h3>
                  <span className="text-sm text-muted-foreground">
                    {project.context}
                  </span>
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className="inline-flex text-primary hover:opacity-75"
                  >
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="border-b border-border py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Selected client engagements
          </h2>
          <div className="mt-5 divide-y divide-border border-y border-border">
            {clientEngagements.map((engagement) => (
              <article key={engagement.title} className="py-4">
                <h3 className="font-medium">{engagement.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {engagement.detail}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="py-8">
          <h2 className="text-xs font-semibold uppercase text-primary">
            Education
          </h2>
          <div className="mt-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="font-semibold">Rajasthan Technical University</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                B.Tech in Computer Science
              </p>
            </div>
            <p className="text-sm text-muted-foreground">2019 – Jun 2023</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
