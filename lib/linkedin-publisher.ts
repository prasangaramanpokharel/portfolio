/**
 * LinkedIn Auto-Publisher Module
 * 
 * Complies with the official LinkedIn REST Posts API (2024 / 2025 specification)
 * and legacy UGC Posts API for publishing high-engagement engineering updates.
 */

export interface LinkedInPublishOptions {
  title: string
  excerpt: string
  slug: string
  coverImageUrl?: string | null
  category?: string
  tags?: string[]
}

export interface LinkedInPublishResult {
  success: boolean
  postId?: string
  error?: string
}

/**
 * Extracts and cleans technical hashtags from post metadata.
 */
function buildHashtags(category?: string, tags?: string[]): string {
  const set = new Set<string>()
  set.add("SoftwareEngineering")
  set.add("SystemArchitecture")

  if (category) {
    const cleanCat = category.replace(/[^a-zA-Z0-9]/g, "")
    if (cleanCat) set.add(cleanCat)
  }

  if (tags && Array.isArray(tags)) {
    tags.forEach((t) => {
      const clean = t.replace(/[^a-zA-Z0-9]/g, "")
      if (clean && clean.length > 2) set.add(clean)
    })
  }

  return Array.from(set)
    .slice(0, 5)
    .map((tag) => `#${tag}`)
    .join(" ")
}

/**
 * Formats a high-engagement LinkedIn engineering post text.
 */
function formatLinkedInCommentary(options: LinkedInPublishOptions, articleUrl: string): string {
  const cleanExcerpt = options.excerpt
    ? options.excerpt.replace(/\s+/g, " ").trim()
    : "In-depth engineering benchmark and architectural breakdown."

  const hashtags = buildHashtags(options.category, options.tags)

  return [
    `🚀 ${options.title}`,
    "",
    cleanExcerpt,
    "",
    "Key architectural insights covered:",
    "• Production p99 latency & concurrency stress test analysis",
    "• High-throughput telemetry & infrastructure memory profiling",
    "• Real-world cloud deployment considerations & trade-offs",
    "",
    `📖 Read the full breakdown:`,
    articleUrl,
    "",
    hashtags,
  ].join("\n")
}

/**
 * Publishes an article update to LinkedIn using the official REST Posts API.
 */
export async function publishToLinkedIn(
  options: LinkedInPublishOptions
): Promise<LinkedInPublishResult> {
  const token = process.env.LINKEDIN_ACCESS_TOKEN
  const authorUrn =
    process.env.LINKEDIN_PERSON_URN ||
    process.env.LINKEDIN_AUTHOR_URN ||
    process.env.LINKEDIN_USER_URN ||
    process.env.LINKEDIN_ORGANIZATION_URN

  if (!token || !authorUrn) {
    console.log("[LinkedIn] Missing LINKEDIN_ACCESS_TOKEN or LINKEDIN_PERSON_URN. Skipping social share.")
    return { success: false, error: "Missing LinkedIn credentials" }
  }

  const articleUrl = `https://prasangapokharel.com.np/blog/${options.slug}`
  const commentary = formatLinkedInCommentary(options, articleUrl)

  console.log(`[LinkedIn] Dispatching auto-post for: "${options.title}" to author ${authorUrn}...`)

  try {
    // 1. Attempt Modern Versioned REST Posts API (Official Microsoft / LinkedIn Spec)
    const restPayload: any = {
      author: authorUrn,
      commentary,
      visibility: "PUBLIC",
      distribution: {
        feedDistribution: "MAIN_FEED",
        targetEntities: [],
        thirdPartyDistributionChannels: [],
      },
      lifecycleState: "PUBLISHED",
      isReshareDisabledByAuthor: false,
      content: {
        article: {
          source: articleUrl,
          title: options.title,
          description: options.excerpt || options.title,
          thumbnail: options.coverImageUrl || undefined,
        },
      },
    }

    const restResponse = await fetch("https://api.linkedin.com/rest/posts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
        "LinkedIn-Version": "202401",
      },
      body: JSON.stringify(restPayload),
    })

    if (restResponse.ok) {
      const postId = restResponse.headers.get("x-restli-id") || restResponse.headers.get("x-linkedin-id") || "published"
      console.log(`✅ [LinkedIn] Post published successfully via REST Posts API! ID: ${postId}`)
      return { success: true, postId }
    }

    const restError = await restResponse.text()
    console.warn(`[LinkedIn] REST Posts API failed (${restResponse.status}), attempting fallback to ugcPosts:`, restError)

    // 2. Secondary Fallback: Legacy UGC Posts API
    const ugcPayload: any = {
      author: authorUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: commentary,
          },
          shareMediaCategory: options.coverImageUrl ? "ARTICLE" : "NONE",
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    }

    if (options.coverImageUrl) {
      ugcPayload.specificContent["com.linkedin.ugc.ShareContent"].media = [
        {
          status: "READY",
          description: { text: options.excerpt || options.title },
          originalUrl: articleUrl,
          title: { text: options.title },
          thumbnails: [{ url: options.coverImageUrl }],
        },
      ]
    }

    const ugcResponse = await fetch("https://api.linkedin.com/v2/ugcPosts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
      },
      body: JSON.stringify(ugcPayload),
    })

    if (ugcResponse.ok) {
      const ugcJson = await ugcResponse.json()
      const postId = ugcJson.id || "published"
      console.log(`✅ [LinkedIn] Post published successfully via UGC Posts API! ID: ${postId}`)
      return { success: true, postId }
    }

    const ugcError = await ugcResponse.text()
    console.warn(`[LinkedIn] UGC Posts API failed (${ugcResponse.status}):`, ugcError)
    return { success: false, error: ugcError }
  } catch (error: any) {
    console.error("[LinkedIn] Exception while publishing post:", error)
    return { success: false, error: error.message }
  }
}
