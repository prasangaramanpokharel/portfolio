import { NextRequest, NextResponse } from "next/server"
import {
  getPublishedPosts,
  getAllPostsAdmin,
  createPostAdmin,
  getAllCategoriesAdmin,
} from "@/lib/blog-db"
import { notifyGoogleIndex } from "@/lib/google-indexing"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const isAdmin = searchParams.get("admin") === "true"
    const categorySlug = searchParams.get("category") || undefined
    const search = searchParams.get("search") || undefined
    const limit = parseInt(searchParams.get("limit") || "20", 10)
    const offset = parseInt(searchParams.get("offset") || "0", 10)

    if (isAdmin) {
      const isAuthed = await checkAdminAuth()
      if (!isAuthed) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      }
      const posts = await getAllPostsAdmin()
      const categories = await getAllCategoriesAdmin()
      return NextResponse.json({ posts, categories })
    }

    const { posts, total } = await getPublishedPosts({
      categorySlug,
      search,
      limit,
      offset,
    })

    return NextResponse.json({ posts, total })
  } catch (error: unknown) {
    console.error("Error fetching posts:", error)
    const message = error instanceof Error ? error.message : "Failed to fetch posts"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const body = await req.json()
    const {
      title,
      slug,
      excerpt,
      content,
      cover_image,
      cover_image_alt,
      cover_image_credit,
      category_id,
      published = false,
      featured = false,
      reading_time_minutes = 5,
      seo_title,
      seo_description,
      seo_keywords,
    } = body

    if (!title || !slug || !excerpt || !content || !cover_image || !category_id) {
      return NextResponse.json(
        { error: "Missing required fields: title, slug, excerpt, content, cover_image, category_id" },
        { status: 400 }
      )
    }

    const post = await createPostAdmin({
      title,
      slug,
      excerpt,
      content,
      cover_image,
      cover_image_alt,
      cover_image_credit,
      category_id: parseInt(category_id, 10),
      published: Boolean(published),
      featured: Boolean(featured),
      reading_time_minutes: parseInt(reading_time_minutes, 10) || 5,
      seo_title: seo_title || title,
      seo_description: seo_description || excerpt,
      seo_keywords: seo_keywords || undefined,
    })

    // If published, notify Google Indexing API immediately
    if (Boolean(published)) {
      notifyGoogleIndex(`https://prasangapokharel.com.np/blog/${slug}`).catch((e) =>
        console.warn("[Blog Posts API] Google Indexing notification error:", e)
      )
    }

    return NextResponse.json({ post, message: "Post created successfully" }, { status: 201 })
  } catch (error: unknown) {
    console.error("Error creating post:", error)
    const message = error instanceof Error ? error.message : "Failed to create post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
