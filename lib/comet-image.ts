/**
 * CometAPI FLUX Image Generation Module
 * 
 * Uses FLUX 2 via CometAPI (costing ~$0.008 per request) to produce 
 * crisp, high-resolution 16:9 editorial tech images for blog articles.
 */

export interface CometFluxOptions {
  prompt: string
  width?: number
  height?: number
  safetyTolerance?: number
  maxWaitMs?: number
}

export async function generateCometFluxImage(
  options: CometFluxOptions | string
): Promise<string | null> {
  const prompt = typeof options === "string" ? options : options.prompt
  const width = (typeof options === "object" && options.width) || 1024
  const height = (typeof options === "object" && options.height) || 576
  const safetyTolerance = (typeof options === "object" && options.safetyTolerance) || 2
  const maxWaitMs = (typeof options === "object" && options.maxWaitMs) || 60000

  const apiKey = process.env.COMET_API || process.env.COMETAPI_API_KEY
  if (!apiKey) {
    console.warn("⚠️ CometAPI key missing (COMET_API or COMETAPI_API_KEY). Skipping FLUX generation.")
    return null
  }

  try {
    const submitUrl = "https://api.cometapi.com/flux/v1/flux-2-flex"
    
    // Clean prompt of proprietary brand keywords that might trigger BFL content moderation
    const sanitizedPrompt = prompt
      .replace(/\b(Google|Apple|Binance|OpenAI|Microsoft|Amazon)\b/gi, "Enterprise Cloud")
      .trim()

    const submitRes = await fetch(submitUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt: sanitizedPrompt,
        width,
        height,
        safety_tolerance: safetyTolerance,
      }),
    })

    if (!submitRes.ok) {
      const errText = await submitRes.text()
      console.warn(`CometAPI FLUX submission failed (${submitRes.status}):`, errText)
      return null
    }

    const submitData = await submitRes.json()
    const taskId = submitData.id || submitData.task_id
    if (!taskId) {
      console.warn("No task ID in CometAPI response:", submitData)
      return null
    }

    // Direct result check
    if (submitData.result?.sample || submitData.sample) {
      return submitData.result?.sample || submitData.sample
    }

    // Polling loop
    const pollUrl = submitData.polling_url || `https://api.cometapi.com/flux/v1/get_result?id=${taskId}`
    const startTime = Date.now()

    while (Date.now() - startTime < maxWaitMs) {
      await new Promise((r) => setTimeout(r, 2500))

      const pollRes = await fetch(pollUrl, {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      })

      if (!pollRes.ok) continue

      const pollData = await pollRes.json()
      if (pollData.status === "Ready") {
        const imageUrl = pollData.result?.sample || pollData.sample
        if (imageUrl) {
          console.log(`✅ CometAPI FLUX Image Generated: ${imageUrl}`)
          return imageUrl
        }
      } else if (pollData.status === "Request Moderated" || pollData.status === "Error") {
        console.warn(`CometAPI FLUX generation stopped: ${pollData.status}`)
        return null
      }
    }

    console.warn("CometAPI FLUX generation timed out waiting for result.")
    return null
  } catch (error: any) {
    console.error("Error generating image via CometAPI FLUX:", error.message || error)
    return null
  }
}
