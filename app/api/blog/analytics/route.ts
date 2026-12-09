import { NextRequest, NextResponse } from "next/server"
import { getBlogAnalytics } from "@/lib/blog-db"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function GET(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { searchParams } = new URL(req.url)
    const days = parseInt(searchParams.get("days") || "30", 10)
    const postId = searchParams.get("postId") ? parseInt(searchParams.get("postId")!, 10) : undefined
    const limit = parseInt(searchParams.get("limit") || "50", 10)
    const offset = parseInt(searchParams.get("offset") || "0", 10)

    const analytics = await getBlogAnalytics({
      days,
      postId,
      limit,
      offset,
    })

    return NextResponse.json({ analytics })
  } catch (error: unknown) {
    console.error("Error fetching analytics:", error)
    const message = error instanceof Error ? error.message : "Failed to fetch analytics"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
