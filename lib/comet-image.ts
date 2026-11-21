/**
 * CometAPI AI Image Generation Module
 * 
 * Uses Qwen-Image-3.0 via CometAPI (costing ~$0.024 per generation, 40% cheaper than FLUX)
 * to produce high-resolution, lossless PNG editorial illustrations for blog articles.
 */

export interface CometImageOptions {
  prompt: string
  model?: "qwen-image-3.0" | "flux-2-flex"
  size?: "1024x1024" | "1024x576"
  timeoutMs?: number
}

/**
 * Generates an editorial tech article cover image using CometAPI.
 * Defaults to `qwen-image-3.0` for cost-efficiency ($0.024) and high visual fidelity.
 * 
 * Returns the CloudFront image URL on success, or null on error/timeout.
 */
export async function generateCometImage(
  options: CometImageOptions | string
): Promise<string | null> {
  const prompt = typeof options === "string" ? options : options.prompt
  const model = (typeof options === "object" && options.model) || "qwen-image-3.0"
  const size = (typeof options === "object" && options.size) || "1024x1024"
  const timeoutMs = (typeof options === "object" && options.timeoutMs) || 180000

  const apiKey = process.env.COMET_API || process.env.COMETAPI_API_KEY
  if (!apiKey) {
    console.warn("⚠️ CometAPI key missing (COMET_API or COMETAPI_API_KEY). Skipping AI generation.")
    return null
  }

  try {
    // 1. Primary: Qwen-Image-3.0 via standard /v1/images/generations endpoint ($0.024 / call)
    if (model === "qwen-image-3.0") {
      const url = "https://api.cometapi.com/v1/images/generations"
      console.log(`[CometAPI] Dispatching image generation to Qwen-Image-3.0 ($0.024)...`)

      const controller = new AbortController()
      const timer = setTimeout(() => controller.abort(), timeoutMs)

      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen-image-3.0",
          prompt,
          size,
          n: 1,
        }),
        signal: controller.signal,
      }).finally(() => clearTimeout(timer))

      if (!response.ok) {
        const errText = await response.text()
        console.warn(`[CometAPI] Qwen-Image-3.0 request failed (${response.status}):`, errText)
        return null
      }

      const json = await response.json()
      if (json.data && json.data.length > 0 && json.data[0].url) {
        const rawImageUrl = json.data[0].url
        console.log(`✅ [CometAPI] Qwen-Image-3.0 successfully generated: ${rawImageUrl}`)

        // Automatically persist to on-chain ICPay Bucket (ICBucket)
        try {
          const { persistUrlToBucket } = await import("@/lib/icpay-bucket")
          const filename = `qwen-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.png`
          const saved = await persistUrlToBucket(rawImageUrl, `/blog/covers/${filename}`)
          if (saved.success) {
            console.log(`✅ [ICBucket] Persisted Qwen AI image to ICBucket: ${saved.url}`)
            return saved.url
          }
        } catch (bucketErr) {
          console.warn("[ICBucket] Could not persist Qwen image, falling back to raw URL:", bucketErr)
        }

        return rawImageUrl
      }

      console.warn("[CometAPI] Qwen-Image-3.0 returned no image URL in payload:", json)
      return null
    }

    // 2. Secondary: FLUX 2 via /flux/v1/flux-2-flex ($0.040 / call)
    const fluxUrl = "https://api.cometapi.com/flux/v1/flux-2-flex"
    const sanitizedPrompt = prompt
      .replace(/\b(Google|Apple|Binance|OpenAI|Microsoft|Amazon)\b/gi, "Enterprise Cloud")
      .trim()

    const submitRes = await fetch(fluxUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: sanitizedPrompt,
        width: 1024,
        height: 576,
        safety_tolerance: 2,
      }),
    })

    if (!submitRes.ok) {
      console.warn(`[CometAPI] FLUX submission failed (${submitRes.status})`)
      return null
    }

    const submitData = await submitRes.json()
    const taskId = submitData.id || submitData.task_id
    if (!taskId) return null

    const handleFluxResult = async (sampleUrl: string) => {
      try {
        const { persistUrlToBucket } = await import("@/lib/icpay-bucket")
        const filename = `flux-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.png`
        const saved = await persistUrlToBucket(sampleUrl, `/blog/covers/${filename}`)
        if (saved.success) {
          console.log(`✅ [ICBucket] Persisted FLUX AI image to ICBucket: ${saved.url}`)
          return saved.url
        }
      } catch (err) {
        console.warn("[ICBucket] Could not persist FLUX image, falling back to raw sample:", err)
      }
      return sampleUrl
    }

    if (submitData.result?.sample || submitData.sample) {
      return await handleFluxResult(submitData.result?.sample || submitData.sample)
    }

    const pollUrl = submitData.polling_url || `https://api.cometapi.com/flux/v1/get_result?id=${taskId}`
    const start = Date.now()

    while (Date.now() - start < 60000) {
      await new Promise((r) => setTimeout(r, 2500))
      const pollRes = await fetch(pollUrl, {
        headers: { Authorization: `Bearer ${apiKey}` },
      })
      if (!pollRes.ok) continue
      const pollData = await pollRes.json()
      if (pollData.status === "Ready") {
        const sample = pollData.result?.sample || pollData.sample
        return await handleFluxResult(sample)
      } else if (pollData.status === "Request Moderated" || pollData.status === "Error") {
        return null
      }
    }

    return null
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error("[CometAPI] Image generation exception:", message)
    return null
  }
}

// Backward-compatible alias
export const generateCometFluxImage = generateCometImage
