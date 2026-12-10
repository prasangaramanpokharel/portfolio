import { NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"
import { icpdbQueryRows } from "@/lib/icpdb"
import { subscribeNewsletter } from "@/lib/site-content"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const subscribers = await icpdbQueryRows("newsletter_subscribers", { limit: 200 })
    return NextResponse.json({ success: true, subscribers })
  } catch (error) {
    console.error("GET /api/newsletter error:", error)
    return NextResponse.json({ error: "Failed to load subscribers" }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const email = String(body?.email || "").trim()
    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Valid email is required" }, { status: 400 })
    }
    const result = await subscribeNewsletter(email)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    console.error("POST /api/newsletter error:", error)
    return NextResponse.json({ error: "Failed to subscribe" }, { status: 500 })
  }
}
