import dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

import fs from "fs"
import path from "path"
import { createPostAdmin, getPostBySlug } from "../lib/blog-db"
import { publishToLinkedIn } from "../lib/linkedin-publisher"

async function seedSocialSecurityPost() {
  console.log("📊 Seeding Social Security Benefit Cuts 2032 Policy & CBO Projections breakdown...")

  const slug = "social-security-benefit-cuts-2032-cbo-projections-policy-analysis"

  const existing = await getPostBySlug(slug)
  if (existing) {
    console.log(`⚠️ Post already exists at slug: ${slug}. Skipping duplicate insert.`)
    return existing
  }

  const mdPath = path.join(process.cwd(), "docs/blog/trending/social-security-benefit-cuts-2032-analysis.md")
  const content = fs.readFileSync(mdPath, "utf-8")

  const title = "The 2032 Social Security Benefit Cliff: CBO Projections, the 22% to 26% Automatic Cut, and Reform Solutions"
  const excerpt = "An actuarial and legislative breakdown of why the Social Security OASI Trust Fund is on track to exhaust reserves in 2032: examining the 24% automatic benefit reduction trigger, the demographic 2.3:1 cliff, and the policy levers Congress must weigh."

  const coverImage = "https://images.pexels.com/photos/259027/pexels-photo-259027.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  const coverImageAlt = "Financial reports, calculator and currency representing retirement planning"
  const coverImageCredit = "Photo via Pexels"

  const post = await createPostAdmin({
    title,
    slug,
    excerpt,
    content,
    cover_image: coverImage,
    cover_image_alt: coverImageAlt,
    cover_image_credit: coverImageCredit,
    category_id: 20, // System Architecture / Policy Economics
    published: true,
    featured: false,
    reading_time_minutes: 8,
    seo_title: "Social Security Benefit Cuts 2032: CBO Projections, 22-26% Cut Explained",
    seo_description: "Why Social Security faces a 2032 reserve exhaustion date: Congressional Budget Office and Trustees report breakdown on automatic benefit cuts, payroll tax caps, and retirement age reforms.",
    seo_keywords: "Social Security benefit cuts 2032, Social Security 2032, CBO Social Security report, OASI Trust Fund exhaustion, payroll tax cap, retirement age increase, Social Security reform",
  })

  console.log(`✅ Successfully seeded Social Security article!`)
  console.log(`Title: ${post.title}`)
  console.log(`Slug: ${post.slug}`)
  console.log(`URL: https://prasangapokharel.com.np/blog/${post.slug}`)

  try {
    const liRes = await publishToLinkedIn({
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      categoryName: "Macroeconomics & Policy",
      coverImageUrl: post.cover_image,
      readingTimeMinutes: post.reading_time_minutes || 8,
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

seedSocialSecurityPost().catch(console.error)
