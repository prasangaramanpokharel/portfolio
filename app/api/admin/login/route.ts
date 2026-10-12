import { NextResponse } from "next/server"
import { validateAdminLogin, generateAdminSession } from "@/lib/admin-auth"

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      )
    }

    if (!validateAdminLogin(email, password)) {
      return NextResponse.json(
        { error: "Invalid admin credentials" },
        { status: 401 }
      )
    }

    const token = generateAdminSession()
    const response = NextResponse.json({
      success: true,
      message: "Admin authentication successful",
      user: { email },
    })

    response.cookies.set("admin_session", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Admin login error:", error)
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    )
  }
}
