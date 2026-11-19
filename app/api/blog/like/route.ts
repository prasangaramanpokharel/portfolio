import { NextRequest, NextResponse } from "next/server"
import { likePost } from "@/lib/blog-db"

export async function POST(req: NextRequest) {
  try {
    const { postId } = await req.json()
    if (!postId) return NextResponse.json({ error: "postId is required" }, { status: 400 })

    const likesCount = await likePost(parseInt(postId, 10))
    return NextResponse.json({ likes_count: likesCount })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to like post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
