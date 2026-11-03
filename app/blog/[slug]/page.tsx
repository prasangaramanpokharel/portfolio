import type { Metadata } from "next"
import { notFound, redirect } from "next/navigation"
import { getPostBySlug, getRelatedPosts } from "@/lib/blog-db"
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
      title: "Article Not Found | Prasanga Pokharel",
    }
  }

  const title = post.seo_title || post.title
  const description = post.seo_description || post.excerpt
  const canonicalUrl = `https://prasangapokharel.com.np/blog/${post.slug}`
  const coverImage = post.cover_image || "https://prasangapokharel.com.np/pp.webp"

  return {
    title: `${title} | Prasanga Pokharel`,
    description,
    keywords: post.seo_keywords
      ? post.seo_keywords.split(",").map((k) => k.trim())
      : undefined,
    authors: post.author_name
      ? [{ name: post.author_name, url: "https://prasangapokharel.com.np" }]
      : [{ name: "Prasanga Pokharel", url: "https://prasangapokharel.com.np" }],
    creator: "Prasanga Pokharel",
    publisher: "Prasanga Pokharel",
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Prasanga Pokharel | Developer Blog",
      locale: "en_US",
      type: "article",
      publishedTime: post.published_at || post.created_at,
      modifiedTime: post.updated_at || post.created_at,
      authors: [post.author_name || "Prasanga Pokharel"],
      images: [
        {
          url: coverImage,
          width: 1200,
          height: 630,
          alt: post.cover_image_alt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@webdeveloperEN",
      images: [coverImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  if (slug.endsWith(".md")) {
    const cleanSlug = slug.replace(/\.md$/, "")
    redirect(`/api/blog/markdown?slug=${cleanSlug}`)
  }

  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = await getRelatedPosts(post.id, 3)

  const wordCount = post.content ? post.content.trim().split(/\s+/).length : 850

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: [post.cover_image || "https://prasangapokharel.com.np/pp.webp"],
    datePublished: post.published_at || post.created_at,
    dateModified: post.updated_at || post.created_at,
    wordCount,
    timeRequired: `PT${post.reading_time_minutes || 6}M`,
    keywords: post.seo_keywords || undefined,
    inLanguage: "en-US",
    author: {
      "@type": "Person",
      name: post.author_name || "Prasanga Pokharel",
      jobTitle: post.author_role || "Full Stack Software Developer",
      url: "https://prasangapokharel.com.np",
    },
    publisher: {
      "@type": "Organization",
      name: "Prasanga Pokharel",
      url: "https://prasangapokharel.com.np",
      logo: {
        "@type": "ImageObject",
        url: "https://prasangapokharel.com.np/pp.webp",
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
      <BlogPostView post={post} relatedPosts={relatedPosts} />
    </>
  )
}
