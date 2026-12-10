import { NextRequest, NextResponse } from "next/server"
import { getPublishedPosts } from "@/lib/blog-db"

export const dynamic = "force-dynamic"
export const revalidate = 0

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "3", 10), 1), 12)

    const { posts } = await getPublishedPosts({ limit })

    return NextResponse.json(
      { posts },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    )
  } catch (error) {
    console.error("Error fetching latest blog posts:", error)
    return NextResponse.json(
      { error: "Failed to load latest blog posts", posts: [] },
      { status: 500 }
    )
  }
}
