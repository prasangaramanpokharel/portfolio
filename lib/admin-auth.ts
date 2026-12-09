import { cookies } from "next/headers"
import crypto from "crypto"

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "prasangaramanpokharel@gmail.com"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "PrasangaAdmin2026!"
const SECRET = process.env.ADMIN_SESSION_SECRET || "neon_admin_jwt_secret_prasanga_dev_2026"

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_session")?.value
  if (!token) return false

  const expected = generateAdminSession()
  const tokenBuf = Buffer.from(token)
  const expectedBuf = Buffer.from(expected)

  if (tokenBuf.length !== expectedBuf.length) return false
  return crypto.timingSafeEqual(tokenBuf, expectedBuf)
}

export function generateAdminSession(): string {
  return Buffer.from(`${ADMIN_EMAIL}:${SECRET}`).toString("base64")
}

export function validateAdminLogin(email: string, pass: string): boolean {
  const normalizedInput = email.trim().toLowerCase()
  const normalizedAdmin = ADMIN_EMAIL.trim().toLowerCase()

  const emailBuf = Buffer.from(normalizedInput)
  const adminEmailBuf = Buffer.from(normalizedAdmin)
  const passBuf = Buffer.from(pass)
  const adminPassBuf = Buffer.from(ADMIN_PASSWORD)

  const emailMatch =
    emailBuf.length === adminEmailBuf.length &&
    crypto.timingSafeEqual(emailBuf, adminEmailBuf)
  const passMatch =
    passBuf.length === adminPassBuf.length &&
    crypto.timingSafeEqual(passBuf, adminPassBuf)

  return emailMatch && passMatch
}
