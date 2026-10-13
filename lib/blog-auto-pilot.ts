import {
  getBlogSettings,
  updateBlogSettings,
  createPostAdmin,
  getAllCategoriesAdmin,
  type Post,
  type Category,
} from "@/lib/blog-db"

// Curated rotating modern topics across categories for high-value technical articles
const ROTATING_TOPIC_BANK = [
  {
    topic: "Building Resilient Event-Driven Architectures with Postgres and Serverless Queues",
    categorySlug: "system-architecture",
    keywords: "postgres, event streaming, qstash, serverless architecture, message queues",
  },
  {
    topic: "Next.js 16 App Router Performance Patterns: Server Actions, Streaming & Turbopack Deep Dive",
    categorySlug: "nextjs",
    keywords: "nextjs 16, app router, turbopack, server actions, core web vitals",
  },
  {
    topic: "React 19 in Production: Mastering useActionState, useOptimistic, and Server Components",
    categorySlug: "react",
    keywords: "react 19, useActionState, useOptimistic, server components, hooks",
  },
  {
    topic: "Autonomous AI Agent Workflows: Building Multi-Step Reasoning Engines with Structured Outputs",
    categorySlug: "ai-agents",
    keywords: "ai agents, llm orchestration, openai api, databricks, autonomous workflows",
  },
  {
    topic: "High-Throughput Microservices in Go: Concurrency Patterns, Channels, and Memory Optimization",
    categorySlug: "go-microservices",
    keywords: "golang, microservices, goroutines, concurrency, memory profiling",
  },
  {
    topic: "Accelerating WebAssembly with Rust: Zero-Cost Abstractions and Memory Safety in the Browser",
    categorySlug: "rust",
    keywords: "rust, wasm, webassembly, memory safety, browser performance",
  },
  {
    topic: "Designing State-of-the-Art Micro-Interactions and Spring Physics with Modern CSS and Motion",
    categorySlug: "animation",
    keywords: "spring animations, tailwind css v4, motion design, ui micro-interactions",
  },
  {
    topic: "Full-Stack Database Optimization in 2026: 3NF Relational Integrity, Indexing, and Pooled Connections",
    categorySlug: "system-architecture",
    keywords: "database indexing, neon lakebase, 3nf normalization, postgres connection pooling",
  },
  {
    topic: "Optimizing Interaction to Next Paint (INP) and LCP for Modern Single Page Applications",
    categorySlug: "web-performance",
    keywords: "web vitals, inp optimization, lcp debugging, dom render performance",
  },
  {
    topic: "Crafting Accessible and Composable Design Systems with Tailwind CSS v4 and Semantic Radix Tokens",
    categorySlug: "ui-frameworks",
    keywords: "design systems, tailwind css v4, semantic tokens, accessible ui primitives",
  },
]

export function calculateNextRunDate(interval: string = "24h"): Date {
  const now = new Date()
  switch (interval) {
    case "6h":
      return new Date(now.getTime() + 6 * 60 * 60 * 1000)
    case "12h":
      return new Date(now.getTime() + 12 * 60 * 60 * 1000)
    case "24h":
      return new Date(now.getTime() + 24 * 60 * 60 * 1000)
    case "48h":
      return new Date(now.getTime() + 48 * 60 * 60 * 1000)
    case "7d":
      return new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    default:
      return new Date(now.getTime() + 24 * 60 * 60 * 1000)
  }
}

/**
 * Executes a single autonomous blog publishing cycle.
 * @param force If true, bypasses the next_run_at timestamp cooldown check.
 */
