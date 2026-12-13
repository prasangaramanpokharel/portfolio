import { ICPDBClient, type HttpQueryFilter } from "icpdb-sdk"

let clientInstance: ICPDBClient | null = null

export function getIcpdb(): ICPDBClient {
  if (clientInstance) return clientInstance

  if (!process.env.ICPDB_URI && (!process.env.ICPDB_REST_URL || !process.env.ICPDB_DATABASE_ID || !process.env.ICPDB_AUTH_TOKEN)) {
    throw new Error(
      "Missing ICPDB configuration: ensure ICPDB_REST_URL, ICPDB_DATABASE_ID, and ICPDB_AUTH_TOKEN are set in environment variables."
    )
  }

  clientInstance = ICPDBClient.fromEnv(process.env, {
    maxCacheEntries: 2000,
    defaultTtlMs: 30_000,
  })
  return clientInstance
}

export interface IcpdbRowEnvelope {
  id: string
  version: number
  values: Record<string, unknown>
}

export async function icpdbQueryRows(
  table: string,
  options?: { filters?: HttpQueryFilter[]; limit?: number; cursor?: string }
): Promise<Record<string, unknown>[]> {
  const db = getIcpdb()
  const res = await db.query(table, {
    limit: options?.limit ?? 100,
    filters: options?.filters,
    cursor: options?.cursor,
  })
  return (res.rows || []).map((r) => {
    const env = r as unknown as IcpdbRowEnvelope
    return (env.values ?? r) as Record<string, unknown>
  })
}
