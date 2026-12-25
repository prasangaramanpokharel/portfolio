import fs from "fs/promises"
import path from "path"
import { z } from "zod"
import { getAllPostsAdmin } from "@/lib/blog-db"
import { discoverLiveTrendingTopics } from "@/lib/trends/live-trend-discovery"

export interface GeneratedBlogData {
  title: string
  slug: string
  excerpt: string
  content: string
  reading_time_minutes: number
  seo_title: string
  seo_description: string
  seo_keywords: string
  pexels_query: string
  tags: string[]
}

export const BlogSchema = z.object({
  title: z.string(),
  slug: z.string(),
  excerpt: z.string(),
  content: z.string(),
  reading_time_minutes: z.number().default(6),
  seo_title: z.string(),
  seo_description: z.string(),
  seo_keywords: z.string(),
  pexels_query: z.string(),
  tags: z.array(z.string()).default([]),
})

/**
 * Loads the prompt template dynamically from public/prompt/blogCreate.md
 */
export async function loadBlogPromptTemplate(): Promise<{
  systemPrompt: string
  userTemplate: string
}> {
  try {
    const promptPath = path.join(process.cwd(), "public", "prompt", "blogCreate.md")
    const rawContent = await fs.readFile(promptPath, "utf-8")

    // Extract System Directive section
    const systemMatch = rawContent.match(/## System Directive([\s\S]*?)(?=## User Context Template|$)/i)
    const userMatch = rawContent.match(/## User Context Template([\s\S]*)$/i)

    const systemPrompt = systemMatch ? systemMatch[1].trim() : rawContent.trim()
    const userTemplate = userMatch
      ? userMatch[1].trim()
      : 'Write a production-ready article on:\n- Topic: "{{TOPIC}}"\n- Category: "{{CATEGORY}}"\n- Keywords: "{{KEYWORDS}}"'

    return { systemPrompt, userTemplate }
  } catch (error) {
    console.warn("Could not load prompt from public/prompt/blogCreate.md, using default:", error)
    return {
      systemPrompt:
        "You are a Principal Software Engineer. Write a comprehensive, high-ranking SEO technical blog article in JSON format with structured sections, code snippets, and Sources & References.",
      userTemplate:
        'Write a production-ready technical article on:\nTopic: "{{TOPIC}}"\nCategory: "{{CATEGORY}}"',
    }
  }
}

/**
 * Builds formatted system and user prompts with dynamic values.
 */
export async function buildPrompts(params: {
  topic: string
  category: string
  keywords?: string
  tone?: string
  sourceAttribution?: boolean
}): Promise<{ systemPrompt: string; userPrompt: string }> {
  const { systemPrompt, userTemplate } = await loadBlogPromptTemplate()

  const userPrompt = userTemplate
    .replace("{{TOPIC}}", params.topic)
    .replace("{{CATEGORY}}", params.category)
    .replace("{{KEYWORDS}}", params.keywords || "software engineering, best practices, architecture")
    .replace("{{TONE}}", params.tone || "authoritative, developer-friendly, and educational")
    .replace(
      "{{SOURCE_ATTRIBUTION}}",
      params.sourceAttribution !== false
        ? "Include dedicated '## Sources & Technical References' section with verified official documentation links."
        : "Standard technical citations."
    )

  return { systemPrompt, userPrompt }
}

const STOP_WORDS = new Set([
  "the", "and", "for", "with", "from", "into", "over", "under", "that", "this",
  "your", "2025", "2026", "2027", "guide", "deep", "dive", "mastering", "building",
  "modern", "production", "architecture", "patterns", "economics", "analysis",
  "technical", "engineering", "designing", "high", "scale", "applications",
])

function extractTopicTokens(text: string): Set<string> {
  return new Set(
    text
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 2 && !STOP_WORDS.has(w))
  )
}

function isTopicTooSimilar(candidate: string, existingTitlesList: string[]): boolean {
  const norm = candidate.toLowerCase().trim()
  if (existingTitlesList.some((t) => t === norm)) return true

  const candTokens = extractTopicTokens(candidate)
  if (candTokens.size === 0) return false

  // Check against the 25 most recent titles for overlap or identical lead topic
  for (const existing of existingTitlesList.slice(0, 25)) {
    const existTokens = extractTopicTokens(existing)
    if (existTokens.size === 0) continue

    let overlap = 0
    for (const tok of candTokens) {
      if (existTokens.has(tok)) overlap++
    }
    const similarity = overlap / Math.min(candTokens.size, existTokens.size)
    if (similarity >= 0.5) return true
  }
  return false
}

/**
 * Dynamically picks an intelligent, novel, high-CPM trending topic avoiding past duplicate posts.
 * Combines curated high-intent registry with autonomous DeepSeek real-time topic ideation.
 */
export async function getDynamicTopicForCategory(categorySlug: string): Promise<{
  topic: string
  keywords: string
}> {
  // 1. Query existing post titles from database to avoid repeating
  const existingPosts = await getAllPostsAdmin()
  const existingTitlesList = existingPosts
    .slice(0, 80)
    .map((r) => r.title.toLowerCase().trim())

  // 2. Discover Real-time Trending Topics from Google Trends & Twitter / X feeds
  try {
    const liveTrends = await discoverLiveTrendingTopics()
    const matchingLive = liveTrends.find(
      (t) =>
        (t.categorySlug === categorySlug || categorySlug === "system-architecture") &&
        !isTopicTooSimilar(t.title, existingTitlesList)
    )

    if (matchingLive) {
      console.log(`[Auto-Pilot] Selected live real-time trend: "${matchingLive.title}" (${matchingLive.provider})`)
      return {
        topic: `${matchingLive.title}: Technical Architecture & Analysis`,
        keywords: matchingLive.keywords.join(", "),
      }
    }
  } catch (trendErr) {
    console.warn("[Auto-Pilot] Live trend discovery fallback:", trendErr)
  }

  const TOPIC_REGISTRY: Record<string, { topic: string; keywords: string }[]> = {
    "system-architecture": [
      {
        topic: "Mastering Database Connection Pooling and Scale-to-Zero in Serverless Postgres",
        keywords: "postgres connection pooling, neon serverless, pgbouncer, database scalability",
      },
      {
        topic: "Building Resilient Event-Driven Architectures with Postgres and Serverless Queues",
        keywords: "event driven architecture, message queues, qstash, postgres outbox pattern",
      },
      {
        topic: "Designing Zero-Downtime Database Migrations in Distributed Production Environments",
        keywords: "database migrations, zero downtime, schema evolution, backwards compatibility",
      },
      {
        topic: "Postgres Egress Cost Optimization: Cutting Network Bandwidth by 70% in High-Throughput APIs",
        keywords: "postgres egress optimization, neon database cost, query overfetching, data transfer cost",
      },
    ],
    nextjs: [
      {
        topic: "Next.js 16 App Router Performance Patterns: Server Actions, Streaming & Turbopack Deep Dive",
        keywords: "nextjs 16, app router, turbopack, server actions, core web vitals",
      },
      {
        topic: "Mastering Incremental Static Regeneration and Stale-While-Revalidate in Next.js",
        keywords: "nextjs isr, stale while revalidate, caching strategies, cdn edge caching",
      },
      {
        topic: "Next.js 16 Partial Prerendering (PPR) vs Traditional SSR: Latency and Edge Benchmarks",
        keywords: "nextjs partial prerendering, ppr benchmarks, edge middleware, nextjs 16 performance",
      },
    ],
    react: [
      {
        topic: "React 19 in Production: Mastering useActionState, useOptimistic, and Server Components",
        keywords: "react 19, useActionState, useOptimistic, server components, hooks architecture",
      },
      {
        topic: "Advanced State Management in 2026: Balancing Signals, Server State, and React Context",
        keywords: "react state management, signals, server state, react context performance",
      },
      {
        topic: "Zero-Bundle-Size React Server Components: Architecture, Streaming, and Hydration Pitfalls",
        keywords: "react server components, rsc architecture, streaming hydration, bundle size optimization",
      },
    ],
    "ai-agents": [
      {
        topic: "MCP vs OpenAPI Tool Calling: Benchmarking Latency, Token Cost, and Reliability in Production AI Agents",
        keywords: "model context protocol, mcp servers, ai agent architecture, llm tool calling, token cost reduction",
      },
      {
        topic: "Autonomous AI Agent Workflows: Building Multi-Step Reasoning Engines with Structured Outputs",
        keywords: "ai agents, llm orchestration, structured outputs, prompt engineering, agentic workflows",
      },
      {
        topic: "Building Sandboxed Agent Runners: Isolated Compute with Upstash Box and Serverless Runtimes",
        keywords: "upstash box, ai sandbox, secure code execution, serverless agents",
      },
    ],
    "web-performance": [
      {
        topic: "Optimizing Interaction to Next Paint (INP) and LCP for Modern Single Page Applications",
        keywords: "web vitals, inp optimization, lcp debugging, long tasks, dom performance",
      },
      {
        topic: "Mastering Modern CSS Containment, Content-Visibility, and Layout Thrashing Prevention",
        keywords: "css containment, content visibility, rendering performance, layout thrashing",
      },
    ],
    "ui-frameworks": [
      {
        topic: "Crafting Accessible and Composable Design Systems with Tailwind CSS v4 and Semantic Tokens",
        keywords: "design systems, tailwind css v4, semantic tokens, accessible ui primitives",
      },
      {
        topic: "Radix Primitives vs Base UI: Evaluating Next-Gen Headless Component Architectures",
        keywords: "headless ui, radix primitives, base ui, accessibility compliance, component design",
      },
    ],
    components: [
      {
        topic: "Registry-First UI Components: Building Accessible Primitives with Base UI and shadcn/ui",
        keywords: "ui components, shadcn ui, base ui, design tokens, accessible primitives",
      },
      {
        topic: "Building High-Density Data Grids and Command Palettes Without Bundle Bloat",
        keywords: "data grid, command palette, virtualization, react table, ui engineering",
      },
    ],
    animation: [
      {
        topic: "60fps Web Animations: Choosing Between CSS Scroll-Driven Timelines, WAAPI, and Motion",
        keywords: "web animations, scroll driven animations, waapi, gpu compositing, 60fps",
      },
      {
        topic: "Respecting Reduced Motion and Crafting Micro-Interactions with Cubic-Bezier Curves",
        keywords: "micro interactions, prefers reduced motion, css transitions, ui polish",
      },
    ],
    "landing-page-examples": [
      {
        topic: "Anatomy of High-Converting Developer Tool Landing Pages: Speed, Proof, and Live Sandboxes",
        keywords: "developer marketing, landing page architecture, conversion optimization, core web vitals",
      },
    ],
    templates: [
      {
        topic: "Designing Multi-Tenant SaaS Dashboard Templates with Next.js App Router and Server Components",
        keywords: "saas dashboard, nextjs templates, multi tenant, server components",
      },
    ],
    mobile: [
      {
        topic: "Mobile-First Web UX: Preventing iOS Zoom, Touch Target Sizing, and Edge Latency Optimization",
        keywords: "mobile web performance, touch targets, viewport optimization, responsive ui",
      },
    ],
    portfolio: [
      {
        topic: "Building an Engineering Portfolio That Converts: Dynamic CMS, Edge CDN, and On-Chain Storage",
        keywords: "developer portfolio, edge cdn, dynamic cms, technical branding",
      },
    ],
    rust: [
      {
        topic: "Accelerating WebAssembly with Rust: Zero-Cost Abstractions and Memory Safety in the Browser",
        keywords: "rust wasm, webassembly, memory safety, browser performance, rust bindings",
      },
    ],
    "go-microservices": [
      {
        topic: "High-Throughput Microservices in Go: Concurrency Patterns, Channels, and Memory Optimization",
        keywords: "golang microservices, goroutines, concurrency patterns, memory profiling, grpc",
      },
    ],
  }

  // 2. Try unused curated topic first (with similarity check)
  const list = TOPIC_REGISTRY[categorySlug] || []
  for (const item of list) {
    if (!isTopicTooSimilar(item.topic, existingTitlesList)) {
      return item
    }
  }

  // 3. Autonomous Real-time DeepSeek Topic Generation (Infinite High-CPM Ideation)
  const deepseekKey = process.env.DEEPSEEK_API_KEY?.trim()
  if (deepseekKey && deepseekKey.length > 0) {
    try {
      const response = await fetch("https://api.deepseek.com/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${deepseekKey}`,
        },
        body: JSON.stringify({
          model: process.env.DEEPSEEK_MODEL || "deepseek-flash",
          messages: [
            {
              role: "system",
              content:
                "You are an elite developer advocate and SEO strategist specializing in high-CPM technical content ($20-$50 RPM on developer ad networks). Return strictly valid JSON.",
            },
            {
              role: "user",
              content: `Generate a novel, high-converting, trending technical blog topic strictly for category: "${categorySlug}".
Focus on high commercial intent: enterprise architectures, cost reduction, benchmarks, latency optimization, or architecture comparisons.
CRITICAL: Do NOT duplicate, collide with, or reuse the same primary technology, angle, or phrasing (such as "Economics 2026") from ANY of these recent post titles: ${JSON.stringify(
                existingTitlesList.slice(0, 20)
              )}.
Return JSON matching: { "topic": "Compelling Title", "keywords": "comma, separated, high, cpm, keywords" }`,
            },
          ],
          response_format: { type: "json_object" },
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const rawContent = data.choices?.[0]?.message?.content
        if (rawContent) {
          const parsed = JSON.parse(rawContent)
          if (
            parsed.topic &&
            parsed.keywords &&
            !isTopicTooSimilar(String(parsed.topic), existingTitlesList)
          ) {
            return {
              topic: String(parsed.topic).trim(),
              keywords: String(parsed.keywords).trim(),
            }
          }
        }
      }
    } catch (ideationErr) {
      console.warn("[Topic Ideation] Dynamic DeepSeek ideation fallback:", ideationErr)
    }
  }

  // 4. Fallback dynamic topic if offline
  const timestamp = new Date().getFullYear()
  return {
    topic: `Production ${categorySlug.replace(/-/g, " ")} Patterns & Benchmarks (${timestamp})`,
    keywords: `${categorySlug}, distributed systems, performance optimization, best practices`,
  }
}

/**
 * Dispatches the AI generation job.
 * If UPSTASH_BOX_API_KEY is present, runs inside an isolated Upstash Box sandbox
 * to offload CPU and memory from the server.
 * Otherwise, falls back to direct OpenAI API using process.env.OPENAI_API_KEY.
 */
export async function executeAiArticleGeneration(params: {
  topic: string
  category: string
  keywords?: string
  tone?: string
  sourceAttribution?: boolean
}): Promise<GeneratedBlogData> {
  const { systemPrompt, userPrompt } = await buildPrompts(params)

  // 1. Check if Upstash Box is configured
  const upstashBoxKey = process.env.UPSTASH_BOX_API_KEY
  if (upstashBoxKey && upstashBoxKey.trim().length > 0) {
    try {
      console.log("Dispatching AI article generation to Upstash Box sandbox...")
      const { Box, Agent } = await import("@upstash/box")

      const box = await Box.create({
        apiKey: upstashBoxKey,
        runtime: "node",
        agent: {
          harness: Agent.ClaudeCode,
          model: "anthropic/claude-opus-5-5",
        },
      })

      try {
        const fullPrompt = `${systemPrompt}\n\n${userPrompt}\n\nReturn strictly valid JSON matching the schema.`
        const run = await box.agent.run({
          prompt: fullPrompt,
          responseSchema: BlogSchema as unknown as Parameters<typeof box.agent.run>[0]["responseSchema"],
        })

        if (run && run.result) {
          console.log("Successfully generated article via Upstash Box sandbox!")
          return run.result as GeneratedBlogData
        }
      } finally {
        await box.delete().catch((e) => console.warn("Error deleting box:", e))
      }
    } catch (boxError) {
      console.warn("Upstash Box execution failed or skipped, falling back to OpenAI:", boxError)
    }
  }

  // 2. Direct LLM Execution (DeepSeek or OpenAI)
  const deepseekKey = process.env.DEEPSEEK_API_KEY?.trim()
  const openaiKey = process.env.OPENAI_API_KEY?.trim()

  const useDeepSeek = Boolean(deepseekKey && deepseekKey.length > 0)
  const apiKey = useDeepSeek ? deepseekKey : openaiKey

  if (!apiKey || apiKey.length === 0) {
    throw new Error(
      "Neither DEEPSEEK_API_KEY nor OPENAI_API_KEY is configured in .env. Please set one of them to generate articles."
    )
  }

  const endpoint = useDeepSeek
    ? "https://api.deepseek.com/chat/completions"
    : "https://api.openai.com/v1/chat/completions"

  const model = useDeepSeek
    ? (process.env.DEEPSEEK_MODEL || "deepseek-flash")
    : (process.env.OPENAI_MODEL || "gpt-4o-mini")

  const providerName = useDeepSeek ? "DeepSeek" : "OpenAI"

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    }),
  })

  if (!response.ok) {
    const errText = await response.text()
    throw new Error(`${providerName} API returned status ${response.status}: ${errText}`)
  }

  const data = await response.json()
  const content = data.choices?.[0]?.message?.content
  if (!content) {
    throw new Error(`No content received from ${providerName} completion`)
  }

  const parsed = JSON.parse(content)
  return parsed as GeneratedBlogData
}
