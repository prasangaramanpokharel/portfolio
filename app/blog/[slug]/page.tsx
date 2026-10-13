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
      title: "Article Not Found | Blog by Prasanga",
    }
  }

  const title = post.seo_title || post.title
  const description = post.seo_description || post.excerpt

  return {
    title: `${title} | Blog by Prasanga`,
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

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [post.cover_image],
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: {
      "@type": "Person",
      name: post.author_name || "Prasanga Pokharel",
      jobTitle: post.author_role || "Full Stack Software Developer",
      url: "https://prasangapokharel.com.np",
    },
    publisher: {
      "@type": "Organization",
      name: "Blog by Prasanga",
      logo: {
        "@type": "ImageObject",
        url: "https://prasangapokharel.com.np/pp.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://prasangapokharel.com.np/blog/${post.slug}`,
    },
  }

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://prasangapokharel.com.np",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: "https://prasangapokharel.com.np/blog",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://prasangapokharel.com.np/blog/${post.slug}`,
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <BlogPostView post={post} />
    </>
  )
}
