import { NextRequest, NextResponse } from "next/server"
import {
  uploadToBucket,
  downloadFromBucket,
  deleteFromBucket,
  listBucketFiles,
  listBucketFolder,
  searchBucketFiles,
  getICBucketConfig,
  inferImageContentType,
} from "@/lib/icpay-bucket"
import { checkAdminAuth } from "@/lib/admin-auth"

export const dynamic = "force-dynamic"

/**
 * GET: Download file or list files
 * Example query:
 *   ?path=/uploads/avatar.png -> Downloads the file
 *   ?action=list&page=1&pageSize=20 -> Lists bucket files
 */
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const path = searchParams.get("path")
  const action = searchParams.get("action")

  if (action === "list") {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const page = parseInt(searchParams.get("page") || "1", 10)
    const pageSize = parseInt(searchParams.get("pageSize") || "20", 10)
    const prefix = searchParams.get("prefix")
    const query = searchParams.get("q")
    if (query) {
      const searchRes = await searchBucketFiles(query, page, pageSize)
      return NextResponse.json(searchRes)
    }
    if (prefix) {
      const folderRes = await listBucketFolder(prefix, page, pageSize)
      return NextResponse.json(folderRes)
    }
    const listRes = await listBucketFiles(page, pageSize)
    return NextResponse.json(listRes)
  }

  if (!path) {
    const config = getICBucketConfig()
    return NextResponse.json({
      message: "ICPay Cloud Storage API is operational",
      bucket: config.bucketName,
      canisterId: config.canisterId,
      baseUrl: config.baseUrl,
    })
  }

  const result = await downloadFromBucket(path)
  if (!result.success || !result.data) {
    return NextResponse.json(
      { error: result.error || "File not found" },
      { status: 404 }
    )
  }

  const contentType = inferImageContentType(path)

  return new NextResponse(Buffer.from(result.data), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  })
}

/**
 * POST: Upload a file via FormData
 * Accepts:
 *   - file: Blob / File
 *   - path: string (optional, defaults to /uploads/<timestamp>-<filename>)
 */
export async function POST(req: NextRequest) {
  try {
    if (!(await checkAdminAuth())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    const formData = await req.formData()
    const file = formData.get("file") as File | null
    const customPath = formData.get("path") as string | null

    if (!file) {
      return NextResponse.json(
        { error: "No file provided in form-data ('file' key expected)" },
        { status: 400 }
      )
    }

    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Generate safe filename and path
    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_")
    const uploadPath =
      customPath ||
      `/uploads/${Date.now()}-${sanitizedName}`

    const uploadRes = await uploadToBucket({
      path: uploadPath,
      data: buffer,
      contentType: file.type || "application/octet-stream",
    })

    if (!uploadRes.success) {
      return NextResponse.json(
        { error: uploadRes.error || "Failed to upload to ICPay bucket" },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      id: uploadRes.id,
      path: uploadRes.path,
      url: uploadRes.url,
      size: buffer.length,
      contentType: file.type,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal server error" },
      { status: 500 }
    )
  }
}

/**
 * DELETE: Delete a file from the bucket
 * Query: ?path=/uploads/file.png
 */
export async function DELETE(req: NextRequest) {
  if (!(await checkAdminAuth())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }
  const { searchParams } = new URL(req.url)
  const path = searchParams.get("path")

  if (!path) {
    return NextResponse.json(
      { error: "Query parameter 'path' is required" },
      { status: 400 }
    )
  }

  const success = await deleteFromBucket(path)
  if (!success) {
    return NextResponse.json(
      { error: "Failed to delete file or file does not exist" },
      { status: 400 }
    )
  }

  return NextResponse.json({
    success: true,
    deletedPath: path,
  })
}
