import { getIcpdb, icpdbQueryRows } from "./icpdb"

export type LeadStatus =
  | "new"
  | "contacted"
  | "interested"
  | "proposal_sent"
  | "negotiating"
  | "onchain_live"
  | "closed_lost"

export type LeadPackage =
  | "frontend_only"
  | "motoko_backend"
  | "rust_backend"
  | "full_onchain"
  | "custom"

export interface AgencyLead {
  id: string
  business_name: string
  website: string
  category: string
  location: string
  contact_name: string
  email: string
  phone: string
  status: LeadStatus
  package_type: LeadPackage
  quoted_price: number
  currency: string
  audit_score: number
  audit_note: string
  next_action: string
  next_action_date: string
  starred: boolean
  notes: string
  created_at: string
  updated_at: string
}

export interface OutreachTarget {
  id: string
  title: string
  period: "daily" | "weekly" | "monthly"
  channel: "all" | "email" | "x_dm" | "call" | "whatsapp" | "linkedin" | "revenue"
  target_value: number
  current_value: number
  unit: string
  period_key: string
  notes: string
  updated_at: string
}

export const LEAD_STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "interested", label: "Interested" },
  { value: "proposal_sent", label: "Proposal Sent" },
  { value: "negotiating", label: "Negotiating" },
  { value: "onchain_live", label: "Onchain Live" },
  { value: "closed_lost", label: "Closed Lost" },
]

export const LEAD_PACKAGE_OPTIONS: { value: LeadPackage; label: string; defaultPrice: number }[] = [
  { value: "frontend_only", label: "Frontend Only ($50)", defaultPrice: 50 },
  { value: "motoko_backend", label: "Motoko Backend ($100)", defaultPrice: 100 },
  { value: "rust_backend", label: "Rust Backend ($170)", defaultPrice: 170 },
  { value: "full_onchain", label: "Full Onchain Stack ($350)", defaultPrice: 350 },
  { value: "custom", label: "Custom Enterprise Quote", defaultPrice: 500 },
]

function mapRawToLead(raw: Record<string, unknown>): AgencyLead {
  const now = new Date().toISOString()
  return {
    id: String(raw.id || `lead_${Date.now()}`),
    business_name: String(raw.business_name || ""),
    website: String(raw.website || ""),
    category: String(raw.category || "Agency"),
    location: String(raw.location || ""),
    contact_name: String(raw.contact_name || ""),
    email: String(raw.email || ""),
    phone: String(raw.phone || ""),
    status: (String(raw.status || "new") as LeadStatus) || "new",
    package_type: (String(raw.package_type || "frontend_only") as LeadPackage) || "frontend_only",
    quoted_price: Number(raw.quoted_price ?? 50),
    currency: String(raw.currency || "USD"),
    audit_score: Math.min(100, Math.max(0, Number(raw.audit_score ?? 50))),
    audit_note: String(raw.audit_note || ""),
    next_action: String(raw.next_action || ""),
    next_action_date: String(raw.next_action_date || ""),
    starred: Boolean(raw.starred),
    notes: String(raw.notes || ""),
    created_at: String(raw.created_at || now),
    updated_at: String(raw.updated_at || now),
  }
}

function mapRawToTarget(raw: Record<string, unknown>): OutreachTarget {
  return {
    id: String(raw.id || `target_${Date.now()}`),
    title: String(raw.title || ""),
    period: (String(raw.period || "daily") as OutreachTarget["period"]) || "daily",
    channel: (String(raw.channel || "all") as OutreachTarget["channel"]) || "all",
    target_value: Number(raw.target_value ?? 10),
    current_value: Number(raw.current_value ?? 0),
    unit: String(raw.unit || "agencies"),
    period_key: String(raw.period_key || new Date().toISOString().slice(0, 10)),
    notes: String(raw.notes || ""),
    updated_at: String(raw.updated_at || new Date().toISOString()),
  }
}

export async function getAllLeads(): Promise<AgencyLead[]> {
  try {
    const rows = await icpdbQueryRows("leads", { limit: 1000 })
    return rows
      .map(mapRawToLead)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  } catch (err) {
    console.warn("[leads-db] getAllLeads error:", err)
    return []
  }
}

export async function upsertLead(input: Partial<AgencyLead> & { business_name: string }): Promise<AgencyLead> {
  const db = getIcpdb()
  const now = new Date().toISOString()
  const id =
    input.id?.trim() ||
    `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
  const record: AgencyLead = mapRawToLead({
    ...input,
    id,
    created_at: input.created_at || now,
    updated_at: now,
  })
  await db.upsertRow("leads", record as unknown as Record<string, unknown>)
  return record
}

export async function bulkImportLeads(
  items: Array<Partial<AgencyLead> & { business_name: string }>
): Promise<{ imported: number }> {
  if (items.length === 0) return { imported: 0 }
  const db = getIcpdb()
  const now = new Date().toISOString()
  const rows = items.slice(0, 500).map((item, idx) => {
    const id =
      item.id?.trim() ||
      `lead_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`
    return mapRawToLead({
      ...item,
      id,
      created_at: item.created_at || now,
      updated_at: now,
    }) as unknown as Record<string, unknown>
  })
  const res = await db.bulkInsertRows("leads", rows)
  return { imported: res.inserted ?? rows.length }
}

export async function patchLead(id: string, fields: Partial<AgencyLead>): Promise<void> {
  const db = getIcpdb()
  await db.patchRowByPk("leads", id, {
    ...fields,
    updated_at: new Date().toISOString(),
  })
}

export async function deleteLead(id: string): Promise<void> {
  const db = getIcpdb()
  await db.deleteRowByPk("leads", id)
}

export async function getAllTargets(): Promise<OutreachTarget[]> {
  try {
    const rows = await icpdbQueryRows("outreach_targets", { limit: 100 })
    return rows.map(mapRawToTarget)
  } catch (err) {
    console.warn("[leads-db] getAllTargets error:", err)
    return []
  }
}

export async function upsertTarget(
  input: Partial<OutreachTarget> & { title: string }
): Promise<OutreachTarget> {
  const db = getIcpdb()
  const id =
    input.id?.trim() ||
    `target_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
  const record = mapRawToTarget({
    ...input,
    id,
    updated_at: new Date().toISOString(),
  })
  await db.upsertRow("outreach_targets", record as unknown as Record<string, unknown>)
  return record
}

export async function incrementTargetProgress(id: string, delta: number): Promise<void> {
  const db = getIcpdb()
  await db.incrementColumn("outreach_targets", id, "current_value", delta)
  await db.patchRowByPk("outreach_targets", id, {
    updated_at: new Date().toISOString(),
  })
}

export async function deleteTarget(id: string): Promise<void> {
  const db = getIcpdb()
  await db.deleteRowByPk("outreach_targets", id)
}
