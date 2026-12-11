import { ICPDBClient } from "icpdb-sdk"

async function main() {
  const db = ICPDBClient.fromEnv()
  const tables = await db.listTables()
  const existing = new Set(tables.map((t) => t.name))

  if (!existing.has("leads")) {
    await db.createTable(
      "leads",
      [
        { name: "id", type: "Text", primaryKey: true },
        { name: "business_name", type: "Text" },
        { name: "website", type: "Text" },
        { name: "category", type: "Text" },
        { name: "location", type: "Text" },
        { name: "contact_name", type: "Text" },
        { name: "email", type: "Text" },
        { name: "phone", type: "Text" },
        { name: "status", type: "Text" },
        { name: "package_type", type: "Text" },
        { name: "quoted_price", type: "Int" },
        { name: "currency", type: "Text" },
        { name: "audit_score", type: "Int" },
        { name: "audit_note", type: "Text" },
        { name: "next_action", type: "Text" },
        { name: "next_action_date", type: "Text" },
        { name: "starred", type: "Bool" },
        { name: "notes", type: "Text" },
        { name: "created_at", type: "Text" },
        { name: "updated_at", type: "Text" },
      ],
      "id"
    )
    console.log("Created table: leads")
  }

  if (!existing.has("outreach_targets")) {
    await db.createTable(
      "outreach_targets",
      [
        { name: "id", type: "Text", primaryKey: true },
        { name: "title", type: "Text" },
        { name: "period", type: "Text" },
        { name: "channel", type: "Text" },
        { name: "target_value", type: "Int" },
        { name: "current_value", type: "Int" },
        { name: "unit", type: "Text" },
        { name: "period_key", type: "Text" },
        { name: "notes", type: "Text" },
        { name: "updated_at", type: "Text" },
      ],
      "id"
    )
    console.log("Created table: outreach_targets")
  }

  const now = new Date().toISOString()
  const today = now.slice(0, 10)

  const sampleLeads = [
    {
      id: "lead_agency_1",
      business_name: "Northfield Digital Agency",
      website: "https://northfield.example.com",
      category: "Web Agency",
      location: "London, UK",
      contact_name: "Oliver Grant",
      email: "oliver@northfield.example.com",
      phone: "+44 7700 900418",
      status: "new",
      package_type: "full_onchain",
      quoted_price: 350,
      currency: "USD",
      audit_score: 48,
      audit_note: "WordPress + high AWS hosting cost",
      next_action: "Pitch Onchain Migration",
      next_action_date: today,
      starred: true,
      notes: "Runs 12 client marketing sites on legacy VPS.",
      created_at: now,
      updated_at: now,
    },
    {
      id: "lead_agency_2",
      business_name: "Vertex SaaS Studio",
      website: "https://vertexstudio.example.com",
      category: "Product Studio",
      location: "Austin, TX",
      contact_name: "Maya Lin",
      email: "maya@vertexstudio.example.com",
      phone: "+1 512 555 0149",
      status: "contacted",
      package_type: "motoko_backend",
      quoted_price: 120,
      currency: "USD",
      audit_score: 64,
      audit_note: "Next.js on Vercel + Postgres egress",
      next_action: "Send ICPDB Demo",
      next_action_date: today,
      starred: true,
      notes: "Interested in zero-server canister hosting.",
      created_at: now,
      updated_at: now,
    },
    {
      id: "lead_agency_3",
      business_name: "Kestrel Commerce Labs",
      website: "https://kestrelcommerce.example.com",
      category: "Ecommerce Agency",
      location: "Toronto, CA",
      contact_name: "Liam Brooks",
      email: "liam@kestrelcommerce.example.com",
      phone: "+1 416 555 0192",
      status: "interested",
      package_type: "rust_backend",
      quoted_price: 170,
      currency: "USD",
      audit_score: 36,
      audit_note: "Slow PHP backend & plugin bloat",
      next_action: "Book 15m Discovery Call",
      next_action_date: today,
      starred: false,
      notes: "Requested Rust canister quote for client store.",
      created_at: now,
      updated_at: now,
    },
  ]

  for (const lead of sampleLeads) {
    await db.upsertRow("leads", lead)
  }
  console.log("Seeded 3 sample agency leads.")

  const defaultTargets = [
    {
      id: "target_daily_outreach",
      title: "Daily Agency Outreach",
      period: "daily",
      channel: "all",
      target_value: 20,
      current_value: 4,
      unit: "agencies",
      period_key: today,
      notes: "Reach out to 20 Web2 agencies/founders daily to move on-chain.",
      updated_at: now,
    },
    {
      id: "target_daily_calls",
      title: "Daily Discovery Calls & DMs",
      period: "daily",
      channel: "x_dm",
      target_value: 10,
      current_value: 2,
      unit: "DMs",
      period_key: today,
      notes: "Direct X/LinkedIn DMs with live Mission Onchain link.",
      updated_at: now,
    },
    {
      id: "target_weekly_outreach",
      title: "Weekly Agencies Contacted",
      period: "weekly",
      channel: "all",
      target_value: 100,
      current_value: 18,
      unit: "agencies",
      period_key: "2026-W50",
      notes: "100 agencies pitched per week across email, X, and WhatsApp.",
      updated_at: now,
    },
    {
      id: "target_weekly_revenue",
      title: "Weekly Onchain Revenue",
      period: "weekly",
      channel: "revenue",
      target_value: 1000,
      current_value: 170,
      unit: "USD",
      period_key: "2026-W50",
      notes: "Closed Mission Onchain deals ($50-$350+ packages).",
      updated_at: now,
    },
  ]

  for (const t of defaultTargets) {
    await db.upsertRow("outreach_targets", t)
  }
  console.log("Seeded 4 default outreach targets.")
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
