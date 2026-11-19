import crypto from "crypto"
import fs from "fs"
import path from "path"

interface ServiceAccountKey {
  client_email: string
  private_key: string
  [key: string]: unknown
}

let cachedKey: ServiceAccountKey | null = null

function loadServiceAccountKey(): ServiceAccountKey | null {
  if (cachedKey) return cachedKey

  // 1. Primary: Load from environment variable (standard on Vercel / Cloud)
  const envJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON
  if (envJson && envJson.trim().length > 0) {
    try {
      cachedKey = JSON.parse(envJson)
      return cachedKey
    } catch (e) {
      console.warn("Failed to parse GOOGLE_SERVICE_ACCOUNT_JSON:", e)
    }
  }

  // 2. Fallback: Only read from filesystem during local development
  if (process.env.NODE_ENV !== "production") {
    const candidatePaths = [
      path.join(process.cwd(), "docs", "seo", "google", "lithe-camp-450404-t4-0b0627465890.json"),
      path.join(process.cwd(), "google-service-account.json"),
    ]

    for (const filePath of candidatePaths) {
      try {
        if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
          const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf-8")
          cachedKey = JSON.parse(raw)
          return cachedKey
        }
      } catch (e) {
        console.warn(`Failed to read service account from ${filePath}:`, e)
      }
    }
  }

  return null
}

function base64url(str: string): string {
  return Buffer.from(str).toString("base64url")
}

/**
 * Exchanges service account private key for a Google OAuth2 access token
 */
async function getGoogleAccessToken(key: ServiceAccountKey): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = { alg: "RS256", typ: "JWT" }
  const claimSet = {
    iss: key.client_email,
    scope: "https://www.googleapis.com/auth/indexing",
    aud: "https://oauth2.googleapis.com/token",
    exp: now + 3600,
    iat: now,
  }

  const toSign = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(claimSet))}`
  const signer = crypto.createSign("RSA-SHA256")
  signer.update(toSign)
  const signature = signer.sign(key.private_key, "base64url")
  const jwt = `${toSign}.${signature}`

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `grant_type=urn:ietf:params:oauth:grant-type:jwt-bearer&assertion=${jwt}`,
  })

  if (!res.ok) {
    const errText = await res.text()
    throw new Error(`Failed to obtain Google access token: ${res.status} - ${errText}`)
  }

  const data = await res.json()
  return data.access_token
}

/**
 * Notifies Google Search Console Indexing API immediately of an added or updated URL.
 * Automatically accelerates Googlebot crawling.
 */
export async function notifyGoogleIndex(
  url: string,
  type: "URL_UPDATED" | "URL_DELETED" = "URL_UPDATED"
): Promise<{ success: boolean; status?: number; data?: unknown; error?: string }> {
  try {
    const key = loadServiceAccountKey()
    if (!key) {
      console.warn("[Google Indexing] Service account key not configured. Skipping indexing ping.")
      return { success: false, error: "Service account key not found" }
    }

    const token = await getGoogleAccessToken(key)

    const res = await fetch("https://indexing.googleapis.com/v3/urlNotifications:publish", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        url,
        type,
      }),
    })

    const data = await res.json()
    if (!res.ok) {
      console.error(`[Google Indexing] Error ${res.status} for ${url}:`, data)
      return { success: false, status: res.status, error: JSON.stringify(data) }
    }

    console.log(`[Google Indexing] Successfully submitted URL ${url} (status: ${res.status})`)
    return { success: true, status: res.status, data }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.error(`[Google Indexing] Exception indexing ${url}:`, message)
    return { success: false, error: message }
  }
}
