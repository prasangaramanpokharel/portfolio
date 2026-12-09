import { NextResponse } from "next/server"
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus,
  deleteInquiry,
  getInquiryStats,
} from "@/lib/db"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { service, name, email, telegram, budget, timeline, details } = body

    if (!name || !email || !service || !details) {
      return NextResponse.json(
        { error: "Name, email, service, and details are required" },
        { status: 400 }
      )
    }

    try {
      const inquiry = await createInquiry({
        service,
        name,
        email,
        telegram,
        budget,
        timeline,
        details,
      })

      return NextResponse.json({
        success: true,
        message: "Project inquiry received and saved",
        inquiry,
      })
    } catch (dbError) {
      console.warn("[Inquiries API] Database fallback triggered:", dbError)
      console.info("[Inquiries API] Fallback inquiry payload:", JSON.stringify({
        service,
        name,
        email,
        telegram,
        budget,
        timeline,
        details,
        receivedAt: new Date().toISOString(),
      }))

      return NextResponse.json({
        success: true,
        message: "Project inquiry received",
        inquiry: {
          id: 0,
          service,
          name,
          email,
          budget: budget || null,
          timeline: timeline || null,
          details,
          status: "new",
          created_at: new Date().toISOString(),
        },
      })
    }
  } catch (error) {
    console.error("Error creating inquiry:", error)
    return NextResponse.json(
      { error: "Failed to save project inquiry" },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get("status") || undefined
    const search = searchParams.get("search") || undefined

    const [inquiries, stats] = await Promise.all([
      getInquiries({ status, search }),
      getInquiryStats(),
    ])

    return NextResponse.json({
      success: true,
      inquiries,
      stats,
    })
  } catch (error) {
    console.error("Error fetching inquiries:", error)
    return NextResponse.json(
      { error: "Failed to fetch inquiries" },
      { status: 500 }
    )
  }
}

export async function PATCH(req: Request) {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const { id, status, notes } = body

    if (!id || !status) {
      return NextResponse.json(
        { error: "Inquiry ID and status are required" },
        { status: 400 }
      )
    }

    const updated = await updateInquiryStatus(Number(id), status, notes)
    if (!updated) {
      return NextResponse.json(
        { error: "Inquiry not found" },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      inquiry: updated,
    })
  } catch (error) {
    console.error("Error updating inquiry:", error)
    return NextResponse.json(
      { error: "Failed to update inquiry" },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")

    if (!id) {
      return NextResponse.json(
        { error: "Inquiry ID is required" },
        { status: 400 }
      )
    }

    await deleteInquiry(Number(id))
    return NextResponse.json({ success: true, message: "Inquiry deleted" })
  } catch (error) {
    console.error("Error deleting inquiry:", error)
    return NextResponse.json(
      { error: "Failed to delete inquiry" },
      { status: 500 }
    )
  }
}
