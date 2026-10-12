import { neon } from "@neondatabase/serverless"

const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://neondb_owner:npg_jMxpDbFkP4q2@ep-aged-truth-b4ugvgnp-pooler.c-6.us-east-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require"

export const sql = neon(databaseUrl)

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

export async function createInquiry(data: {
  service: string
  name: string
  email: string
  telegram?: string
  budget?: string
  timeline?: string
  details: string
}): Promise<Inquiry> {
  const result = await sql`
    INSERT INTO inquiries (
      service, name, email, telegram, budget, timeline, details, status, updated_at
    )
    VALUES (
      ${data.service},
      ${data.name},
      ${data.email},
      ${data.telegram || null},
      ${data.budget || null},
      ${data.timeline || null},
      ${data.details},
      'new',
      NOW()
    )
    RETURNING *
  `
  return result[0] as Inquiry
}

export async function getInquiries(params?: {
  status?: string
  search?: string
}): Promise<Inquiry[]> {
  const { status, search } = params || {}

  if (status && search) {
    const term = `%${search}%`
    const rows = await sql`
      SELECT * FROM inquiries
      WHERE status = ${status}
        AND (name ILIKE ${term} OR email ILIKE ${term} OR service ILIKE ${term} OR details ILIKE ${term})
      ORDER BY created_at DESC
    `
    return rows as Inquiry[]
  }

  if (status) {
    const rows = await sql`
      SELECT * FROM inquiries
      WHERE status = ${status}
      ORDER BY created_at DESC
    `
    return rows as Inquiry[]
  }

  if (search) {
    const term = `%${search}%`
    const rows = await sql`
      SELECT * FROM inquiries
      WHERE name ILIKE ${term} OR email ILIKE ${term} OR service ILIKE ${term} OR details ILIKE ${term}
      ORDER BY created_at DESC
    `
    return rows as Inquiry[]
  }

  const rows = await sql`
    SELECT * FROM inquiries
    ORDER BY created_at DESC
  `
  return rows as Inquiry[]
}

export async function getInquiryById(id: number): Promise<Inquiry | null> {
  const rows = await sql`
    SELECT * FROM inquiries
    WHERE id = ${id}
    LIMIT 1
  `
  return (rows[0] as Inquiry) || null
}

export async function updateInquiryStatus(
  id: number,
  status: string,
  notes?: string
): Promise<Inquiry | null> {
  const rows = await sql`
    UPDATE inquiries
    SET status = ${status},
        notes = COALESCE(${notes ?? null}, notes),
        updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `
  return (rows[0] as Inquiry) || null
}

export async function deleteInquiry(id: number): Promise<boolean> {
  await sql`
    DELETE FROM inquiries
    WHERE id = ${id}
  `
  return true
}

export async function getInquiryStats(): Promise<{
  total: number
  new: number
  contacted: number
  accepted: number
  completed: number
}> {
  const rows = await sql`
    SELECT
      COUNT(*)::int AS total,
      COUNT(*) FILTER (WHERE status = 'new')::int AS new,
      COUNT(*) FILTER (WHERE status = 'contacted')::int AS contacted,
      COUNT(*) FILTER (WHERE status = 'accepted')::int AS accepted,
      COUNT(*) FILTER (WHERE status = 'completed')::int AS completed
    FROM inquiries
  `
  return (
    (rows[0] as {
      total: number
      new: number
      contacted: number
      accepted: number
      completed: number
    }) || { total: 0, new: 0, contacted: 0, accepted: 0, completed: 0 }
  )
}
