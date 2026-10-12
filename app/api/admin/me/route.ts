import { NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"

export async function GET() {
  const isAuthed = await checkAdminAuth()
  if (!isAuthed) {
    return NextResponse.json({ authenticated: false }, { status: 401 })
  }

  return NextResponse.json({
    authenticated: true,
    user: { email: process.env.ADMIN_EMAIL || "prasangaramanpokharel@gmail.com" },
    neon: {
      projectId: process.env.NEON_PROJECT_ID || "super-paper-70603320",
      branch: process.env.NEON_BRANCH || "production",
      database: "neondb",
    },
  })
}
