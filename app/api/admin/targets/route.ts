import { NextRequest, NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"
import {
  deleteTarget,
  getAllTargets,
  incrementTargetProgress,
  upsertTarget,
} from "@/lib/leads-db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const targets = await getAllTargets()
    return NextResponse.json({ success: true, targets }, { headers: { "Cache-Control": "no-store" } })
  } catch (error) {
    console.error("GET /api/admin/targets error:", error)
    return NextResponse.json({ error: "Failed to load targets" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    if (!String(body?.title || "").trim()) {
      return NextResponse.json({ error: "Target title is required" }, { status: 400 })
    }

    const target = await upsertTarget(body)
    return NextResponse.json({ success: true, target })
  } catch (error) {
    console.error("POST /api/admin/targets error:", error)
    return NextResponse.json({ error: "Failed to save target" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const id = String(body?.id || "")
    if (!id) {
      return NextResponse.json({ error: "Target ID is required" }, { status: 400 })
    }

    if (typeof body?.delta === "number") {
      await incrementTargetProgress(id, body.delta)
      return NextResponse.json({ success: true })
    }

    const target = await upsertTarget({ ...body, id })
    return NextResponse.json({ success: true, target })
  } catch (error) {
    console.error("PATCH /api/admin/targets error:", error)
    return NextResponse.json({ error: "Failed to update target" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")
    if (!id) {
      return NextResponse.json({ error: "Target ID is required" }, { status: 400 })
    }

    await deleteTarget(id)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE /api/admin/targets error:", error)
    return NextResponse.json({ error: "Failed to delete target" }, { status: 500 })
  }
}
