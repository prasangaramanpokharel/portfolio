import {
  BucketClient,
  DEFAULT_CANISTER_ID,
  imageUrl,
  publicFileUrl,
  type ImageTransformOptions,
} from "icpay-bucket"

export interface ICBucketConfig {
  apiKey: string
  bucketName: string
  bucketId?: string
  canisterId: string
  baseUrl: string
}

export function getICBucketConfig(): ICBucketConfig {
  const apiKey =
    process.env.ICPAY_BUCKET_API_KEY ||
    process.env.ICPAY_BUCKET_API ||
    process.env.IC_API_KEY ||
    ""

  const bucketName = process.env.ICPAY_BUCKET_NAME || "aimes"
  const bucketId = process.env.ICPAY_BUCKET_ID || "1795273082803024223-1784"
  const canisterId =
    process.env.ICPAY_CANISTER_ID || DEFAULT_CANISTER_ID
  const baseUrl =
    process.env.ICPAY_BUCKET_BASE_URL ||
    `https://cdn.icpay.cloud/cloud/${bucketName}`

  return { apiKey, bucketName, bucketId, canisterId, baseUrl }
}

let cachedClient: BucketClient | null = null

export function getICBucketClient(): BucketClient {
  if (cachedClient) return cachedClient

  const config = getICBucketConfig()
  if (!config.apiKey) {
    throw new Error(
      "ICPay Bucket API Key is missing. Please set ICPAY_BUCKET_API_KEY or IC_API_KEY in .env"
    )
  }

  cachedClient = new BucketClient({
    apiKey: config.apiKey,
    bucketId: config.bucketName,
    canisterId: config.canisterId,
  })

  return cachedClient
}

export function inferImageContentType(filePath: string): string {
  const ext = filePath.split(".").pop()?.toLowerCase() || ""
  const map: Record<string, string> = {
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    svg: "image/svg+xml",
    avif: "image/avif",
    bmp: "image/bmp",
    ico: "image/x-icon",
    pdf: "application/pdf",
    txt: "text/plain",
    md: "text/markdown",
    json: "application/json",
    csv: "text/csv",
    xml: "application/xml",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    mp4: "video/mp4",
    webm: "video/webm",
    mp3: "audio/mpeg",
    wav: "audio/wav",
  }
  return map[ext] || "application/octet-stream"
}

export interface UploadFileOptions {
  path: string
  data: Uint8Array | Buffer
  contentType?: string
  bucketName?: string
}

export interface UploadFileResult {
  success: boolean
  id?: string
  url: string
  path: string
  error?: string
}

/**
 * Uploads a file buffer or Uint8Array to ICPay Cloud storage.
 * Automatically formats the path and generates the public CDN URL.
 */
export async function uploadToBucket({
  path,
  data,
  contentType,
  bucketName,
}: UploadFileOptions): Promise<UploadFileResult> {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()

  // Ensure path starts with "/"
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const finalContentType = contentType || inferImageContentType(normalizedPath)

  // Convert Buffer to Uint8Array if needed
  const uint8Data =
    data instanceof Uint8Array
      ? data
      : new Uint8Array(Buffer.from(data))

  try {
    const cdnUrl = bucketName
      ? publicFileUrl(config.canisterId, targetBucket, normalizedPath, { gateway: "cdn" })
      : `${config.baseUrl.replace(/\/$/, "")}${normalizedPath}`

    const result = await client.uploadFile({
      bucketId: targetBucket,
      path: normalizedPath,
      data: uint8Data,
      contentType: finalContentType,
      apiKey: config.apiKey,
    })

    if (result && "ok" in result && result.ok) {
      return {
        success: true,
        id: result.ok,
        url: cdnUrl,
        path: normalizedPath,
      }
    } else {
      const errMessage =
        result && "err" in result
          ? JSON.stringify(result.err)
          : "Unknown error during upload"
      return {
        success: false,
        url: cdnUrl,
        path: normalizedPath,
        error: errMessage,
      }
    }
  } catch (error) {
    return {
      success: false,
      url: `${config.baseUrl}${normalizedPath}`,
      path: normalizedPath,
      error: error instanceof Error ? error.message : String(error),
    }
  }
}

/**
 * Fetches an image from a remote URL (e.g. CometAPI, Pexels, CDN)
 * and permanently saves it to the ICPay bucket.
 */
export async function persistUrlToBucket(
  remoteUrl: string,
  destinationPath: string,
  contentType?: string,
  bucketName?: string
): Promise<UploadFileResult> {
  try {
    const res = await fetch(remoteUrl)
    if (!res.ok) {
      throw new Error(`Failed to fetch remote image from ${remoteUrl} (${res.status})`)
    }

    const arrayBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const inferredType =
      contentType ||
      res.headers.get("content-type") ||
      inferImageContentType(destinationPath)

    return await uploadToBucket({
      path: destinationPath,
      data: buffer,
      contentType: inferredType,
      bucketName,
    })
  } catch (error) {
    const config = getICBucketConfig()
    return {
      success: false,
      url: `${config.baseUrl}${destinationPath}`,
      path: destinationPath,
      error: error instanceof Error ? error.message : String(error),
    }
  }
}

export interface BulkUploadItem {
  path: string
  data: Uint8Array | Buffer
  contentType?: string
}

export interface BulkUploadSummary {
  success: boolean
  total: number
  uploaded: number
  failed: number
  results: UploadFileResult[]
}

/**
 * Uploads multiple files concurrently with bounded parallelism.
 */
