import { NextRequest, NextResponse } from "next/server"
import { getBlogSettings, updateBlogSettings } from "@/lib/blog-db"
import { executeAutoPilotPublish, calculateNextRunDate } from "@/lib/blog-auto-pilot"

export async function GET(req: NextRequest) {
  try {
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

    // Autonomous opportunistic trigger:
    // If auto_mode is ON and the next_run_at has arrived or passed, trigger an autonomous publish cycle
    if (
      settings.auto_mode &&
      settings.next_run_at &&
      new Date(settings.next_run_at).getTime() <= Date.now() &&
      settings.auto_publish_status !== "running"
    ) {
      // Fire-and-forget in background so GET response returns immediately
      executeAutoPilotPublish(false).catch((err) =>
        console.error("Opportunistic auto-publish error:", err)
      )
    }

    return NextResponse.json({ settings })
  } catch (error: any) {
    console.error("GET /api/blog/auto-pilot error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch auto-pilot settings" },
      { status: 500 }
    )
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json()
    const current = await getBlogSettings()

    const autoMode = typeof body.auto_mode === "boolean" ? body.auto_mode : current.auto_mode
    const cronInterval = body.cron_interval || current.cron_interval || "24h"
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
      // If turning off, clear running status if it was idle
      if (current.auto_publish_status !== "running") {
        nextRunAt = null
      }
    }

    const updated = await updateBlogSettings({
      auto_mode: autoMode,
      cron_interval: cronInterval,
      next_run_at: nextRunAt,
      target_category_id: targetCategoryId,
      source_attribution: sourceAttribution,
    })

    return NextResponse.json({ success: true, settings: updated })
  } catch (error: any) {
    console.error("PATCH /api/blog/auto-pilot error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to update auto-pilot settings" },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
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
  } catch (error: any) {
    console.error("POST /api/blog/auto-pilot error:", error)
    return NextResponse.json(
      { error: error.message || "Failed to execute auto-pilot publish" },
      { status: 500 }
    )
  }
}
