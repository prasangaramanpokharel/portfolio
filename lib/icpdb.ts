import { ICPDBClient, type HttpQueryFilter } from "icpdb-sdk"

const DEFAULT_REST_URL = "https://hri7g-eyaaa-aaaaa-qh23a-cai.raw.icp0.io"
const DEFAULT_DATABASE_ID = "db_607639788996369003"
const DEFAULT_AUTH_TOKEN = "Prasanga_user:pwd_607640979881978004"

let clientInstance: ICPDBClient | null = null

export function getIcpdb(): ICPDBClient {
  if (clientInstance) return clientInstance

  const url = process.env.ICPDB_REST_URL || DEFAULT_REST_URL
  const databaseId = process.env.ICPDB_DATABASE_ID || DEFAULT_DATABASE_ID
  const token = process.env.ICPDB_AUTH_TOKEN || DEFAULT_AUTH_TOKEN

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
