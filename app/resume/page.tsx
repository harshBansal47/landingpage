import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Resume | Harsh Bansal",
  description:
    "Resume of Harsh Bansal, software engineer focused on backend systems, APIs, and full-stack applications.",
};

const skills = [
  { area: "Languages", items: "Python, JavaScript, TypeScript, SQL" },
  {
    area: "Backend",
    items: "FastAPI, Flask, Node.js, AsyncIO, REST APIs, GraphQL, WebSockets, Celery",
  },
  {
    area: "Frontend",
    items: "React.js, Next.js, TypeScript, TanStack Query, Tailwind CSS, HTML, CSS",
  },
  { area: "Databases", items: "MongoDB, PostgreSQL, MySQL, Redis" },
  {
    area: "AI & Automation",
    items: "RAG, LLM APIs, LangChain, LlamaIndex, agents, n8n, Selenium, BeautifulSoup",
  },
  { area: "Cloud & DevOps", items: "AWS, Docker, NGINX, Vercel, Linux, CI/CD" },
  { area: "APIs & Payments", items: "REST, GraphQL, WebSockets, Stripe, webhooks" },
  {
    area: "Tools",
    items: "Git, GitHub Actions, Postman, AI coding tools",
  },
];

const experience = [
  {
    role: "Full-Stack Engineer",
    company: "NearBro.com · Remote",
    dates: "Oct 2024 – Present",
    details: [
      "Working remotely at a consultancy firm as a Full-Stack Engineer.",
    ],
  },
  {
    role: "Software Development Engineer in Test (SDET)",
    company: "Miisco LLP",
    dates: "July 2023 – Sept 2024",
    details: [
      "Developed automated test suites for backend APIs and frontend components.",
      "Integrated testing pipelines into CI/CD and collaborated with development teams to resolve bugs and regressions.",
      "Improved test coverage and application reliability with reusable testing frameworks.",
    ],
  },
  {
    role: "Backend Development Intern",
    company: "Cyborg Network Communication",
    dates: "April 2022 – July 2022",
    details: [
      "Built and tested RESTful APIs using Node.js and JavaScript.",
      "Created reusable utilities for database operations and API request handling.",
      "Gained practical experience with backend architecture, relational databases, and SQL.",
    ],
  },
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
    context: "Freelance project",
    href: "https://ebay-frontend-five.vercel.app/",
    details: [
      "Built a real-time auction tracking system with continuous background synchronization and asynchronous alert workers.",
      "Implemented services for frequent polling, filtering, and notifications; integrated Stripe and deployed with Docker.",
    ],
  },
];

const clientEngagements = [
  {
    title: "HR SaaS quality engineering",
    detail:
      "Remote QA automation and sanity testing for an Ireland-based HR platform; authored test cases, ran pipelines, and investigated and fixed bugs.",
  },
  {
    title: "Algorithmic trading systems · Private firm, Mohali",
    detail:
      "Developed Binance data-collection pipelines and systems for managing execution across multiple algorithmic trading strategies.",
  },
  {
    title: "Telegram AI assistant",
    detail:
      "Developed an agent-based chatbot with data analysis and background revalidation on the server.",
  },
  {
    title: "SaaS marketplace & data aggregator",
    detail:
      "Worked with React, FastAPI, MongoDB, Redis, Docker, and NGINX on auction tracking, alert workflows, CSV pipelines, and Stripe subscriptions.",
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
            Software Engineer · Backend &amp; Full-Stack Development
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
            Software engineer focused on building backend systems, APIs, and
            full-stack applications. Experienced with Python, FastAPI,
            asynchronous programming, React, and Next.js. Comfortable across
            the development lifecycle, from database design and feature
            development to deployment and production maintenance. Currently
            building Durza Coupons &amp; Deals, an end-to-end e-commerce deals
            and affiliate platform.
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