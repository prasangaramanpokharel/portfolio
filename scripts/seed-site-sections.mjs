import { ICPDBClient } from "icpdb-sdk"
import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

const url = process.env.ICPDB_REST_URL
const databaseId = process.env.ICPDB_DATABASE_ID
const token = process.env.ICPDB_AUTH_TOKEN

if (!url || !databaseId || !token) {
  throw new Error("Missing ICPDB env vars")
}

const db = ICPDBClient.connect({ url, databaseId, token })

async function main() {
  const existing = await db.listTables()
  const names = new Set(existing.map((t) => t.name))

  if (!names.has("site_sections")) {
    await db.createTable(
      "site_sections",
      [
        { name: "id", type: "Text", primaryKey: true },
        { name: "label", type: "Text" },
        { name: "badge", type: "Text", nullable: true },
        { name: "title", type: "Text" },
        { name: "subtitle", type: "Text", nullable: true },
        { name: "enabled", type: "Bool" },
        { name: "data_json", type: "Text" },
        { name: "updated_at", type: "Text" },
      ],
      "id"
    )
    console.log("Created table: site_sections")
  } else {
    console.log("Table exists: site_sections")
  }

  if (!names.has("newsletter_subscribers")) {
    await db.createTable(
      "newsletter_subscribers",
      [
        { name: "email", type: "Text", primaryKey: true },
        { name: "subscribed_at", type: "Text" },
      ],
      "email"
    )
    console.log("Created table: newsletter_subscribers")
  } else {
    console.log("Table exists: newsletter_subscribers")
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
