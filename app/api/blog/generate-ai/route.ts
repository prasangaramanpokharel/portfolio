import { NextRequest, NextResponse } from "next/server"
import { executeAiArticleGeneration } from "@/lib/blog-prompt-loader"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { topic, category = "General", tone = "expert", keywords = "" } = await req.json()

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 })
    }

    const generated = await executeAiArticleGeneration({
      topic: topic.trim(),
      category: String(category),
      keywords: String(keywords),
      tone: String(tone),
      sourceAttribution: true,
    })

    return NextResponse.json(generated)
  } catch (error: unknown) {
    console.error("Error in generate-ai:", error)
    const message = error instanceof Error ? error.message : "Failed to generate blog content"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
