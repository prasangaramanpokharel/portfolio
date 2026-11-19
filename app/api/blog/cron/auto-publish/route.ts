import { NextRequest, NextResponse } from "next/server"
import { Receiver } from "@upstash/qstash"
import { executeAutoPilotPublish } from "@/lib/blog-auto-pilot"
import { getBlogSettings } from "@/lib/blog-db"

// Allow up to 300s for AI reasoning + Qwen/FLUX image generation without Vercel timeout
export const maxDuration = 300

export async function POST(req: NextRequest) {
  try {
    const signature = req.headers.get("upstash-signature")
    const authHeader = req.headers.get("authorization")
    const bodyText = await req.text()

    // 1. Signature or Auth Verification
    const currentSigningKey = process.env.QSTASH_CURRENT_SIGNING_KEY
    const nextSigningKey = process.env.QSTASH_NEXT_SIGNING_KEY
    const adminSecret = process.env.ADMIN_SESSION_SECRET

    let isAuthorized = false

    // Check QStash signature if header present and keys configured
    if (signature && currentSigningKey && nextSigningKey) {
      try {
        const receiver = new Receiver({
          currentSigningKey,
          nextSigningKey,
        })
        const isValid = await receiver.verify({
          signature,
          body: bodyText,
        })
        if (isValid) isAuthorized = true
      } catch (sigErr) {
        console.warn("QStash signature verification failed:", sigErr)
      }
    }

    // Check Bearer token auth as alternative
    if (!isAuthorized && authHeader && adminSecret) {
      const token = authHeader.replace("Bearer ", "").trim()
      if (token === adminSecret) {
        isAuthorized = true
      }
    }

    // Also allow in dev / local environment if neither key is set or localhost
    const host = req.headers.get("host") || ""
    if (!isAuthorized && (host.includes("localhost") || host.includes("127.0.0.1"))) {
      isAuthorized = true
    }

    if (!isAuthorized) {
      return NextResponse.json(
        { error: "Unauthorized: Invalid QStash signature or authentication token" },
        { status: 401 }
      )
    }

    // 2. Check settings and run
    const { searchParams } = new URL(req.url)
    const force = searchParams.get("force") === "true"

    const settings = await getBlogSettings()
    if (!settings.auto_mode && !force) {
      return NextResponse.json({
        message: "Auto-Pilot mode is turned off. No blog published.",
        settings,
      })
    }

    // If verified via QStash signature or admin secret, allow scheduled execution
    const shouldForce = force || isAuthorized
    const result = await executeAutoPilotPublish(shouldForce)

    if (!result.success) {
      return NextResponse.json(
        { success: false, message: result.error, settings },
        { status: 200 }
      )
    }

    return NextResponse.json({
      success: true,
      message: "Auto-Pilot published article successfully via scheduled webhook",
      post: result.post,
    })
  } catch (error: unknown) {
    console.error("Cron auto-publish webhook error:", error)
    const message = error instanceof Error ? error.message : "Failed to process auto-publish webhook"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Simple health check endpoint for QStash webhook verification
  const settings = await getBlogSettings()
  return NextResponse.json({
    status: "healthy",
    endpoint: "QStash Auto-Publish Webhook",
    autoMode: settings.auto_mode,
    nextRunAt: settings.next_run_at,
    cronInterval: settings.cron_interval,
  })
}
