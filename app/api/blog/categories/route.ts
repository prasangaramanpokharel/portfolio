import { NextResponse } from "next/server"
import { getCategoriesWithCounts, getAllCategoriesAdmin } from "@/lib/blog-db"

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const isAdmin = searchParams.get("admin") === "true"

    if (isAdmin) {
      const categories = await getAllCategoriesAdmin()
      return NextResponse.json({ categories })
    }

    const categories = await getCategoriesWithCounts()
    return NextResponse.json({ categories })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
