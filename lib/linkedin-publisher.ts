/**
 * LinkedIn Auto-Publisher Module
 * 
 * Uses official LinkedIn UGC Posts API with Digital Media Assets Upload
 * to publish full-resolution rich media image updates directly to personal feeds.
 */

export interface LinkedInPublishOptions {
  title: string
  excerpt: string
  slug: string
  coverImageUrl?: string | null
  category?: string
  categoryName?: string
  tags?: string[]
  readingTimeMinutes?: number
  takeaways?: string[]
  content?: string
  customCaption?: string
}

export interface LinkedInPublishResult {
  success: boolean
  postId?: string
  error?: string
}

type TopicCategory = "sports" | "policy" | "design" | "ai" | "engineering"

/**
 * Detects the core subject area from title, category, and tags.
 */
function detectTopic(title: string, category?: string, tags?: string[]): TopicCategory {
  const text = `${title} ${category || ""} ${(tags || []).join(" ")}`.toLowerCase()

  if (
    text.includes("vs") ||
    text.includes("patriots") ||
    text.includes("packers") ||
    text.includes("bears") ||
    text.includes("buccaneers") ||
    text.includes("cowboys") ||
    text.includes("colts") ||
    text.includes("eagles") ||
    text.includes("giants") ||
    text.includes("nfl") ||
    text.includes("football") ||
    text.includes("barcelona") ||
    text.includes("lakers") ||
    text.includes("celtics") ||
    text.includes("quarterback")
  ) {
    return "sports"
  }

  if (
    text.includes("social security") ||
    text.includes("cbo") ||
    text.includes("benefit cut") ||
    text.includes("trustee") ||
    text.includes("fiscal") ||
    text.includes("inflation") ||
    text.includes("retirement") ||
    text.includes("policy")
  ) {
    return "policy"
  }

  if (
    text.includes("design") ||
    text.includes("ui") ||
    text.includes("ux") ||
    text.includes("figma") ||
    text.includes("template") ||
    text.includes("icon") ||
    text.includes("typography") ||
    text.includes("frontend") ||
    text.includes("tools for")
  ) {
    return "design"
  }

  if (
    text.includes("ai") ||
    text.includes("agent") ||
    text.includes("llm") ||
    text.includes("nvidia") ||
    text.includes("chip") ||
    text.includes("jensen huang") ||
    text.includes("model")
  ) {
    return "ai"
  }

  return "engineering"
}

/**
 * Extracts and cleans context-relevant hashtags from post metadata.
 */
function buildHashtags(topic: TopicCategory, category?: string, tags?: string[]): string {
  const set = new Set<string>()

  if (tags && Array.isArray(tags)) {
    tags.forEach((t) => {
      const clean = t.replace(/[^a-zA-Z0-9]/g, "")
      if (clean && clean.length > 2 && clean.length < 24) set.add(clean)
    })
  }

  if (category) {
    const cleanCat = category.replace(/[^a-zA-Z0-9]/g, "")
    if (cleanCat && cleanCat.length > 2) set.add(cleanCat)
  }

  if (topic === "sports") {
    set.add("NFL")
    set.add("SportsAnalytics")
  } else if (topic === "policy") {
    set.add("SocialSecurity")
    set.add("Economy")
  } else if (topic === "design") {
    set.add("UIDesign")
    set.add("ProductDesign")
  } else if (topic === "ai") {
    set.add("ArtificialIntelligence")
    set.add("TechNews")
  } else {
    set.add("SoftwareEngineering")
    set.add("Tech")
  }

  return Array.from(set)
    .slice(0, 4)
    .map((tag) => `#${tag}`)
    .join(" ")
}

/**
 * Extracts genuine, non-templated narrative paragraphs directly from the article's content.
 * Returns only real editorial text, actual match summaries, or architectural explanations.
 */
