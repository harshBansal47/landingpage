import PDFDocument from "pdfkit";

export const dynamic = "force-static";

export async function GET() {
  const doc = new PDFDocument({ size: "A4", margin: 48, info: { Title: "Harsh Bansal Resume", Author: "Harsh Bansal" } });
  const chunks: Buffer[] = [];

  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const pdf = new Promise<Buffer>((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    doc.fillColor("#191b1e").fontSize(24).font("Helvetica-Bold").text("Harsh Bansal");
    doc.moveDown(0.15).fillColor("#5f666f").fontSize(11).font("Helvetica").text("Full-Stack Engineer | Next.js, FastAPI, PostgreSQL, AI automation");
    doc.text("harshbansal472000@gmail.com | linkedin.com/in/hrs473 | github.com/harshBansal47 | Remote, India");

    doc.moveDown(0.8).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("PROFILE");
    doc.moveDown(0.25).fillColor("#3f464d").fontSize(9.5).font("Helvetica").text("Full-stack engineer with a test-automation background, experienced across Next.js and TypeScript, Python and FastAPI, PostgreSQL and MongoDB, Docker, CI/CD, APIs and LLM-based workflows.");

    doc.moveDown(0.7).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("EXPERIENCE");
    doc.moveDown(0.25);

    doc.fillColor("#191b1e").fontSize(10.5).font("Helvetica-Bold").text("Full-Stack Engineer | NearBro.com | Remote | Oct 2024 – Present");
    doc.fillColor("#3f464d").fontSize(9.5).font("Helvetica").list([
      "Manage database and server operations while delivering frontend and backend features.",
      "Resolve production bugs and support reliable application maintenance across a remote consultancy team.",
    ]);

    doc.moveDown(0.35).fillColor("#191b1e").fontSize(10.5).font("Helvetica-Bold").text("Software Development Engineer in Test | Miisco LLP | Jul 2023 – Sep 2024");
    doc.fillColor("#3f464d").fontSize(9.5).font("Helvetica").list([
      "Built API and frontend test suites and integrated reusable testing into CI/CD.",
      "Triaged defects with developers and improved release reliability and regression feedback.",
    ]);

    doc.moveDown(0.35).fillColor("#191b1e").fontSize(10.5).font("Helvetica-Bold").text("Backend Development Intern | Cyborg Network Communication | Apr 2022 – Jul 2022");
    doc.fillColor("#3f464d").fontSize(9.5).font("Helvetica").list([
      "Built and tested Node.js REST APIs and reusable database and request-handling utilities.",
    ]);

    doc.moveDown(0.7).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("PROJECTS");
    doc.moveDown(0.25);
    doc.fillColor("#191b1e").fontSize(10.5).font("Helvetica-Bold").text("Durza — Deals Platform with Verified Community Ratings | Independent Product");
    doc.fillColor("#3f464d").fontSize(9.5).font("Helvetica").text("Affiliate integrations, scheduled offer synchronization, community ratings, SEO pages, tracked links and Telegram distribution using Next.js, React, TypeScript, FastAPI, PostgreSQL and Docker.");

    doc.moveDown(0.35).fillColor("#191b1e").fontSize(10.5).font("Helvetica-Bold").text("Auction Radar | Delivered Client Project");
    doc.fillColor("#3f464d").fontSize(9.5).font("Helvetica").text("Real-time auction tracking with background synchronization, filters, saved searches, alert workers, notifications and Stripe plans using React, FastAPI, MongoDB, Redis, Docker, NGINX and Stripe.");

    doc.moveDown(0.7).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("SELECTED ENGAGEMENTS");
    doc.moveDown(0.25).fillColor("#3f464d").fontSize(9.5).font("Helvetica").list([
      "HRLocker — contract QA and sanity testing for an HR SaaS platform.",
      "Everlight Radiology — contract quality engineering and application workflow validation.",
      "Algorithmic trading software — automated Binance market-data collection and strategy execution workflows.",
      "Telegram AI assistant — agent-based chatbot with data analysis and server-side background revalidation.",
    ]);

    doc.moveDown(0.7).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("SKILLS");
    doc.moveDown(0.25).fillColor("#3f464d").fontSize(9.5).font("Helvetica").text("Languages: Python, TypeScript, JavaScript, SQL\nFrontend: Next.js, React, Tailwind CSS, TanStack Query\nBackend: FastAPI, Flask, Node.js, REST, WebSockets, AsyncIO\nData: PostgreSQL, MongoDB, MySQL, Redis\nCloud & Testing: Docker, NGINX, AWS, CI/CD, pytest, Playwright, Selenium, Postman\nAI: LLM APIs, LangChain, LlamaIndex, RAG, n8n");

    doc.moveDown(0.7).fillColor("#191b1e").fontSize(12).font("Helvetica-Bold").text("EDUCATION");
    doc.moveDown(0.25).fillColor("#3f464d").fontSize(9.5).font("Helvetica").text("B.Tech in Computer Science | Rajasthan Technical University | 2019 – Jun 2023");

    doc.end();
  });

  const buffer = await pdf;
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Harsh-Bansal-Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
