import { NextResponse } from "next/server"
import { getIcpdb } from "@/lib/icpdb"
import {
  bulkResetSiteSections,
  bulkToggleSiteSections,
  getAllSiteSections,
} from "@/lib/site-content"
import { checkAdminAuth } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const includeTelemetry = searchParams.get("telemetry") === "true"

    const sections = await getAllSiteSections()

    if (includeTelemetry && (await checkAdminAuth())) {
      const db = getIcpdb()
      const [health, stats, describe, certifiedRoot] = await Promise.all([
        db.health(),
        db.stats().catch(() => null),
        db.describeDatabase().catch(() => null),
        db.getCertifiedRoot("site_sections").catch(() => null),
      ])
      return NextResponse.json({
        success: true,
        sections,
        icpdb: {
          health,
          stats,
          describe,
          certifiedRoot,
          tables: describe?.tables || [],
          cacheEntries: db.cache.size(),
        },
      })
    }

    return NextResponse.json({ success: true, sections })
  } catch (error) {
    console.error("GET /api/site/sections error:", error)
    return NextResponse.json(
      { error: "Failed to load site sections" },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const action = String(body?.action || "")

    if (action === "enable_all") {
      const sections = await bulkToggleSiteSections(true)
      return NextResponse.json({ success: true, action, sections })
    }
    if (action === "disable_all") {
      const sections = await bulkToggleSiteSections(false)
      return NextResponse.json({ success: true, action, sections })
    }
    if (action === "reset_all") {
      const sections = await bulkResetSiteSections()
      return NextResponse.json({ success: true, action, sections })
    }
    if (action === "benchmark") {
      const db = getIcpdb()
      const benchmark = await db.benchmark("site_sections", "hero", {
        iterations: 5,
        l1Iterations: 100,
      })
      return NextResponse.json({ success: true, action, benchmark })
    }
    if (action === "backup") {
      const db = getIcpdb()
      const secret = process.env.ADMIN_JWT_SECRET || process.env.ICPDB_AUTH_TOKEN || "icpdb-backup"
      const backup = await db.exportEncryptedBackup(secret)
      return NextResponse.json({ success: true, action, backup })
    }

    return NextResponse.json({ error: "Unknown bulk action" }, { status: 400 })
  } catch (error) {
    console.error("POST /api/site/sections error:", error)
    return NextResponse.json(
      { error: "Failed to run bulk action" },
      { status: 500 }
    )
  }
}
