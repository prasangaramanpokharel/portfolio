import { NextRequest, NextResponse } from "next/server"
import {
  getPostComments,
  addComment,
  getAllCommentsAdmin,
  toggleCommentApproval,
  deleteCommentAdmin,
} from "@/lib/blog-db"
import { checkAdminAuth } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const isAdmin = searchParams.get("admin") === "true"
    const postId = searchParams.get("postId")

    if (isAdmin) {
      if (!(await checkAdminAuth())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      }
      const comments = await getAllCommentsAdmin()
      return NextResponse.json({ comments }, { headers: { "Cache-Control": "no-store" } })
    }

    if (!postId) {
      return NextResponse.json({ error: "postId is required" }, { status: 400 })
    }

    const comments = await getPostComments(parseInt(postId, 10))
    return NextResponse.json({ comments }, { headers: { "Cache-Control": "no-store" } })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to fetch comments"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const { postId, authorName, authorEmail, content } = await req.json()

    if (!postId || !authorName?.trim() || !authorEmail?.trim() || !content?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and comment message are required." },
        { status: 400 }
      )
    }

    // Basic email validation
    if (!authorEmail.includes("@")) {
      return NextResponse.json({ error: "Please provide a valid email." }, { status: 400 })
    }

    const newComment = await addComment({
      postId: parseInt(postId, 10),
      authorName: authorName.trim(),
      authorEmail: authorEmail.trim(),
      content: content.trim(),
    })

    return NextResponse.json({
      comment: newComment,
      message: "Comment published successfully!",
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to add comment"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { id } = await req.json()
    if (!id) return NextResponse.json({ error: "Comment ID required" }, { status: 400 })

    const updated = await toggleCommentApproval(parseInt(id, 10))
    return NextResponse.json({ comment: updated })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to toggle comment approval"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function DELETE(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const { searchParams } = new URL(req.url)
    const id = searchParams.get("id")
    if (!id) return NextResponse.json({ error: "Comment ID required" }, { status: 400 })

    await deleteCommentAdmin(parseInt(id, 10))
    return NextResponse.json({ success: true, message: "Comment deleted" })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to delete comment"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