export async function bulkUploadToBucket(
  items: BulkUploadItem[],
  concurrency: number = 4,
  bucketName?: string
): Promise<BulkUploadSummary> {
  const results: UploadFileResult[] = []
  let uploaded = 0
  let failed = 0

  // Chunk items into batches
  for (let i = 0; i < items.length; i += concurrency) {
    const batch = items.slice(i, i + concurrency)
    const batchPromises = batch.map(async (item) => {
      const res = await uploadToBucket({
        path: item.path,
        data: item.data,
        contentType: item.contentType,
        bucketName,
      })
      if (res.success) {
        uploaded++
      } else {
        failed++
      }
      return res
    })

    const batchResults = await Promise.all(batchPromises)
    results.push(...batchResults)
  }

  return {
    success: failed === 0,
    total: items.length,
    uploaded,
    failed,
    results,
  }
}

/**
 * Downloads a list of remote image URLs and uploads them in bulk to the bucket.
 */
export async function bulkPersistUrlsToBucket(
  items: Array<{ url: string; destinationPath: string; contentType?: string }>,
  concurrency: number = 3,
  bucketName?: string
): Promise<BulkUploadSummary> {
  const results: UploadFileResult[] = []
  let uploaded = 0
  let failed = 0

  for (let i = 0; i < items.length; i += concurrency) {
    const batch = items.slice(i, i + concurrency)
    const batchPromises = batch.map(async (item) => {
      const res = await persistUrlToBucket(
        item.url,
        item.destinationPath,
        item.contentType,
        bucketName
      )
      if (res.success) {
        uploaded++
      } else {
        failed++
      }
      return res
    })

    const batchResults = await Promise.all(batchPromises)
    results.push(...batchResults)
  }

  return {
    success: failed === 0,
    total: items.length,
    uploaded,
    failed,
    results,
  }
}

/**
 * Downloads a file from the ICPay bucket as a Uint8Array.
 */
export async function downloadFromBucket(
  path: string,
  bucketName?: string
): Promise<{ success: boolean; data?: Uint8Array; error?: string }> {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  try {
    const result = await client.downloadFile(
      targetBucket,
      normalizedPath,
      config.apiKey
    )

    if (result && "ok" in result && result.ok) {
      return {
        success: true,
        data: result.ok,
      }
    } else {
      const errMessage =
        result && "err" in result
          ? JSON.stringify(result.err)
          : "File not found or unauthorized"
      return {
        success: false,
        error: errMessage,
      }
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : String(error),
    }
  }
}

/**
 * Returns the public CDN URL for a file in the bucket.
 */
export function getBucketFileUrl(path: string, bucketName?: string): string {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  return bucketName
    ? publicFileUrl(config.canisterId, targetBucket, normalizedPath, { gateway: "cdn" })
    : `${config.baseUrl.replace(/\/$/, "")}${normalizedPath}`
}

export function getTransformedImageUrl(
  path: string,
  options: ImageTransformOptions,
  bucketName?: string
): string {
  const originalUrl = getBucketFileUrl(path, bucketName)
  return imageUrl(originalUrl, options)
}

export async function searchBucketFiles(
  query: string,
  page: number = 1,
  pageSize: number = 20,
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  return client.searchFiles(targetBucket, query, page, pageSize, config.apiKey)
}

export async function listBucketFolder(
  prefix: string,
  page: number = 1,
  pageSize: number = 20,
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  return client.listFolder(targetBucket, prefix, page, pageSize, config.apiKey)
}

export async function bulkDeleteFromBucket(
  paths: string[],
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  const normalized = paths.map((p) => (p.startsWith("/") ? p : `/${p}`))
  return client.bulkDeleteFiles(targetBucket, normalized, config.apiKey)
}

export async function moveBucketFile(
  sourcePath: string,
  destinationPath: string,
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  return client.moveFile(
    targetBucket,
    sourcePath.startsWith("/") ? sourcePath : `/${sourcePath}`,
    destinationPath.startsWith("/") ? destinationPath : `/${destinationPath}`,
    config.apiKey
  )
}

export async function copyBucketFile(
  sourcePath: string,
  destinationPath: string,
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  return client.copyFile(
    targetBucket,
    sourcePath.startsWith("/") ? sourcePath : `/${sourcePath}`,
    destinationPath.startsWith("/") ? destinationPath : `/${destinationPath}`,
    config.apiKey
  )
}

/**
 * Checks if a file exists in the bucket.
 */
export async function checkBucketFileExists(
  path: string,
  bucketName?: string
): Promise<boolean> {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  try {
    const res = await client.fileExists(
      targetBucket,
      normalizedPath,
      config.apiKey
    )
    return Boolean(res && "ok" in res && res.ok)
  } catch {
    return false
  }
}

/**
 * Deletes a file from the bucket.
 */
export async function deleteFromBucket(
  path: string,
  bucketName?: string
): Promise<boolean> {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  try {
    const res = await client.deleteFile(
      targetBucket,
      normalizedPath,
      config.apiKey
    )
    return Boolean(res && "ok" in res)
  } catch {
    return false
  }
}

/**
 * Lists files in the bucket with pagination.
 */
export async function listBucketFiles(
  page: number = 1,
  pageSize: number = 20,
  bucketName?: string
) {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()

  try {
    return await client.listFiles(
      targetBucket,
      page,
      pageSize,
      config.apiKey
    )
  } catch (error) {
    return {
      err: error instanceof Error ? error.message : String(error),
    }
  }
}
