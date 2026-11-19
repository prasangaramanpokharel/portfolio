import { NextRequest, NextResponse } from "next/server"
import { getBlogAnalytics } from "@/lib/blog-db"

export async function GET(req: NextRequest) {
  try {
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
