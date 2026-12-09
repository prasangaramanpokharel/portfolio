import { NextRequest, NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { notifyGoogleIndex } from "@/lib/google-indexing"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const body = await req.json().catch(() => ({}))
    const { url, batchAll = false } = body

    const baseUrl = "https://prasangapokharel.com.np"

    if (url && typeof url === "string") {
      const res = await notifyGoogleIndex(url)
      return NextResponse.json({
        success: res.success,
        results: [{ url, ...res }],
      })
    }

    if (batchAll) {
      const coreUrls = [
        baseUrl,
        `${baseUrl}/blog`,
        `${baseUrl}/project`,
        `${baseUrl}/resume`,
      ]

      const rows = await sql`
        SELECT slug FROM posts WHERE published = true ORDER BY id DESC;
      `
      const postUrls = (rows as { slug: string }[]).map((r) => `${baseUrl}/blog/${r.slug}`)
      const allUrls = [...coreUrls, ...postUrls]

      const results = []
      for (const targetUrl of allUrls) {
        const res = await notifyGoogleIndex(targetUrl)
        results.push({ url: targetUrl, ...res })
      }

      return NextResponse.json({
        success: true,
        count: results.length,
        results,
      })
    }

    return NextResponse.json(
      { error: "Provide either a 'url' to index or set 'batchAll: true'" },
      { status: 400 }
    )
  } catch (error: unknown) {
    console.error("Error in indexing route:", error)
    const message = error instanceof Error ? error.message : "Failed to process indexing request"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