export async function executeAutoPilotPublish(
  force: boolean = false
): Promise<{ success: boolean; post?: Post; error?: string }> {
  const settings = await getBlogSettings()

  // 1. Validation checks
  if (!settings.auto_mode && !force) {
    return { success: false, error: "Auto-Pilot mode is currently disabled in settings" }
  }

  if (settings.auto_publish_status === "running") {
    return { success: false, error: "An Auto-Pilot generation task is already actively running" }
  }

  if (!force && settings.next_run_at) {
    const nextRun = new Date(settings.next_run_at).getTime()
    const now = Date.now()
    if (nextRun > now) {
      const remainingMinutes = Math.ceil((nextRun - now) / (60 * 1000))
      return {
        success: false,
        error: `Auto-Pilot is scheduled for later. Next run in ${remainingMinutes} minutes.`,
      }
    }
  }

  // 2. Mark state as running
  await updateBlogSettings({
    auto_publish_status: "running",
    last_error_message: null,
  })

  try {
    const categories: Category[] = await getAllCategoriesAdmin()
    if (!categories || categories.length === 0) {
      throw new Error("No categories found in database. Seed categories first.")
    }

    // 3. Select Category & Topic
    let targetCategory: Category
    if (settings.target_category_id) {
      targetCategory =
        categories.find((c: Category) => c.id === settings.target_category_id) || categories[0]
    } else {
      // Pick a topic from bank that rotates
      const itemIndex = (settings.total_auto_published || 0) % ROTATING_TOPIC_BANK.length
      const bankItem = ROTATING_TOPIC_BANK[itemIndex]
      targetCategory =
        categories.find((c: Category) => c.slug === bankItem.categorySlug) || categories[0]
    }

    const itemIndex = (settings.total_auto_published || 0) % ROTATING_TOPIC_BANK.length
    const topicIdea = ROTATING_TOPIC_BANK[itemIndex]

    // 4. Call AI to write the complete article with source attributions
    const apiKey =
      process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith("sk-proj-")
        ? process.env.OPENAI_API_KEY
        : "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"

    const systemPrompt = `You are a distinguished Principal Software Engineer and Technical Author.
You write authoritative, engaging, high-ranking SEO technical blog articles.
Every article you create must be comprehensive (at least 750 to 1200 words), highly readable, and structured with:
- Catchy H2 and H3 markdown sections
- Clear architectural explanations and real-world trade-offs
- Beautifully formatted syntax-highlighted code snippets
- Practical production advice
- A dedicated "## Sources & Technical References" section at the end with real, authoritative technical documentation links (e.g. Next.js Docs, React RFCs, MDN Web Docs, Postgres Documentation, IEEE/ACM specs).

You output ONLY a strict JSON object with this schema:
{
  "title": "Compelling Title",
  "slug": "unique-kebab-case-slug",
  "excerpt": "A sharp, engaging 2-sentence hook explaining what readers will learn.",
  "content": "Full markdown content with sections, code blocks, and Sources & References.",
  "reading_time_minutes": 6,
  "seo_title": "SEO Title under 60 chars",
  "seo_description": "Meta description between 140-160 chars",
  "seo_keywords": "comma, separated, keywords",
  "pexels_query": "3-4 word keyword query for finding a stunning landscape photo on Pexels (e.g. 'code terminal glowing screen' or 'cloud server datacenter')",
  "tags": ["Tag1", "Tag2", "Tag3"]
}`

    const userPrompt = `Write a production-ready, master-class technical article on:
Topic: "${topicIdea.topic}"
Category: "${targetCategory.name}"
Target Keywords: "${topicIdea.keywords}"
Source Attribution: ${settings.source_attribution ? "Include comprehensive official sources and technical references section." : "Standard references."}`

    const aiRes = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-6-luna",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        response_format: { type: "json_object" },
      }),
    })

    if (!aiRes.ok) {
      const errText = await aiRes.text()
      throw new Error(`OpenAI API error (${aiRes.status}): ${errText}`)
    }

    const aiData = await aiRes.json()
    const contentText = aiData.choices?.[0]?.message?.content
    if (!contentText) {
      throw new Error("No content received from AI generator")
    }

    const generated = JSON.parse(contentText)

    // Ensure slug uniqueness by appending short timestamp if needed
    const cleanSlug = `${generated.slug.replace(/[^a-z0-9-]/g, "")}-${Date.now().toString().slice(-4)}`

    // 5. Select high-resolution cover photo from Pexels
    let coverImage =
      "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    let coverAlt = generated.title
    let coverCredit = "Photo from Pexels"

    const pexelsKey = process.env.PEXELS_API_KEY
    if (pexelsKey) {
      try {
        const query = encodeURIComponent(
          generated.pexels_query || targetCategory.name || "software engineering"
        )
        const pexelsRes = await fetch(
          `https://api.pexels.com/v1/search?query=${query}&orientation=landscape&per_page=5`,
          {
            headers: { Authorization: pexelsKey },
          }
        )

        if (pexelsRes.ok) {
          const pexData = await pexelsRes.json()
          if (pexData.photos && pexData.photos.length > 0) {
            const chosen = pexData.photos[0]
            coverImage = chosen.src?.large2x || chosen.src?.large || coverImage
            coverAlt = chosen.alt || generated.title
            coverCredit = `Photo by ${chosen.photographer} on Pexels`
          }
        }
      } catch (pexErr) {
        console.warn("Pexels fetch warning:", pexErr)
      }
    }

    // 6. Create post in database
    const newPost = await createPostAdmin({
      title: generated.title,
      slug: cleanSlug,
      excerpt: generated.excerpt,
      content: generated.content,
      cover_image: coverImage,
      cover_image_alt: coverAlt,
      cover_image_credit: coverCredit,
      category_id: targetCategory.id,
      published: true,
      featured: false,
      reading_time_minutes: generated.reading_time_minutes || 6,
      seo_title: generated.seo_title || generated.title,
      seo_description: generated.seo_description || generated.excerpt,
      seo_keywords: generated.seo_keywords || topicIdea.keywords,
    })

    // 7. Calculate next run time
    const nextRunDate = calculateNextRunDate(settings.cron_interval || "24h")

    // 8. Update settings with success
    await updateBlogSettings({
      auto_publish_status: "success",
      last_run_at: new Date().toISOString(),
      next_run_at: nextRunDate.toISOString(),
      last_post_id: newPost.id,
      total_auto_published: (settings.total_auto_published || 0) + 1,
      last_error_message: null,
    })

    return { success: true, post: newPost }
  } catch (error: any) {
    console.error("Auto-Pilot generation error:", error)
    await updateBlogSettings({
      auto_publish_status: "error",
      last_error_message: error.message || "Unknown error during autonomous generation",
    })
    return { success: false, error: error.message }
  }
}
