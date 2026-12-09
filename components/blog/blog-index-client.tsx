"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { BookOpenGlassIcon as BookOpen } from "@thesvg/ui-react/book-open"
import { ClockGlassIcon as Clock } from "@thesvg/ui-react/clock"
import { HeartGlassIcon as Heart } from "@thesvg/ui-react/heart"
import type { Post, Category } from "@/lib/blog-db"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

interface BlogIndexClientProps {
  initialPosts: Post[]
  categories: Category[]
  totalCount?: number
}

function formatDate(dateString: string | null): string {
  if (!dateString) return "Recently published"
  try {
    const d = new Date(dateString)
    return d.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return "Recently published"
  }
}

export function BlogIndexClient({
  initialPosts,
  categories,
}: BlogIndexClientProps) {
  const [activeCategory, setActiveCategory] = React.useState<string>("all")
  const [searchQuery, setSearchQuery] = React.useState<string>("")

  // Filter posts
  const filteredPosts = React.useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "all" || post.category_slug === activeCategory
      const query = searchQuery.toLowerCase().trim()
      const matchesSearch =
        query === "" ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [initialPosts, activeCategory, searchQuery])

  // Compute total count for "All"
  const allCount = initialPosts.length

  return (
    <div className="pt-12 sm:pt-16 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Blog Hero Header */}
      <div className="space-y-4 mb-8">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
          Blog by Prasanga
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl">
          Latest engineering insights, architectural deep dives, and modern system patterns by Prasanga Pokharel.
        </p>
      </div>

      {/* Category Pills & Search Row */}
      <div className="space-y-4 mb-10">
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {/* "All" Pill */}
          <Button
            variant={activeCategory === "all" ? "default" : "secondary"}
            size="sm"
            onClick={() => setActiveCategory("all")}
            className="rounded-full gap-2 text-xs sm:text-sm font-medium"
          >
            <span>All</span>
            <span
              className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                activeCategory === "all"
                  ? "bg-primary-foreground text-primary"
                  : "bg-background text-muted-foreground"
              }`}
            >
              {allCount}
            </span>
          </Button>

          {/* Individual Category Pills with Post Counts */}
          {categories.map((cat) => {
            const isActive = activeCategory === cat.slug
            const count = cat.post_count ?? 0
            return (
              <Button
                key={cat.id}
                variant={isActive ? "default" : "secondary"}
                size="sm"
                onClick={() => setActiveCategory(cat.slug)}
                className="rounded-full gap-2 text-xs sm:text-sm font-medium whitespace-nowrap"
              >
                <span>{cat.name}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isActive
                      ? "bg-primary-foreground text-primary"
                      : "bg-background text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              </Button>
            )
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, topic, or keyword..."
            className="pl-9 pr-14 h-10 bg-muted/30 border-border/60 text-sm focus-visible:ring-primary/40 rounded-xl"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setSearchQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground h-6 px-2"
            >
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Blog Cards 3-Column Grid - Exactly matching reference screenshot */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border/60 rounded-2xl bg-muted/20">
          <BookOpen className="size-10 text-muted-foreground/60 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-foreground">No articles found</h3>
          <p className="text-sm text-muted-foreground mt-1 max-w-sm mx-auto">
            Try adjusting your search query or switching to another category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col rounded-xl overflow-hidden transition-colors duration-200"
            >
              {/* Cover Image Container */}
              <Link
                href={`/blog/${post.slug}`}
                className="relative aspect-video w-full overflow-hidden rounded-lg bg-muted/40 block"
              >
                <Image
                  src={post.cover_image}
                  alt={post.cover_image_alt || post.title}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                {post.category_name && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wide bg-background/90 text-foreground backdrop-blur-md shadow-xs">
                    {post.category_name}
                  </span>
                )}
              </Link>

              {/* Card Body */}
              <div className="pt-4 flex flex-col flex-1 space-y-2">
                <Link href={`/blog/${post.slug}`} className="block group-hover:text-primary transition-colors">
                  <h2 className="text-lg sm:text-xl font-bold text-foreground leading-snug line-clamp-2">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="pt-2 mt-auto flex items-center justify-between text-xs text-muted-foreground">
                  <time dateTime={post.published_at || post.created_at}>
                    {formatDate(post.published_at || post.created_at)}
                  </time>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Clock className="size-3" />
                      {post.reading_time_minutes || 5} min
                    </span>
                    {(post.likes_count ?? 0) > 0 && (
                      <span className="flex items-center gap-1">
                        <Heart className="size-3 text-rose-500 fill-rose-500/20" />
                        {post.likes_count}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
