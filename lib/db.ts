import { getIcpdb, icpdbQueryRows, type IcpdbRowEnvelope } from "@/lib/icpdb"

export interface Inquiry {
  id: number
  service: string
  name: string
  email: string
  telegram: string | null
  budget: string | null
  timeline: string | null
  details: string
  status: "new" | "contacted" | "accepted" | "completed" | "archived"
  notes: string | null
  created_at: string
  updated_at: string
}

function mapRowToInquiry(raw: Record<string, unknown>): Inquiry {
  return {
    id: Number(raw.id),
    service: String(raw.service || ""),
    name: String(raw.name || ""),
    email: String(raw.email || ""),
    telegram: raw.telegram ? String(raw.telegram) : null,
    budget: raw.budget ? String(raw.budget) : null,
    timeline: raw.timeline ? String(raw.timeline) : null,
    details: String(raw.details || ""),
    status: (raw.status as Inquiry["status"]) || "new",
    notes: raw.notes ? String(raw.notes) : null,
    created_at: String(raw.created_at || new Date().toISOString()),
    updated_at: String(raw.updated_at || new Date().toISOString()),
  }
}

export async function createInquiry(data: {
  service: string
  name: string
  email: string
  telegram?: string
  budget?: string
  timeline?: string
  details: string
}): Promise<Inquiry> {
  const db = getIcpdb()
  const idNum = Date.now()
  const idStr = String(idNum)
  const now = new Date().toISOString()

  const values = {
    id: idStr,
    service: data.service,
    name: data.name,
    email: data.email,
    telegram: data.telegram || null,
    budget: data.budget || null,
    timeline: data.timeline || null,
    details: data.details,
    status: "new",
    notes: null,
    created_at: now,
    updated_at: now,
  }

  await db.putRowByPk("inquiries", idStr, values)
  return mapRowToInquiry(values)
}

export async function getInquiries(params?: {
  status?: string
  search?: string
}): Promise<Inquiry[]> {
  try {
    const rows = await icpdbQueryRows("inquiries", { limit: 200 })
    let list = rows.map(mapRowToInquiry)

    if (params?.status && params.status !== "all") {
      list = list.filter((i) => i.status === params.status)
    }

    if (params?.search && params.search.trim() !== "") {
      const term = params.search.trim().toLowerCase()
      list = list.filter(
        (i) =>
          i.name.toLowerCase().includes(term) ||
          i.email.toLowerCase().includes(term) ||
          i.service.toLowerCase().includes(term) ||
          i.details.toLowerCase().includes(term)
      )
    }

    list.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    return list
  } catch (err) {
    console.warn("[db] getInquiries fallback:", err)
    return []
  }
}

export async function getInquiryById(id: number): Promise<Inquiry | null> {
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("inquiries", String(id))
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    return mapRowToInquiry(raw)
  } catch {
    return null
  }
}

export async function updateInquiryStatus(
  id: number,
  status: string,
  notes?: string
): Promise<Inquiry | null> {
  try {
    const db = getIcpdb()
    const patch: Record<string, unknown> = {
      status,
      updated_at: new Date().toISOString(),
    }
    if (notes !== undefined) {
      patch.notes = notes
    }
    const res = await db.patchRowByPk("inquiries", String(id), patch)
    const env = res as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res) as Record<string, unknown>
    return mapRowToInquiry(raw)
  } catch (err) {
    console.warn("[db] updateInquiryStatus error:", err)
    return null
  }
}

export async function deleteInquiry(id: number): Promise<boolean> {
  try {
    const db = getIcpdb()
    await db.deleteRowByPk("inquiries", String(id))
    return true
  } catch (err) {
    console.warn("[db] deleteInquiry error:", err)
    return false
  }
}

export async function getInquiryStats(): Promise<{
  total: number
  new: number
  contacted: number
  accepted: number
  completed: number
}> {
  const list = await getInquiries()
  return {
    total: list.length,
    new: list.filter((i) => i.status === "new").length,
    contacted: list.filter((i) => i.status === "contacted").length,
    accepted: list.filter((i) => i.status === "accepted").length,
    completed: list.filter((i) => i.status === "completed").length,
  }
}