function extractGenuineNarrative(content?: string, excerpt?: string): string[] {
  if (!content) return []

  const paragraphs = content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => {
      if (p.startsWith("#")) return false
      if (p.startsWith("|")) return false
      if (p.startsWith("---")) return false
      if (p.startsWith("```")) return false
      if (p.startsWith("- [ ]")) return false
      // Exclude short metadata or title echoes
      if (p.length < 80) return false
      return true
    })

  const selected: string[] = []
  for (const p of paragraphs) {
    const clean = p
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // Strip markdown links [label](url) -> label
      .replace(/`([^`]+)`/g, "$1") // Strip inline backticks `code` -> code
      .replace(/\*\*/g, "")
      .replace(/\*/g, "")
      .replace(/_{1,2}([^_]+)_{1,2}/g, "$1")
      .replace(/\s+/g, " ")
      .trim()
    // Skip if it duplicates the excerpt
    if (excerpt && (excerpt.includes(clean.slice(0, 40)) || clean.includes(excerpt.slice(0, 40)))) {
      continue
    }
    selected.push(clean)
    if (selected.length >= 2) break
  }

  return selected
}

/**
 * Formats a 100% genuine LinkedIn post caption where every sentence comes directly
 * from the actual article content. Eliminates all dummy templates, fake bullet lists,
 * and repetitive rocket emojis.
 */
function formatLinkedInCommentary(options: LinkedInPublishOptions, articleUrl: string): string {
  if (options.customCaption && options.customCaption.trim().length > 0) {
    return options.customCaption.trim()
  }

  const cleanTitle = options.title.trim()
  const cleanExcerpt = options.excerpt ? options.excerpt.replace(/\s+/g, " ").trim() : ""

  const effectiveCategory = options.category || options.categoryName || ""
  const topic = detectTopic(cleanTitle, effectiveCategory, options.tags)
  const hashtags = buildHashtags(topic, effectiveCategory, options.tags)

  const parts: string[] = [cleanTitle, ""]

  if (cleanExcerpt) {
    parts.push(cleanExcerpt, "")
  }

  // 1. If explicit author takeaways were supplied, include them
  if (options.takeaways && options.takeaways.length > 0) {
    options.takeaways.forEach((t) => {
      parts.push(t.startsWith("•") ? t : `• ${t}`)
    })
    parts.push("")
  } else if (options.content) {
    // 2. Otherwise extract genuine paragraphs directly from the article's real text
    const genuineNarrative = extractGenuineNarrative(options.content, cleanExcerpt)
    if (genuineNarrative.length > 0) {
      parts.push(...genuineNarrative, "")
    }
  }

  parts.push(`Read the full breakdown:`, articleUrl, "", hashtags)

  return parts.join("\n").trim()
}

/**
 * Uploads an image binary directly to LinkedIn's CDN via the Assets API.
 * Returns the digitalmediaAsset URN (e.g. urn:li:digitalmediaAsset:...) or null on error.
 */
async function uploadImageToLinkedIn(
  imageUrl: string,
  authorUrn: string,
  token: string
): Promise<string | null> {
  try {
    console.log(`[LinkedIn] Initiating media upload for image: ${imageUrl}`)

    // 1. Fetch image binary from origin
    const imgResponse = await fetch(imageUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
      },
      signal: AbortSignal.timeout(30000),
    })
    if (!imgResponse.ok) {
      console.warn(`[LinkedIn] Failed to fetch image binary from ${imageUrl} (${imgResponse.status})`)
      return null
    }

    const contentType = imgResponse.headers.get("content-type") || "image/jpeg"
    const imageArrayBuffer = await imgResponse.arrayBuffer()
    const imageBuffer = Buffer.from(imageArrayBuffer)

    // 2. Register upload with LinkedIn Assets API
    const registerResponse = await fetch("https://api.linkedin.com/v2/assets?action=registerUpload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0",
      },
      body: JSON.stringify({
        registerUploadRequest: {
          recipes: ["urn:li:digitalmediaRecipe:feedshare-image"],
          owner: authorUrn,
          serviceRelationships: [
            {
              relationshipType: "OWNER",
              identifier: "urn:li:userGeneratedContent",
            },
          ],
        },
      }),
    })

    if (!registerResponse.ok) {
      const err = await registerResponse.text()
      console.warn(`[LinkedIn] Failed to register image upload (${registerResponse.status}):`, err)
      return null
    }

    const registerData = await registerResponse.json()
    const uploadUrl =
      registerData?.value?.uploadMechanism?.[
        "com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"
      ]?.uploadUrl
    const assetUrn = registerData?.value?.asset

    if (!uploadUrl || !assetUrn) {
      console.warn("[LinkedIn] Assets API did not return uploadUrl or asset URN")
      return null
    }

    // 3. Upload raw binary to LinkedIn's media upload CDN
    const uploadResponse = await fetch(uploadUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": contentType.split(";")[0],
      },
      body: imageBuffer,
    })

    if (!uploadResponse.ok && uploadResponse.status !== 201) {
      const uploadErr = await uploadResponse.text()
      console.warn(`[LinkedIn] Binary upload to LinkedIn CDN failed (${uploadResponse.status}):`, uploadErr)
      return null
    }

    console.log(`✅ [LinkedIn] High-res image uploaded successfully! Asset URN: ${assetUrn}`)
    return assetUrn
  } catch (err) {
    console.warn("[LinkedIn] Exception while uploading image asset:", err)
    return null
  }
}

/**
 * Publishes an article update to LinkedIn with native rich media image support.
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
    // Resolve absolute image URL if a cover image is provided
    let absoluteImageUrl: string | null = null
    if (options.coverImageUrl) {
      if (options.coverImageUrl.startsWith("http")) {
        absoluteImageUrl = options.coverImageUrl
      } else {
        absoluteImageUrl = `https://prasangapokharel.com.np${options.coverImageUrl.startsWith("/") ? "" : "/"}${options.coverImageUrl}`
      }
    }

    // 1. Upload cover image as native LinkedIn media asset
    let mediaAssetUrn: string | null = null
    if (absoluteImageUrl) {
      mediaAssetUrn = await uploadImageToLinkedIn(absoluteImageUrl, authorUrn, token)
    }

    // 2. Build UGC Post payload
    interface ShareContent {
      shareCommentary: { text: string }
      shareMediaCategory: string
      media?: Record<string, unknown>[]
    }

    const shareContent: ShareContent = {
      shareCommentary: {
        text: commentary,
      },
      shareMediaCategory: mediaAssetUrn
        ? "IMAGE"
        : options.coverImageUrl
        ? "ARTICLE"
        : "NONE",
    }

    if (mediaAssetUrn) {
      // True Rich Media Image Post: renders full-bleed high-res image directly in the LinkedIn feed
      shareContent.media = [
        {
          status: "READY",
          description: { text: options.excerpt || options.title },
          media: mediaAssetUrn,
          title: { text: options.title },
        },
      ]
    } else if (options.coverImageUrl) {
      // Graceful fallback to Article link preview card if image binary upload fails
      shareContent.media = [
        {
          status: "READY",
          description: { text: options.excerpt || options.title },
          originalUrl: articleUrl,
          title: { text: options.title },
          thumbnails: [{ url: absoluteImageUrl || options.coverImageUrl }],
        },
      ]
    }

    const ugcPayload = {
      author: authorUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": shareContent,
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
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
      console.log(`✅ [LinkedIn] Post published successfully with full media! ID: ${postId}`)
      return { success: true, postId }
    }

    const ugcError = await ugcResponse.text()
    console.warn(`[LinkedIn] UGC Posts API failed (${ugcResponse.status}):`, ugcError)
    return { success: false, error: ugcError }
  } catch (error: unknown) {
    console.error("[LinkedIn] Exception while publishing post:", error)
    const message = error instanceof Error ? error.message : String(error)
    return { success: false, error: message }
  }
}
