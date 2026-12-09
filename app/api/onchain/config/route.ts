import { NextResponse } from "next/server"
import { checkAdminAuth } from "@/lib/admin-auth"
import { getOnchainPlans, saveOnchainPlans, type OnchainPlan } from "@/lib/onchain-config"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const plans = await getOnchainPlans()
    return NextResponse.json({ success: true, plans })
  } catch (error) {
    console.error("Error fetching onchain config:", error)
    return NextResponse.json(
      { error: "Failed to load onchain pricing configuration" },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const plans = body?.plans as OnchainPlan[] | undefined

    if (!Array.isArray(plans) || plans.length === 0) {
      return NextResponse.json(
        { error: "Valid plans array is required" },
        { status: 400 }
      )
    }

    const sanitized: OnchainPlan[] = plans.map((p) => ({
      id: String(p.id),
      title: String(p.title).trim(),
      subtitle: String(p.subtitle).trim(),
      price: Math.max(0, Number(p.price) || 0),
      tag: p.tag ? String(p.tag).trim() : undefined,
      enabled: Boolean(p.enabled),
      iconName: (["globe", "layers", "cpu", "server"].includes(p.iconName)
        ? p.iconName
        : "globe") as OnchainPlan["iconName"],
    }))

    const updated = await saveOnchainPlans(sanitized)
    return NextResponse.json({ success: true, plans: updated })
  } catch (error) {
    console.error("Error updating onchain config:", error)
    return NextResponse.json(
      { error: "Failed to update onchain pricing configuration" },
      { status: 500 }
    )
  }
}
