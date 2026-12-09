import { NextRequest, NextResponse } from "next/server"
import {
  bulkUploadToBucket,
  bulkPersistUrlsToBucket,
  BulkUploadItem,
} from "@/lib/icpay-bucket"
import { checkAdminAuth } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

/**
 * POST /api/storage/bulk
 * Supports:
 * 1. Multipart FormData with multiple files under "files" (or "file")
 * 2. JSON payload with an array of remote image URLs: { urls: [{ url: string, path: string }] }
 */
export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const contentType = req.headers.get("content-type") || ""

    // Case 1: JSON payload with remote URLs to bulk-persist
    if (contentType.includes("application/json")) {
      const body = await req.json()
      if (Array.isArray(body.urls) && body.urls.length > 0) {
        const summary = await bulkPersistUrlsToBucket(body.urls, body.concurrency || 3)
        return NextResponse.json(summary)
      } else {
        return NextResponse.json(
          { error: "Expected JSON body format: { urls: Array<{ url: string, destinationPath: string }> }" },
          { status: 400 }
        )
      }
    }

    // Case 2: Multipart Form Data with multiple files
    const formData = await req.formData()
    const files = formData.getAll("files") as File[]
    const singleFile = formData.get("file") as File | null

    const allFiles: File[] = [
      ...files,
      ...(singleFile && !files.includes(singleFile) ? [singleFile] : []),
    ]

    if (allFiles.length === 0) {
      return NextResponse.json(
        { error: "No files found in form-data. Please attach files under 'files' key." },
        { status: 400 }
      )
    }

    const folderPrefix = (formData.get("folder") as string) || "uploads"
    const timestamp = Date.now()

    const items: BulkUploadItem[] = []
    for (let i = 0; i < allFiles.length; i++) {
      const file = allFiles[i]
      const arrayBuffer = await file.arrayBuffer()
      const buffer = Buffer.from(arrayBuffer)
      const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
      const path = `/${folderPrefix}/${timestamp}-${i}-${sanitizedName}`

      items.push({
        path,
        data: buffer,
        contentType: file.type || "application/octet-stream",
      })
    }

    const summary = await bulkUploadToBucket(items, 4)
    return NextResponse.json(summary)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Bulk upload failed" },
      { status: 500 }
    )
  }
}
