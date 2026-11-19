import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

import fs from "fs"
import path from "path"
import { createPostAdmin, getPostBySlug } from "../lib/blog-db"
import { publishToLinkedIn } from "../lib/linkedin-publisher"

async function seedBuccaneersBearsPost() {
  console.log("🏈 Seeding Buccaneers vs. Bears Week 9 Match Recap & Defense breakdown...")

  const slug = "buccaneers-vs-bears-week-9-recap-caleb-williams-mayfield-2026"

  const existing = await getPostBySlug(slug)
  if (existing) {
    console.log(`⚠️ Post already exists at slug: ${slug}. Skipping duplicate insert.`)
    return existing
  }

  const mdPath = path.join(process.cwd(), "docs/blog/trending/buccaneers-vs-bears-week-9-2026.md")
  const content = fs.readFileSync(mdPath, "utf-8")

  const title = "Bears vs. Buccaneers (Week 9): Chicago Stifles Mayfield in 17-6 Defensive Masterclass"
  const excerpt = "Full Sunday Night Football recap from Soldier Field: Caleb Williams hits Luther Burden III for a 56-yard touchdown as the Bears hold Baker Mayfield and Tampa Bay without a touchdown in a 17-6 defensive slugfest."

  const coverImage = "https://images.pexels.com/photos/1618269/pexels-photo-1618269.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  const coverImageAlt = "Night football stadium under bright stadium lights"
  const coverImageCredit = "Photo via Pexels"

  const post = await createPostAdmin({
    title,
    slug,
    excerpt,
    content,
    cover_image: coverImage,
    cover_image_alt: coverImageAlt,
    cover_image_credit: coverImageCredit,
    category_id: 20, // System Architecture / Sports Analytics
    published: true,
    featured: false,
    reading_time_minutes: 6,
    seo_title: "Bears vs. Buccaneers Week 9 2026: Caleb Williams, Baker Mayfield Stats & Highlights",
    seo_description: "Chicago Bears defeat Tampa Bay Buccaneers 17-6 on Sunday Night Football at Soldier Field: Caleb Williams 2 TDs, defense shuts down Baker Mayfield and Bucky Irving.",
    seo_keywords: "Bears vs Buccaneers, Caleb Williams, Baker Mayfield, Bucky Irving, Luther Burden III, Soldier Field, Sunday Night Football, Bears score today, NFL stats",
  })

  console.log(`✅ Successfully seeded Buccaneers vs. Bears article!`)
  console.log(`Title: ${post.title}`)
  console.log(`Slug: ${post.slug}`)
  console.log(`URL: https://prasangapokharel.com.np/blog/${post.slug}`)

  try {
    const liRes = await publishToLinkedIn({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      categoryName: "Sports & Analytics",
      coverImageUrl: post.cover_image,
      readingTimeMinutes: post.reading_time_minutes || 6,
    })
    if (liRes.success) {
      console.log(`🎉 Successfully broadcasted to LinkedIn! UGC Post ID: ${liRes.postId}`)
    } else {
      console.log(`ℹ️ LinkedIn broadcast skipped or unavailable: ${liRes.error}`)
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err)
    console.warn(`[LinkedIn Warning]:`, message)
  }

  return post
}

seedBuccaneersBearsPost().catch(console.error)
