import { neon } from "@neondatabase/serverless"

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error("DATABASE_URL missing")
  process.exit(1)
}

const sql = neon(databaseUrl)

async function run() {
  console.log("Creating post_views table and indexes in Neon Postgres...")

  await sql`
    CREATE TABLE IF NOT EXISTS post_views (
      id SERIAL PRIMARY KEY,
      post_id INT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
      ip_address VARCHAR(45) NOT NULL,
      country VARCHAR(100),
      country_code VARCHAR(10),
      city VARCHAR(120),
      region VARCHAR(120),
      latitude DOUBLE PRECISION,
      longitude DOUBLE PRECISION,
      timezone VARCHAR(100),
      isp_org VARCHAR(200),
      is_mobile BOOLEAN DEFAULT false,
      is_vpn BOOLEAN DEFAULT false,
      user_agent TEXT,
      referrer TEXT,
      viewed_at TIMESTAMPTZ DEFAULT NOW()
    );
  `

  await sql`CREATE INDEX IF NOT EXISTS idx_post_views_post_id ON post_views(post_id);`
  await sql`CREATE INDEX IF NOT EXISTS idx_post_views_dedup ON post_views(post_id, ip_address, viewed_at DESC);`
  await sql`CREATE INDEX IF NOT EXISTS idx_post_views_country ON post_views(country_code);`
  await sql`CREATE INDEX IF NOT EXISTS idx_post_views_time ON post_views(viewed_at DESC);`

  console.log("✓ post_views table and indexes created successfully!")
}

run().catch(console.error)
