import { NextRequest } from "next/server"
import { getPostBySlug } from "@/lib/blog-db"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const rawSlug = searchParams.get("slug")

  if (!rawSlug) {
    return new Response("Missing post slug", {
      status: 400,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
  }

  // Clean slug if it contains .md extension
  const cleanSlug = rawSlug.replace(/\.md$/, "").trim()
  const post = await getPostBySlug(cleanSlug)

  if (!post) {
    return new Response("Article not found", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    })
  }

  const canonicalUrl = `https://prasangapokharel.com.np/blog/${post.slug}`
  const publishedDate = post.published_at || post.created_at

  // Minimal and clean frontmatter + body format matching shadcn standards
  const markdownDocument = `---
title: "${post.title.replace(/"/g, '\\"')}"
description: "${(post.excerpt || "").replace(/"/g, '\\"')}"
date: "${publishedDate}"
author: "${(post.author_name || "Prasanga Pokharel").replace(/"/g, '\\"')}"
category: "${(post.category_name || "Engineering").replace(/"/g, '\\"')}"
canonical_url: "${canonicalUrl}"
---

${post.content || ""}
`

  return new Response(markdownDocument, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  })
}
