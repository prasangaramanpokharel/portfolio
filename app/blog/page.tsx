import type { Metadata } from "next"
import { getPublishedPosts, getCategoriesWithCounts } from "@/lib/blog-db"
import { BlogIndexClient } from "@/components/blog/blog-index-client"

export const metadata: Metadata = {
  title: "Magic UI Blog | Engineering, Architecture & UI Design",
  description:
    "Explore in-depth engineering deep dives, React component patterns, Next.js optimization guides, and AI agent architectures by Prasanga Pokharel.",
  openGraph: {
    title: "Magic UI Blog | Engineering, Architecture & UI Design",
    description:
      "Explore in-depth engineering deep dives, React component patterns, Next.js optimization guides, and AI agent architectures.",
    type: "website",
  },
}

export const dynamic = "force-dynamic"

export default async function BlogPage() {
  const [postsData, categories] = await Promise.all([
    getPublishedPosts({ limit: 50 }),
    getCategoriesWithCounts(),
  ])

  return (
    <div className="min-h-screen bg-background text-foreground">
      <BlogIndexClient
        initialPosts={postsData.posts}
        categories={categories}
        totalCount={postsData.total}
      />
    </div>
  )
}
