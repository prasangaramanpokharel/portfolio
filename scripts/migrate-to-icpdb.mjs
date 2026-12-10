import { ICPDBClient } from "icpdb-sdk"
import fs from "fs"
import path from "path"
import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

const url = process.env.ICPDB_REST_URL
const databaseId = process.env.ICPDB_DATABASE_ID
const token = process.env.ICPDB_AUTH_TOKEN

if (!url || !databaseId || !token) {
  throw new Error("Missing ICPDB_REST_URL, ICPDB_DATABASE_ID, or ICPDB_AUTH_TOKEN in .env / .env.local")
}

const db = ICPDBClient.connect({ url, databaseId, token })

const TABLES = [
  {
    name: "inquiries",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "service", type: "Text" },
      { name: "name", type: "Text" },
      { name: "email", type: "Text" },
      { name: "telegram", type: "Text", nullable: true },
      { name: "budget", type: "Text", nullable: true },
      { name: "timeline", type: "Text", nullable: true },
      { name: "details", type: "Text" },
      { name: "status", type: "Text" },
      { name: "notes", type: "Text", nullable: true },
      { name: "created_at", type: "Text" },
      { name: "updated_at", type: "Text" },
    ],
  },
  {
    name: "onchain_settings",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "plans_json", type: "Text" },
      { name: "updated_at", type: "Text" },
    ],
  },
  {
    name: "categories",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "name", type: "Text" },
      { name: "slug", type: "Text" },
      { name: "description", type: "Text", nullable: true },
      { name: "created_at", type: "Text" },
    ],
  },
  {
    name: "posts",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "title", type: "Text" },
      { name: "slug", type: "Text" },
      { name: "excerpt", type: "Text" },
      { name: "content", type: "Text" },
      { name: "cover_image", type: "Text" },
      { name: "cover_image_alt", type: "Text", nullable: true },
      { name: "cover_image_credit", type: "Text", nullable: true },
      { name: "author_id", type: "Int" },
      { name: "category_id", type: "Int" },
      { name: "category_name", type: "Text" },
      { name: "category_slug", type: "Text" },
      { name: "author_name", type: "Text" },
      { name: "author_avatar", type: "Text" },
      { name: "author_role", type: "Text" },
      { name: "published", type: "Bool" },
      { name: "featured", type: "Bool" },
      { name: "reading_time_minutes", type: "Int" },
      { name: "views_count", type: "Int" },
      { name: "likes_count", type: "Int" },
      { name: "seo_title", type: "Text", nullable: true },
      { name: "seo_description", type: "Text", nullable: true },
      { name: "seo_keywords", type: "Text", nullable: true },
      { name: "tags_json", type: "Text", nullable: true },
      { name: "published_at", type: "Text", nullable: true },
      { name: "created_at", type: "Text" },
      { name: "updated_at", type: "Text" },
    ],
  },
  {
    name: "comments",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "post_id", type: "Int" },
      { name: "author_name", type: "Text" },
      { name: "author_email", type: "Text" },
      { name: "content", type: "Text" },
      { name: "is_approved", type: "Bool" },
      { name: "created_at", type: "Text" },
    ],
  },
  {
    name: "post_views",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "post_id", type: "Int" },
      { name: "ip_address", type: "Text" },
      { name: "country", type: "Text", nullable: true },
      { name: "country_code", type: "Text", nullable: true },
      { name: "city", type: "Text", nullable: true },
      { name: "region", type: "Text", nullable: true },
      { name: "is_mobile", type: "Bool" },
      { name: "is_vpn", type: "Bool" },
      { name: "user_agent", type: "Text", nullable: true },
      { name: "referrer", type: "Text", nullable: true },
      { name: "viewed_at", type: "Text" },
    ],
  },
  {
    name: "blog_settings",
    primaryKey: "id",
    columns: [
      { name: "id", type: "Text", primaryKey: true },
      { name: "auto_mode", type: "Bool" },
      { name: "cron_interval", type: "Text" },
      { name: "last_run_at", type: "Text", nullable: true },
      { name: "next_run_at", type: "Text", nullable: true },
      { name: "target_category_id", type: "Int", nullable: true },
      { name: "source_attribution", type: "Bool" },
      { name: "auto_publish_status", type: "Text" },
      { name: "last_error_message", type: "Text", nullable: true },
      { name: "last_post_id", type: "Int", nullable: true },
      { name: "total_auto_published", type: "Int" },
      { name: "created_at", type: "Text" },
      { name: "updated_at", type: "Text" },
    ],
  },
]

