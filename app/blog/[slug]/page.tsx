import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getPostBySlug } from "@/lib/blog-db"
import { BlogPostView } from "@/components/blog/blog-post-view"

export const dynamic = "force-dynamic"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    return {
      title: "Article Not Found | Magic UI Blog",
    }
  }

  const title = post.seo_title || post.title
  const description = post.seo_description || post.excerpt

  return {
    title: `${title} | Magic UI Blog`,
    description,
    keywords: post.seo_keywords ? post.seo_keywords.split(",") : undefined,
    authors: post.author_name ? [{ name: post.author_name }] : undefined,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: post.published_at || post.created_at,
      images: post.cover_image ? [{ url: post.cover_image, alt: post.cover_image_alt || title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image ? [post.cover_image] : [],
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  return <BlogPostView post={post} />
}
