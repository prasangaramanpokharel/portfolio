import { BucketClient } from "icpay-bucket"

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
    process.env.IC_API_KEY ||
    ""

  const bucketName = process.env.ICPAY_BUCKET_NAME || "aimes"
  const bucketId = process.env.ICPAY_BUCKET_ID || "1795273082803024223-1784"
  const canisterId =
    process.env.ICPAY_CANISTER_ID || "6vbhm-nqaaa-aaaan-q6muq-cai"
  const baseUrl =
    process.env.ICPAY_BUCKET_BASE_URL ||
    `https://cloud.icpay.app/cloud/${bucketName}`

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
  contentType = "application/octet-stream",
  bucketName,
}: UploadFileOptions): Promise<UploadFileResult> {
  const config = getICBucketConfig()
  const targetBucket = bucketName || config.bucketName
  const client = getICBucketClient()

  // Ensure path starts with "/"
  const normalizedPath = path.startsWith("/") ? path : `/${path}`

  // Convert Buffer to Uint8Array if needed
  const uint8Data =
    data instanceof Uint8Array
      ? data
      : new Uint8Array(Buffer.from(data))

  try {
    const result = await client.uploadFile({
      bucketId: targetBucket,
      path: normalizedPath,
      data: uint8Data,
      contentType,
      apiKey: config.apiKey,
    })

    const cdnUrl = `${config.baseUrl}${normalizedPath}`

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
  return `https://cloud.icpay.app/cloud/${targetBucket}${normalizedPath}`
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
