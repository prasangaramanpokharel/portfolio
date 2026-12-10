import { getIcpdb, type IcpdbRowEnvelope } from "@/lib/icpdb"

export interface OnchainPlan {
  id: string
  title: string
  subtitle: string
  price: number
  tag?: string
  enabled: boolean
  iconName: "globe" | "layers" | "cpu" | "server"
}

export const DEFAULT_ONCHAIN_PLANS: OnchainPlan[] = [
  {
    id: "frontend-only",
    title: "Frontend Only",
    subtitle: "Deploy static or Next.js frontend to an ICP Asset Canister with HTTPS.",
    price: 50,
    enabled: true,
    iconName: "globe",
  },
  {
    id: "fullstack-motoko",
    title: "Frontend + Motoko Backend",
    subtitle: "Complete on-chain web app with frontend and Motoko canister state.",
    price: 80,
    tag: "Popular",
    enabled: true,
    iconName: "layers",
  },
  {
    id: "motoko-backend",
    title: "Motoko Backend Only",
    subtitle: "Dedicated Motoko smart contract canister and Candid API endpoints.",
    price: 50,
    enabled: true,
    iconName: "cpu",
  },
  {
    id: "fullstack-rust",
    title: "Full-Stack + Rust Backend",
    subtitle: "High-performance Rust canister backend paired with on-chain frontend.",
    price: 120,
    enabled: true,
    iconName: "server",
  },
]

let memoryFallbackPlans: OnchainPlan[] = DEFAULT_ONCHAIN_PLANS

export async function getOnchainPlans(): Promise<OnchainPlan[]> {
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("onchain_settings", "1")
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    if (raw?.plans_json) {
      const parsed =
        typeof raw.plans_json === "string"
          ? JSON.parse(raw.plans_json)
          : raw.plans_json
      if (Array.isArray(parsed) && parsed.length > 0) {
        memoryFallbackPlans = parsed as OnchainPlan[]
        return memoryFallbackPlans
      }
    }
  } catch (err) {
    console.warn("[onchain-config] Using fallback plans:", err)
  }
  return memoryFallbackPlans
}

export async function saveOnchainPlans(plans: OnchainPlan[]): Promise<OnchainPlan[]> {
  memoryFallbackPlans = plans
  try {
    const db = getIcpdb()
    await db.putRowByPk("onchain_settings", "1", {
      id: "1",
      plans_json: JSON.stringify(plans),
      updated_at: new Date().toISOString(),
    })
  } catch (err) {
    console.warn("[onchain-config] Saved to memory fallback (ICPDB error):", err)
  }
  return memoryFallbackPlans
}