const DEFAULT_PLANS = [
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

function loadSeedData() {
  const seedFile = fs.readFileSync(path.join(process.cwd(), "lib", "seed-posts.ts"), "utf8")
  const catMatch = seedFile.match(/export const SEED_CATEGORIES: Category\[\] = (\[[\s\S]*?\])\r?\n\r?\nexport const SEED_POSTS/)
  const postMatch = seedFile.match(/export const SEED_POSTS: Post\[\] = (\[[\s\S]*\])\s*$/)
  if (!catMatch || !postMatch) {
    throw new Error("Could not parse lib/seed-posts.ts")
  }
  const categories = new Function(`return ${catMatch[1]}`)()
  const posts = JSON.parse(postMatch[1])
  return { categories, posts }
}

async function main() {
  console.log("1. Checking ICPDB health...")
  console.log("   Health:", await db.health())

  console.log("2. Ensuring all tables exist in ICPDB...")
  const existing = await db.listTables()
  const existingNames = new Set(existing.map((t) => t.name))
  for (const tbl of TABLES) {
    if (existingNames.has(tbl.name)) {
      console.log(`   - ${tbl.name}: already exists`)
    } else {
      await db.createTable(tbl.name, tbl.columns, tbl.primaryKey)
      console.log(`   - ${tbl.name}: created`)
    }
  }

  console.log("3. Seeding onchain_settings...")
  await db.putRowByPk("onchain_settings", "1", {
    id: "1",
    plans_json: JSON.stringify(DEFAULT_PLANS),
    updated_at: new Date().toISOString(),
  })
  console.log("   - onchain_settings seeded")

  console.log("4. Seeding blog_settings...")
  const now = new Date().toISOString()
  await db.putRowByPk("blog_settings", "1", {
    id: "1",
    auto_mode: false,
    cron_interval: "24h",
    last_run_at: null,
    next_run_at: null,
    target_category_id: 1,
    source_attribution: true,
    auto_publish_status: "idle",
    last_error_message: null,
    last_post_id: null,
    total_auto_published: 0,
    created_at: now,
    updated_at: now,
  })
  console.log("   - blog_settings seeded")

  const { categories, posts } = loadSeedData()

  console.log(`5. Seeding ${categories.length} categories...`)
  for (const cat of categories) {
    await db.putRowByPk("categories", String(cat.id), {
      id: String(cat.id),
      name: cat.name,
      slug: cat.slug,
      description: cat.description || "",
      created_at: cat.created_at || now,
    })
  }
  console.log("   - categories seeded")

  console.log(`6. Seeding ${posts.length} posts...`)
  for (const post of posts) {
    await db.putRowByPk("posts", String(post.id), {
      id: String(post.id),
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      content: post.content,
      cover_image: post.cover_image,
      cover_image_alt: post.cover_image_alt || null,
      cover_image_credit: post.cover_image_credit || "Pexels",
      author_id: Number(post.author_id || 1),
      category_id: Number(post.category_id),
      category_name: post.category_name || "Engineering",
      category_slug: post.category_slug || "react",
      author_name: post.author_name || "Prasanga Pokharel",
      author_avatar: post.author_avatar || "/pp.png",
      author_role: post.author_role || "Full Stack Software Developer",
      published: Boolean(post.published),
      featured: Boolean(post.featured),
      reading_time_minutes: Number(post.reading_time_minutes || 5),
      views_count: Number(post.views_count || 0),
      likes_count: Number(post.likes_count || 0),
      seo_title: post.seo_title || null,
      seo_description: post.seo_description || null,
      seo_keywords: post.seo_keywords || null,
      tags_json: JSON.stringify(post.tags || []),
      published_at: post.published_at || now,
      created_at: post.created_at || now,
      updated_at: post.updated_at || now,
    })
  }
  console.log("   - posts seeded")

  console.log("7. Final ICPDB table summary:")
  const finalTables = await db.listTables()
  for (const t of finalTables) {
    console.log(`   - ${t.name}: ${t.rowCount} rows (pk: ${t.primaryKey})`)
  }
}

main().catch((err) => {
  console.error("Migration failed:", err)
  process.exit(1)
})
