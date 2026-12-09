import { sql } from "@/lib/db"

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

async function ensureOnchainConfigTable() {
  await sql`
    CREATE TABLE IF NOT EXISTS onchain_settings (
      id INT PRIMARY KEY DEFAULT 1,
      plans JSONB NOT NULL,
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `
}

export async function getOnchainPlans(): Promise<OnchainPlan[]> {
  try {
    await ensureOnchainConfigTable()
    const rows = await sql`
      SELECT plans FROM onchain_settings WHERE id = 1 LIMIT 1;
    `
    if (rows && rows[0] && Array.isArray(rows[0].plans)) {
      memoryFallbackPlans = rows[0].plans as OnchainPlan[]
      return memoryFallbackPlans
    }
  } catch (err) {
    console.warn("[onchain-config] Using fallback plans:", err)
  }
  return memoryFallbackPlans
}

export async function saveOnchainPlans(plans: OnchainPlan[]): Promise<OnchainPlan[]> {
  memoryFallbackPlans = plans
  try {
    await ensureOnchainConfigTable()
    const jsonPlans = JSON.stringify(plans)
    await sql`
      INSERT INTO onchain_settings (id, plans, updated_at)
      VALUES (1, ${jsonPlans}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET plans = ${jsonPlans}::jsonb, updated_at = NOW();
    `
  } catch (err) {
    console.warn("[onchain-config] Saved to memory fallback (DB error):", err)
  }
  return memoryFallbackPlans
}
