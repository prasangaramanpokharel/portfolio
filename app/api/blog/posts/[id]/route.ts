import { NextRequest, NextResponse } from "next/server"
import {
  getPostByIdAdmin,
  updatePostAdmin,
  deletePostAdmin,
  togglePublishPostAdmin,
} from "@/lib/blog-db"
import { notifyGoogleIndex } from "@/lib/google-indexing"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { id } = await params
    const postId = parseInt(id, 10)
    if (isNaN(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 })
    }

    const post = await getPostByIdAdmin(postId)
    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    return NextResponse.json({ post })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { id } = await params
    const postId = parseInt(id, 10)
    if (isNaN(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 })
    }

    const body = await req.json()
    const updated = await updatePostAdmin(postId, body)
    if (!updated) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    if (updated.published) {
      notifyGoogleIndex(`https://prasangapokharel.com.np/blog/${updated.slug}`, "URL_UPDATED").catch((e) =>
        console.warn("[Google Indexing] Update notify error:", e)
      )
    }

    return NextResponse.json({ post: updated, message: "Post updated successfully" })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to update post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { id } = await params
    const postId = parseInt(id, 10)
    if (isNaN(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 })
    }

    const body = await req.json()
    if (body.action === "toggle-publish") {
      const updated = await togglePublishPostAdmin(postId)
      if (updated) {
        notifyGoogleIndex(
          `https://prasangapokharel.com.np/blog/${updated.slug}`,
          updated.published ? "URL_UPDATED" : "URL_DELETED"
        ).catch((e) => console.warn("[Google Indexing] Toggle notify error:", e))
      }
      return NextResponse.json({ post: updated, message: "Status updated" })
    }

    const updated = await updatePostAdmin(postId, body)
    return NextResponse.json({ post: updated })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to patch post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { id } = await params
    const postId = parseInt(id, 10)
    if (isNaN(postId)) {
      return NextResponse.json({ error: "Invalid post ID" }, { status: 400 })
    }

    const existing = await getPostByIdAdmin(postId)
    if (existing) {
      notifyGoogleIndex(`https://prasangapokharel.com.np/blog/${existing.slug}`, "URL_DELETED").catch((e) =>
        console.warn("[Google Indexing] Delete notify error:", e)
      )
    }

    await deletePostAdmin(postId)
    return NextResponse.json({ success: true, message: "Post deleted" })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to delete post"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
