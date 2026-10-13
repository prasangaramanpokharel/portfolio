import { neon } from "@neondatabase/serverless"

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error("DATABASE_URL missing")
  process.exit(1)
}

const sql = neon(databaseUrl)

async function run() {
  const extraCategories = [
    { name: "Next.js", slug: "nextjs", description: "Next.js App Router, Turbopack, and Server Actions" },
    { name: "React", slug: "react", description: "Modern React 19 architecture, hooks, and compiler" },
    { name: "UI Frameworks", slug: "ui-frameworks", description: "Design systems, Tailwind CSS v4, component libraries" },
    { name: "Components", slug: "components", description: "Reusable UI primitives, accessible micro-interactions" },
    { name: "Animation", slug: "animation", description: "Motion primitives, spring physics, and scroll experiences" },
    { name: "Landing Page Examples", slug: "landing-page-examples", description: "High-conversion web layouts and teardowns" },
    { name: "Templates", slug: "templates", description: "Production starter kits, boilerplate setups, and CLI tools" },
    { name: "Mobile", slug: "mobile", description: "Responsive mobile web, PWA patterns, and touch viewports" },
    { name: "Portfolio", slug: "portfolio", description: "Developer branding, showcase curation, and resume craft" },
    { name: "Go & Microservices", slug: "go-microservices", description: "High-throughput Go services, gRPC, and concurrency" },
    { name: "AI & Agents", slug: "ai-agents", description: "Autonomous coding agents, LLM gateways, and Databricks AI" },
    { name: "System Architecture", slug: "system-architecture", description: "Distributed caching, event streaming, and 3NF database designs" },
    { name: "DevOps & Cloud", slug: "devops-cloud", description: "CI/CD, Docker, Kubernetes, and edge serverless deployments" },
    { name: "Web Performance", slug: "web-performance", description: "Core Web Vitals optimization, INP, and bundle minimization" },
    { name: "Rust", slug: "rust", description: "Memory safety, systems engineering, and WASM modules" },
  ]

  for (const cat of extraCategories) {
    await sql`
      INSERT INTO categories (name, slug, description)
      VALUES (${cat.name}, ${cat.slug}, ${cat.description})
      ON CONFLICT (slug) DO UPDATE
      SET name = EXCLUDED.name, description = EXCLUDED.description;
    `
    console.log(`✓ Category ensured: ${cat.name}`)
  }

  console.log("All categories successfully inserted into Neon Database!")
}

run().catch(console.error)
