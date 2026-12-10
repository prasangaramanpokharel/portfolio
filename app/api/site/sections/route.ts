import { NextResponse } from "next/server"
import { getIcpdb } from "@/lib/icpdb"
import { getAllSiteSections } from "@/lib/site-content"
import { checkAdminAuth } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const includeTelemetry = searchParams.get("telemetry") === "true"

    const sections = await getAllSiteSections()

    if (includeTelemetry && (await checkAdminAuth())) {
      const db = getIcpdb()
      const [health, tables] = await Promise.all([db.health(), db.listTables()])
      return NextResponse.json({
        success: true,
        sections,
        icpdb: {
          health,
          tables,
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
