import { Client, type Schedule } from "@upstash/qstash"

export function intervalToCron(interval: string): string {
  switch (interval) {
    case "3h":
      return "0 */3 * * *"
    case "6h":
      return "0 */6 * * *"
    case "12h":
      return "0 */12 * * *"
    case "24h":
      return "0 0 * * *"
    case "48h":
      return "0 0 */2 * *"
    case "7d":
      return "0 0 * * 0"
    default:
      return "0 */3 * * *"
  }
}

export function getQStashClient(): Client | null {
  const token = process.env.QSTASH_TOKEN
  if (!token) return null
  return new Client({ token })
}

export function getAutoPublishWebhookUrl(): string {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://prasangapokharel.com.np"
  return `${baseUrl.replace(/\/$/, "")}/api/blog/cron/auto-publish`
}

/**
 * Synchronizes the Upstash QStash schedule to match the user's auto_mode and cron_interval settings.
 */
export async function syncQStashSchedule(
  autoMode: boolean,
  interval: string = "3h"
): Promise<{ success: boolean; scheduleId?: string; error?: string }> {
  try {
    const client = getQStashClient()
    if (!client) {
      return { success: false, error: "QSTASH_TOKEN is not configured" }
    }

    const destination = getAutoPublishWebhookUrl()
    const targetCron = intervalToCron(interval)
    const adminSecret = process.env.ADMIN_SESSION_SECRET || ""

    // 1. Fetch active schedules from Upstash
    const schedules: Schedule[] = await client.schedules.list()
    const matching = schedules.filter((s) => s.destination === destination)

    // 2. If autoMode is disabled, pause or delete any active schedules
    if (!autoMode) {
      for (const s of matching) {
        await client.schedules.delete(s.scheduleId)
      }
      return { success: true }
    }

    // 3. If autoMode is enabled, check if an existing schedule matches
    const exactMatch = matching.find((s) => s.cron === targetCron)

    if (exactMatch) {
      // If paused, resume it
      if (exactMatch.isPaused) {
        await client.schedules.resume({ schedule: exactMatch.scheduleId })
      }
      // Remove any duplicate schedules that may have different crons
      for (const s of matching) {
        if (s.scheduleId !== exactMatch.scheduleId) {
          await client.schedules.delete(s.scheduleId)
        }
      }
      return { success: true, scheduleId: exactMatch.scheduleId }
    }

    // Delete outdated schedules for this destination before creating the new one
    for (const s of matching) {
      await client.schedules.delete(s.scheduleId)
    }

    // 4. Create the new Upstash QStash recurring schedule
    const created = await client.schedules.create({
      destination,
      cron: targetCron,
      headers: {
        Authorization: `Bearer ${adminSecret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        source: "upstash-cron",
        interval,
      }),
      retries: 3,
    })

    return { success: true, scheduleId: created.scheduleId }
  } catch (error: unknown) {
    console.error("syncQStashSchedule error:", error)
    const message = error instanceof Error ? error.message : "Failed to sync QStash schedule"
    return { success: false, error: message }
  }
}

/**
 * Returns current Upstash QStash schedule details for the auto-publish webhook.
 */
export async function getQStashScheduleStatus(): Promise<{
  active: boolean
  scheduleId?: string
  cron?: string
  nextScheduleTime?: number
  isPaused?: boolean
}> {
  try {
    const client = getQStashClient()
    if (!client) return { active: false }

    const destination = getAutoPublishWebhookUrl()
    const schedules: Schedule[] = await client.schedules.list()
    const match = schedules.find((s) => s.destination === destination)

    if (!match) return { active: false }

    return {
      active: !match.isPaused,
      scheduleId: match.scheduleId,
      cron: match.cron,
      nextScheduleTime: match.nextScheduleTime,
      isPaused: match.isPaused,
    }
  } catch {
    return { active: false }
  }
}
