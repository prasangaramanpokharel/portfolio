import { NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"

export const dynamic = "force-dynamic"
export const revalidate = 0

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const limit = Math.min(Math.max(parseInt(searchParams.get("limit") || "3", 10), 1), 12)

    const posts = await sql`
      SELECT 
        p.id,
        p.title,
        p.slug,
        p.excerpt,
        p.cover_image,
        p.cover_image_alt,
        p.cover_image_credit,
        p.reading_time_minutes,
        p.views_count,
        p.likes_count,
        p.published_at,
        p.created_at,
        c.name as category_name,
        c.slug as category_slug,
        a.name as author_name,
        a.avatar_url as author_avatar
      FROM posts p
      LEFT JOIN categories c ON p.category_id = c.id
      LEFT JOIN authors a ON p.author_id = a.id
      WHERE p.published = true
      ORDER BY p.published_at DESC
      LIMIT ${limit}
    `

    return NextResponse.json(
      { success: true, posts },
      {
        headers: {
          "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
        },
      }
    )
  } catch (error: unknown) {
    console.error("GET /api/blog/latest error:", error)
    const message = error instanceof Error ? error.message : "Failed to fetch latest posts"
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    )
  }
}
