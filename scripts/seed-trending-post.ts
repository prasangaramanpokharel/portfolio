import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

import { executeAutoPilotPublish } from "@/lib/blog-auto-pilot"

async function main() {
  console.log("🚀 Starting Autonomous Article Generation from live trending USA/Global news...")
  const res = await executeAutoPilotPublish(true)
  if (res.success && res.post) {
    console.log("✅ Post Created Successfully!")
    console.log(`Title: ${res.post.title}`)
    console.log(`Slug: ${res.post.slug}`)
    console.log(`URL: https://prasangapokharel.com.np/blog/${res.post.slug}`)
    console.log(`Cover Image: ${res.post.cover_image}`)
  } else {
    console.error("❌ Failed:", res.error)
  }
}

main().catch(console.error)
