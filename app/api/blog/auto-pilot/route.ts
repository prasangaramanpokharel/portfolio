import { NextRequest, NextResponse } from "next/server"
import { getBlogSettings, updateBlogSettings } from "@/lib/blog-db"
import { executeAutoPilotPublish, calculateNextRunDate } from "@/lib/blog-auto-pilot"
import { syncQStashSchedule, getQStashScheduleStatus } from "@/lib/upstash-scheduler"
import { checkAdminAuth } from "@/lib/admin-auth"

// Allow up to 300s for AI reasoning + Qwen/FLUX image generation without Vercel timeout
export const maxDuration = 300

export async function GET() {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const settings = await getBlogSettings()

    // Auto-recover stale 'running' status (older than 3 minutes)
    if (settings.auto_publish_status === "running") {
      const lastUpdated = settings.updated_at ? new Date(settings.updated_at).getTime() : 0
      if (Date.now() - lastUpdated > 3 * 60 * 1000) {
        await updateBlogSettings({
          auto_publish_status: "idle",
        })
        settings.auto_publish_status = "idle"
      }
    }

    // Opportunistic fallback trigger in case an external webhook failed
    if (
      settings.auto_mode &&
      settings.next_run_at &&
      new Date(settings.next_run_at).getTime() <= Date.now() &&
      settings.auto_publish_status !== "running"
    ) {
      executeAutoPilotPublish(false).catch((err) =>
        console.error("Opportunistic auto-publish error:", err)
      )
    }

    // Live Upstash QStash Schedule check
    const qstashStatus = await getQStashScheduleStatus()

    return NextResponse.json({ settings, qstashStatus })
  } catch (error: unknown) {
    console.error("GET /api/blog/auto-pilot error:", error)
    const message = error instanceof Error ? error.message : "Failed to fetch auto-pilot settings"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const body = await req.json()
    const current = await getBlogSettings()

    const autoMode = typeof body.auto_mode === "boolean" ? body.auto_mode : current.auto_mode
    const linkedinAutoPost =
      typeof body.linkedin_auto_post === "boolean"
        ? body.linkedin_auto_post
        : current.linkedin_auto_post
    const cronInterval = body.cron_interval || current.cron_interval || "3h"
    const targetCategoryId =
      body.target_category_id !== undefined ? body.target_category_id : current.target_category_id
    const sourceAttribution =
      typeof body.source_attribution === "boolean"
        ? body.source_attribution
        : current.source_attribution

    let nextRunAt = current.next_run_at

    // If enabling auto_mode and next_run_at is empty or past, initialize it
    if (autoMode) {
      if (!nextRunAt || new Date(nextRunAt).getTime() <= Date.now() || body.cron_interval) {
        nextRunAt = calculateNextRunDate(cronInterval).toISOString()
      }
    } else {
      if (current.auto_publish_status !== "running") {
        nextRunAt = null
      }
    }

    const updated = await updateBlogSettings({
      auto_mode: autoMode,
      linkedin_auto_post: linkedinAutoPost,
      cron_interval: cronInterval,
      next_run_at: nextRunAt,
      target_category_id: targetCategoryId,
      source_attribution: sourceAttribution,
    })

    // Synchronize Upstash QStash schedule in real time
    const qstashResult = await syncQStashSchedule(autoMode, cronInterval)

    return NextResponse.json({
      success: true,
      settings: updated,
      qstash: qstashResult,
    })
  } catch (error: unknown) {
    console.error("PATCH /api/blog/auto-pilot error:", error)
    const message = error instanceof Error ? error.message : "Failed to update auto-pilot settings"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}

export async function POST() {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    // Admin manual trigger: forces execution immediately
    const result = await executeAutoPilotPublish(true)

    if (!result.success) {
      return NextResponse.json({ success: false, error: result.error }, { status: 400 })
    }

    const settings = await getBlogSettings()
    return NextResponse.json({
      success: true,
      message: "Autonomous blog post published successfully!",
      post: result.post,
      settings,
    })
  } catch (error: unknown) {
    console.error("POST /api/blog/auto-pilot error:", error)
    const message = error instanceof Error ? error.message : "Failed to execute auto-pilot publish"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
