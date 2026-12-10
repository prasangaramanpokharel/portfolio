import { ICPDBClient, type HttpQueryFilter } from "icpdb-sdk"

let clientInstance: ICPDBClient | null = null

export function getIcpdb(): ICPDBClient {
  if (clientInstance) return clientInstance

  const url = process.env.ICPDB_REST_URL
  const databaseId = process.env.ICPDB_DATABASE_ID
  const token = process.env.ICPDB_AUTH_TOKEN

  if (!url || !databaseId || !token) {
    throw new Error(
      "Missing ICPDB configuration: ensure ICPDB_REST_URL, ICPDB_DATABASE_ID, and ICPDB_AUTH_TOKEN are set in environment variables."
    )
  }

  clientInstance = ICPDBClient.connect({ url, databaseId, token })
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
