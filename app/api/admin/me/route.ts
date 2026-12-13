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
    database: {
      engine: "ICPDB Mainnet",
      databaseId: process.env.ICPDB_DATABASE_ID || "db_607639788996369003",
      sdk: "v0.2.1",
    },
  })
}
