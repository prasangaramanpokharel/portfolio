import type { Metadata } from "next"
import { getPublishedPosts, getCategoriesWithCounts } from "@/lib/blog-db"
import { BlogIndexClient } from "@/components/blog/blog-index-client"

export const metadata: Metadata = {
  title: "Blog by Prasanga | Engineering, Architecture & UI Design",
  description:
    "Engineering insights, React patterns, Next.js optimization guides, and AI agent architectures by Prasanga Pokharel.",
  openGraph: {
    title: "Blog by Prasanga | Engineering, Architecture & UI Design",
    description:
      "Engineering insights, React patterns, Next.js optimization guides, and AI agent architectures by Prasanga Pokharel.",
    type: "website",
  },
}

export const revalidate = 30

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
