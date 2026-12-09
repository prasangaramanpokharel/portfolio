"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import useSWR from "swr"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { ClockGlassIcon as Clock } from "@thesvg/ui-react/clock"
import { BookOpenGlassIcon as BookOpen } from "@thesvg/ui-react/book-open"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export interface LatestBlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  cover_image: string
  cover_image_alt?: string
  reading_time_minutes?: number
  views_count?: number
  published_at?: string
  category_name?: string
  author_name?: string
  author_avatar?: string
}

function formatDate(dateStr?: string) {
  if (!dateStr) return "Recent"
  try {
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return "Recent"
  }
}

export function BlogSection() {
  const { data, isLoading } = useSWR<{ success: boolean; posts: LatestBlogPost[] }>(
    "/api/blog/latest?limit=3",
    fetcher,
    {
      revalidateOnFocus: true,
      dedupingInterval: 10000,
    }
  )

  const posts = data?.posts || []

  return (
    <section id="blog" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Engineering Desk
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Latest Architecture &amp; Systems Insights
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              In-depth engineering analyses on zero-downtime database migrations, high-throughput Go backends,
              and modern full-stack performance.
            </p>
          </div>

          <div className="shrink-0">
            <Button asChild variant="outline" className="h-10 px-5 gap-2 border-border/60 hover:bg-accent/60 font-semibold cursor-pointer">
              <Link href="/blog">
                <span>View All Articles</span>
                <ArrowUpRight className="size-4 text-primary" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Latest Blog Posts Grid */}
        {isLoading && posts.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col space-y-3">
                <div className="aspect-video w-full rounded-xl bg-muted/40 animate-pulse" />
                <div className="h-4 w-3/4 rounded bg-muted/40 animate-pulse" />
                <div className="h-3 w-full rounded bg-muted/30 animate-pulse" />
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-border/60 rounded-2xl bg-muted/20">
            <BookOpen className="size-8 text-muted-foreground/60 mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No articles published yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group flex flex-col rounded-xl overflow-hidden"
              >
                {/* Cover Image Container */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted/40 block"
                >
                  <Image
                    src={post.cover_image}
                    alt={post.cover_image_alt || post.title}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                  />
                  {post.category_name && (
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-semibold tracking-wide bg-background/90 text-foreground backdrop-blur-md border border-border/40">
                      {post.category_name}
                    </span>
                  )}
                </Link>

                {/* Card Body */}
                <div className="pt-4 flex flex-col flex-1 space-y-2">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block group-hover:text-primary transition-colors"
                  >
                    <h3 className="text-lg sm:text-xl font-bold text-foreground leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="pt-2 mt-auto flex items-center justify-between text-xs text-muted-foreground font-mono">
                    <time dateTime={post.published_at}>
                      {formatDate(post.published_at)}
                    </time>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {post.reading_time_minutes || 6} min read
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
