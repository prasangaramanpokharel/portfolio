import {
  getBlogSettings,
  updateBlogSettings,
  createPostAdmin,
  getAllCategoriesAdmin,
  getAllPostsAdmin,
  type Post,
  type Category,
} from "@/lib/blog-db"
import {
  getDynamicTopicForCategory,
  executeAiArticleGeneration,
} from "@/lib/blog-prompt-loader"
import { notifyGoogleIndex } from "@/lib/google-indexing"
import { generateCometImage } from "@/lib/comet-image"
import { buildFormalEditorialPrompt } from "@/lib/image-prompt-engine"
import { publishToLinkedIn } from "@/lib/linkedin-publisher"

export function calculateNextRunDate(interval: string = "24h"): Date {
  const now = new Date()
  switch (interval) {
    case "3h":
      return new Date(now.getTime() + 3 * 60 * 60 * 1000)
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
 * Dynamically loads prompt from public/prompt/blogCreate.md,
 * selects non-repeating topics, queries Pexels for attribution,
 * and updates Neon Postgres 3NF tables.
 *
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

  // Auto-recover stale running lock (older than 3 minutes)
  if (settings.auto_publish_status === "running") {
    const lastUpdated = settings.updated_at ? new Date(settings.updated_at).getTime() : 0
    const isStale = Date.now() - lastUpdated > 3 * 60 * 1000
    if (!isStale && !force) {
      return { success: false, error: "An Auto-Pilot generation task is already actively running" }
    }
  }

  if (!force && settings.next_run_at) {
    const nextRun = new Date(settings.next_run_at).getTime()
    const now = Date.now()
    // 5-minute grace window for clock drift between QStash and database
    if (nextRun - now > 5 * 60 * 1000) {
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

    // 3. Dynamically Select Target Category (avoiding recent repeats)
    const recentPosts = await getAllPostsAdmin()
    const recentCatIds = new Set(
      recentPosts
        .slice(0, Math.min(3, Math.max(1, categories.length - 1)))
        .map((p) => p.category_id)
    )

    let targetCategory: Category
    if (settings.target_category_id) {
      targetCategory =
        categories.find((c: Category) => c.id === settings.target_category_id) || categories[0]
    } else {
      // Pick least-recently-used category that was not used in the last 3 posts
      const nonRecent = categories.filter((c) => !recentCatIds.has(c.id))
      const pool = nonRecent.length > 0 ? nonRecent : categories
      const lastUsedAt = new Map<number, number>()
      for (const p of recentPosts) {
        if (!lastUsedAt.has(p.category_id)) {
          lastUsedAt.set(p.category_id, new Date(p.created_at).getTime())
        }
      }
      const sortedPool = [...pool].sort(
        (a, b) => (lastUsedAt.get(a.id) ?? 0) - (lastUsedAt.get(b.id) ?? 0)
      )
      targetCategory = sortedPool[0] || categories[0]
    }

    // 4. Dynamically Select Non-Repeating Topic
    const dynamicTopic = await getDynamicTopicForCategory(targetCategory.slug)

    // 5. Generate Article via Upstash Box sandbox or OpenAI
    // Prompts are loaded dynamically from public/prompt/blogCreate.md
    const generated = await executeAiArticleGeneration({
      topic: dynamicTopic.topic,
      category: targetCategory.name,
      keywords: dynamicTopic.keywords,
      tone: "authoritative, technical, and educational",
      sourceAttribution: settings.source_attribution,
    })

    // Ensure unique slug by appending short timestamp if needed
    const cleanSlug = `${generated.slug.replace(/[^a-z0-9-]/g, "")}-${Date.now().toString().slice(-4)}`

    // 6. Select high-resolution cover photo: Qwen 3.0 via CometAPI with Pexels fallback
    let coverImage =
      "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    let coverAlt = generated.title
    let coverCredit = "Photo from Pexels"

    // Primary: Generate bespoke, topic-exact illustration via CometAPI Qwen-Image-3.0 ($0.024)
    if (process.env.COMET_API || process.env.COMETAPI_API_KEY) {
      console.log(`[Auto-Pilot] Formulating formal editorial prompt for: "${generated.title}"`)
      try {
        const imagePrompt = buildFormalEditorialPrompt({
          title: generated.title,
          category: targetCategory.name,
          keywords: dynamicTopic.keywords,
        })
        console.log(`[Auto-Pilot] Master editorial prompt:\n${imagePrompt}`)
        const aiImageUrl = await generateCometImage({
          prompt: imagePrompt,
          model: "qwen-image-3.0",
          size: "1024x1024",
          timeoutMs: 150000,
        })
        if (aiImageUrl) {
          coverImage = aiImageUrl
          coverAlt = generated.title
          coverCredit = "AI Generated with Qwen 3.0 via CometAPI"
          console.log(`[Auto-Pilot] ✅ Successfully acquired AI cover image: ${coverImage}`)
        } else {
          console.warn("[Auto-Pilot] ⚠️ AI image generation returned empty URL. Falling back to Pexels...")
        }
      } catch (cometErr) {
        console.warn("[Auto-Pilot] CometAPI Qwen attempt fallback to Pexels:", cometErr)
      }
    }

    // Secondary / Fallback: If AI generation was not used, fetch Pexels with randomized selection
    const pexelsKey = process.env.PEXELS_API_KEY
    if (pexelsKey && coverCredit !== "AI Generated with Qwen 3.0 via CometAPI") {
      try {
        const query = encodeURIComponent(
          generated.pexels_query || targetCategory.name || "software engineering"
        )
        const pexelsRes = await fetch(
          `https://api.pexels.com/v1/search?query=${query}&orientation=landscape&per_page=15`,
          {
            headers: { Authorization: pexelsKey },
          }
        )

        if (pexelsRes.ok) {
          const pexData = await pexelsRes.json()
          if (pexData.photos && pexData.photos.length > 0) {
            // Pick randomly from the top pool to avoid identical repetitive covers
            const randomIndex = Math.floor(Math.random() * Math.min(pexData.photos.length, 10))
            const chosen = pexData.photos[randomIndex] || pexData.photos[0]
            coverImage = chosen.src?.large2x || chosen.src?.large || coverImage
            coverAlt = chosen.alt || generated.title
            coverCredit = `Photo by ${chosen.photographer} on Pexels`
          }
        }
      } catch (pexErr) {
        console.warn("Pexels fetch warning:", pexErr)
      }
    }

    // 7. Create post in Neon Postgres 3NF tables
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
      seo_keywords: generated.seo_keywords || dynamicTopic.keywords,
    })

    // Instant Google Search Console Indexing Ping
    const postUrl = `https://prasangapokharel.com.np/blog/${cleanSlug}`
    notifyGoogleIndex(postUrl).catch((indexErr) =>
      console.warn("[Auto-Pilot] Google Indexing notification error:", indexErr)
    )

    // Instant LinkedIn Auto-Publish (controlled by settings.linkedin_auto_post)
    if (settings.linkedin_auto_post !== false) {
      try {
        console.log(`[Auto-Pilot] Broadcasting post "${generated.title}" to LinkedIn with native image...`)
        const liRes = await publishToLinkedIn({
          title: generated.title,
          excerpt: generated.excerpt,
          slug: cleanSlug,
          coverImageUrl: coverImage,
          category: targetCategory.name,
          tags: generated.tags || [],
          content: generated.content,
        })
        if (liRes.success) {
          console.log(`[Auto-Pilot] ✅ LinkedIn post published successfully! UGC ID: ${liRes.postId}`)
        } else {
          console.warn(`[Auto-Pilot] ⚠️ LinkedIn post skipped or failed: ${liRes.error}`)
        }
      } catch (linkedInErr) {
        console.warn("[Auto-Pilot] LinkedIn notification error:", linkedInErr)
      }
    } else {
      console.log(`[Auto-Pilot] LinkedIn Auto-Post is OFF — published "${generated.title}" to blog only.`)
    }

    // 8. Calculate next run interval
    const nextRunDate = calculateNextRunDate(settings.cron_interval || "24h")

    // 9. Update settings with success telemetry
    await updateBlogSettings({
      auto_publish_status: "success",
      last_run_at: new Date().toISOString(),
      next_run_at: nextRunDate.toISOString(),
      last_post_id: newPost.id,
      total_auto_published: (settings.total_auto_published || 0) + 1,
      last_error_message: null,
    })

    return { success: true, post: newPost }
  } catch (error: unknown) {
    console.error("Auto-Pilot generation error:", error)
    const message = error instanceof Error ? error.message : "Unknown error during autonomous generation"
    await updateBlogSettings({
      auto_publish_status: "error",
      last_error_message: message,
    })
    return { success: false, error: message }
  }
}
