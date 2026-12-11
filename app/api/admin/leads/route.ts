import { NextRequest, NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"
import {
  bulkImportLeads,
  deleteLead,
  getAllLeads,
  patchLead,
  upsertLead,
  type AgencyLead,
  type LeadStatus,
} from "@/lib/leads-db"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const search = (searchParams.get("q") || "").toLowerCase().trim()
    const status = searchParams.get("status") || "all"
    const pkg = searchParams.get("package") || "all"
    const starredOnly = searchParams.get("starred") === "true"
    const sort = searchParams.get("sort") || "newest"
    const page = Math.max(1, Number(searchParams.get("page") || 1))
    const pageSize = Math.min(100, Math.max(5, Number(searchParams.get("pageSize") || 15)))
    const exportFormat = searchParams.get("export")

    const allLeads = await getAllLeads()

    if (exportFormat === "csv") {
      const headers = [
        "id",
        "business_name",
        "website",
        "category",
        "location",
        "contact_name",
        "email",
        "phone",
        "status",
        "package_type",
        "quoted_price",
        "currency",
        "audit_score",
        "audit_note",
        "next_action",
        "next_action_date",
        "starred",
        "notes",
      ]
      const esc = (v: unknown) => {
        const s = String(v ?? "")
        return s.includes(",") || s.includes('"') || s.includes("\n")
          ? `"${s.replace(/"/g, '""')}"`
          : s
      }
      const csv = [
        headers.join(","),
        ...allLeads.map((l) => headers.map((h) => esc(l[h as keyof AgencyLead])).join(",")),
      ].join("\n")

      return new NextResponse(csv, {
        headers: {
          "Content-Type": "text/csv; charset=utf-8",
          "Content-Disposition": `attachment; filename="onchain-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
        },
      })
    }

    if (exportFormat === "json") {
      return new NextResponse(JSON.stringify(allLeads, null, 2), {
        headers: {
          "Content-Type": "application/json",
          "Content-Disposition": `attachment; filename="onchain-leads-${new Date().toISOString().slice(0, 10)}.json"`,
        },
      })
    }

    // KPI summary across all leads
    const summary = {
      total: allLeads.length,
      contacted: allLeads.filter((l) => l.status !== "new" && l.status !== "closed_lost").length,
      interested: allLeads.filter((l) =>
        ["interested", "proposal_sent", "negotiating"].includes(l.status)
      ).length,
      onchainLive: allLeads.filter((l) => l.status === "onchain_live").length,
      pipelineValue: allLeads
        .filter((l) => l.status !== "closed_lost")
        .reduce((acc, l) => acc + (Number(l.quoted_price) || 0), 0),
    }

    let filtered = allLeads
    if (search) {
      filtered = filtered.filter(
        (l) =>
          l.business_name.toLowerCase().includes(search) ||
          l.website.toLowerCase().includes(search) ||
          l.category.toLowerCase().includes(search) ||
          l.location.toLowerCase().includes(search) ||
          l.contact_name.toLowerCase().includes(search) ||
          l.email.toLowerCase().includes(search) ||
          l.phone.toLowerCase().includes(search)
      )
    }
    if (status !== "all") {
      if (status === "open") {
        filtered = filtered.filter((l) => l.status !== "onchain_live" && l.status !== "closed_lost")
      } else if (status === "closed") {
        filtered = filtered.filter((l) => l.status === "onchain_live" || l.status === "closed_lost")
      } else {
        filtered = filtered.filter((l) => l.status === status)
      }
    }
    if (pkg !== "all") {
      filtered = filtered.filter((l) => l.package_type === pkg)
    }
    if (starredOnly) {
      filtered = filtered.filter((l) => l.starred)
    }

    if (sort === "score_desc") {
      filtered = [...filtered].sort((a, b) => b.audit_score - a.audit_score)
    } else if (sort === "price_desc") {
      filtered = [...filtered].sort((a, b) => b.quoted_price - a.quoted_price)
    } else if (sort === "next_action") {
      filtered = [...filtered].sort((a, b) =>
        (a.next_action_date || "9999").localeCompare(b.next_action_date || "9999")
      )
    }

    const totalFiltered = filtered.length
    const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSize))
    const safePage = Math.min(page, totalPages)
    const start = (safePage - 1) * pageSize
    const leads = filtered.slice(start, start + pageSize)

    return NextResponse.json(
      {
        success: true,
        leads,
        pagination: {
          page: safePage,
          pageSize,
          total: totalFiltered,
          totalPages,
        },
        summary,
      },
      { headers: { "Cache-Control": "no-store" } }
    )
  } catch (error) {
    console.error("GET /api/admin/leads error:", error)
    return NextResponse.json({ error: "Failed to load leads" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()

    if (Array.isArray(body?.leads)) {
      const valid = body.leads.filter((item: Record<string, unknown>) =>
        String(item?.business_name || "").trim()
      )
      const res = await bulkImportLeads(valid)
      return NextResponse.json({ success: true, imported: res.imported })
    }

    if (!String(body?.business_name || "").trim()) {
      return NextResponse.json({ error: "Business / Agency name is required" }, { status: 400 })
    }

    const lead = await upsertLead(body)
    return NextResponse.json({ success: true, lead })
  } catch (error) {
    console.error("POST /api/admin/leads error:", error)
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()

    if (Array.isArray(body?.ids) && body?.status) {
      await Promise.all(
        (body.ids as string[]).map((id) =>
          patchLead(id, { status: body.status as LeadStatus })
        )
      )
      return NextResponse.json({ success: true, updated: body.ids.length })
    }

    const id = String(body?.id || "")
    if (!id) {
      return NextResponse.json({ error: "Lead ID is required" }, { status: 400 })
    }

    const { id: _ignored, ...fields } = body
    void _ignored
    await patchLead(id, fields)
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("PATCH /api/admin/leads error:", error)
    return NextResponse.json({ error: "Failed to update lead" }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (id) {
      await deleteLead(id)
      return NextResponse.json({ success: true, deleted: 1 })
    }

    const body = await req.json().catch(() => ({}))
    if (Array.isArray(body?.ids)) {
      await Promise.all((body.ids as string[]).map((leadId) => deleteLead(leadId)))
      return NextResponse.json({ success: true, deleted: body.ids.length })
    }

    return NextResponse.json({ error: "Lead ID(s) required" }, { status: 400 })
  } catch (error) {
    console.error("DELETE /api/admin/leads error:", error)
    return NextResponse.json({ error: "Failed to delete lead" }, { status: 500 })
  }
}
