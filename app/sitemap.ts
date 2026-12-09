import { MetadataRoute } from "next"
import { sql } from "@/lib/db"
import { SEED_POSTS } from "@/lib/seed-posts"

export const revalidate = 3600 // Cache and revalidate every hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://prasangapokharel.com.np"

  // High-priority core site routes
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/project`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/platform-onchain/create`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/move-to-onchain`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/resume`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ]

  try {
    const posts = await sql`
      SELECT slug, updated_at, published_at 
      FROM posts 
      WHERE published = true 
      ORDER BY id DESC;
    `

    if (posts && posts.length > 0) {
      const postRoutes: MetadataRoute.Sitemap = (
        posts as Array<{ slug: string; updated_at?: string; published_at?: string }>
      ).map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated_at || post.published_at || Date.now()),
        changeFrequency: "weekly",
        priority: 0.8,
      }))

      return [...staticRoutes, ...postRoutes]
    }
  } catch (error) {
    console.error("Error generating dynamic sitemap from DB, using seed fallback:", error)
  }

  const seedRoutes: MetadataRoute.Sitemap = SEED_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at || post.published_at || Date.now()),
    changeFrequency: "weekly",
    priority: 0.8,
  }))

  return [...staticRoutes, ...seedRoutes]
}
