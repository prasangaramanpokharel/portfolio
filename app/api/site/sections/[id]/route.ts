import { NextRequest, NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"
import { getIcpdb } from "@/lib/icpdb"
import {
  DEFAULT_SITE_SECTIONS,
  getSiteSection,
  saveSiteSection,
  type SectionId,
} from "@/lib/site-content"

export const dynamic = "force-dynamic"

const VALID_IDS = new Set<string>(DEFAULT_SITE_SECTIONS.map((s) => s.id))

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!VALID_IDS.has(id)) {
      return NextResponse.json({ error: "Unknown section ID" }, { status: 404 })
    }

    const db = getIcpdb()
    const t0 = performance.now()
    let source = "DEFAULT"
    try {
      const row = await db.getRowByPk("site_sections", id)
      source = row.source
    } catch {
      source = "DEFAULT"
    }
    const latencyMs = Number((performance.now() - t0).toFixed(3))
    const section = await getSiteSection(id as SectionId)

    return NextResponse.json({
      success: true,
      section,
      telemetry: { source, latencyMs },
    })
  } catch (error) {
    console.error("GET /api/site/sections/[id] error:", error)
    return NextResponse.json({ error: "Failed to load section" }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    if (!VALID_IDS.has(id)) {
      return NextResponse.json({ error: "Unknown section ID" }, { status: 404 })
    }

    const body = await req.json()
    const updated = await saveSiteSection(id as SectionId, {
      label: body.label,
      badge: body.badge,
      title: body.title,
      subtitle: body.subtitle,
      enabled: body.enabled,
      data: body.data,
    })

    return NextResponse.json({ success: true, section: updated })
  } catch (error) {
    console.error("PUT /api/site/sections/[id] error:", error)
    return NextResponse.json({ error: "Failed to save section" }, { status: 500 })
  }
}

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await params
    const def = DEFAULT_SITE_SECTIONS.find((s) => s.id === id)
    if (!def) {
      return NextResponse.json({ error: "Unknown section ID" }, { status: 404 })
    }

    const reset = await saveSiteSection(id as SectionId, {
      label: def.label,
      badge: def.badge,
      title: def.title,
      subtitle: def.subtitle,
      enabled: def.enabled,
      data: def.data,
    })

    return NextResponse.json({ success: true, section: reset })
  } catch (error) {
    console.error("POST /api/site/sections/[id] reset error:", error)
    return NextResponse.json({ error: "Failed to reset section" }, { status: 500 })
  }
}
