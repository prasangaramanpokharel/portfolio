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
      headers: { "User-Agent": "Portfolio-LinkedIn-Publisher/1.0" },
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
    const ugcPayload: any = {
      author: authorUrn,
      lifecycleState: "PUBLISHED",
      specificContent: {
        "com.linkedin.ugc.ShareContent": {
          shareCommentary: {
            text: commentary,
          },
          shareMediaCategory: mediaAssetUrn
            ? "IMAGE"
            : options.coverImageUrl
            ? "ARTICLE"
            : "NONE",
        },
      },
      visibility: {
        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
      },
    }

    if (mediaAssetUrn) {
      // True Rich Media Image Post: renders full-bleed high-res image directly in the LinkedIn feed
      ugcPayload.specificContent["com.linkedin.ugc.ShareContent"].media = [
        {
          status: "READY",
          description: { text: options.excerpt || options.title },
          media: mediaAssetUrn,
          title: { text: options.title },
        },
      ]
    } else if (options.coverImageUrl) {
      // Graceful fallback to Article link preview card if image binary upload fails
      ugcPayload.specificContent["com.linkedin.ugc.ShareContent"].media = [
        {
          status: "READY",
          description: { text: options.excerpt || options.title },
          originalUrl: articleUrl,
          title: { text: options.title },
          thumbnails: [{ url: absoluteImageUrl || options.coverImageUrl }],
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
      console.log(`✅ [LinkedIn] Post published successfully with full media! ID: ${postId}`)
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
