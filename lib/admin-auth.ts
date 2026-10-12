import { cookies } from "next/headers"

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "prasangaramanpokharel@gmail.com"
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "PrasangaAdmin2026!"
const SECRET = process.env.ADMIN_SESSION_SECRET || "neon_admin_jwt_secret_prasanga_dev_2026"

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get("admin_session")?.value
  if (!token) return false

  return token === Buffer.from(`${ADMIN_EMAIL}:${SECRET}`).toString("base64")
}

export function generateAdminSession(): string {
  return Buffer.from(`${ADMIN_EMAIL}:${SECRET}`).toString("base64")
}

export function validateAdminLogin(email: string, pass: string): boolean {
  return email.trim().toLowerCase() === ADMIN_EMAIL.trim().toLowerCase() && pass === ADMIN_PASSWORD
}
