import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

import fs from "fs"
import path from "path"
import { createPostAdmin, getPostBySlug } from "../lib/blog-db"
import { publishToLinkedIn } from "../lib/linkedin-publisher"

async function seedPackersPatriotsPost() {
  console.log("🏈 Seeding Packers vs. Patriots Week 9 Match Analysis & Player Stats breakdown...")

  const slug = "packers-vs-patriots-week-9-recap-love-maye-stats-2026"

  const existing = await getPostBySlug(slug)
  if (existing) {
    console.log(`⚠️ Post already exists at slug: ${slug}. Skipping duplicate insert.`)
    return existing
  }

  const mdPath = path.join(process.cwd(), "docs/blog/trending/packers-vs-patriots-week-9-2026.md")
  const content = fs.readFileSync(mdPath, "utf-8")

  const title = "Packers vs. Patriots (Week 9): Love Explodes for 45-27 Shootout Win Over Maye"
  const excerpt = "Full match recap, player stats, and tactical breakdown from Gillette Stadium: Jordan Love posts an elite 153.2 passer rating with 372 yards as Green Bay forces four takeaways against Drake Maye and the Patriots."

  const coverImage = "https://images.pexels.com/photos/274520/pexels-photo-274520.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  const coverImageAlt = "Floodlit American football stadium game action"
  const coverImageCredit = "Photo via Pexels"

  const post = await createPostAdmin({
    title,
    slug,
    excerpt,
    content,
    cover_image: coverImage,
    cover_image_alt: coverImageAlt,
    cover_image_credit: coverImageCredit,
    category_id: 20, // System Architecture / Analytics / Match Breakdown
    published: true,
    featured: false,
    reading_time_minutes: 6,
    seo_title: "Packers vs. Patriots Week 9 2026: Box Score, Stats & Love vs. Maye Recap",
    seo_description: "In-depth breakdown of Green Bay Packers 45-27 victory over New England Patriots: Jordan Love 372 yds, Drake Maye 3 TDs, Xavier McKinney picks, and tactical film review.",
    seo_keywords: "Packers vs Patriots, Jordan Love, Drake Maye, Christian Gonzalez, Xavier McKinney, NFL Week 9 2026, Gillette Stadium, Packers score, Patriots stats",
  })

  console.log(`✅ Successfully seeded Packers vs. Patriots article!`)
  console.log(`Title: ${post.title}`)
  console.log(`Slug: ${post.slug}`)
  console.log(`URL: https://prasangapokharel.com.np/blog/${post.slug}`)

  try {
    const liRes = await publishToLinkedIn({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      categoryName: "Sports & Analytics",
      content: post.content,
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

seedPackersPatriotsPost().catch(console.error)
