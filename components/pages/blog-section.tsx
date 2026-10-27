import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Clock, Calendar, Eye, BookOpen } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getPublishedPosts } from "@/lib/blog-db"

export async function BlogSection() {
  const { posts } = await getPublishedPosts({ limit: 3 })

  if (!posts || posts.length === 0) {
    return null
  }

  return (
    <section id="blog" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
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
              and autonomous AI agent systems.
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {posts.map((post) => {
            const formattedDate = post.published_at
              ? new Date(post.published_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Recent"

            return (
              <article
                key={post.id}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-card/60 backdrop-blur-md transition-all duration-300 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5"
              >
                <div>
                  {/* Cover Image Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40">
                    <Image
                      src={post.cover_image || "/pp.png"}
                      alt={post.cover_image_alt || post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />

                    {/* Category Badge overlay */}
                    {post.category_name && (
                      <div className="absolute top-3.5 left-3.5 z-10">
                        <Badge
                          variant="secondary"
                          className="bg-background/85 text-foreground backdrop-blur-md border border-border/60 text-[11px] font-medium"
                        >
                          {post.category_name}
                        </Badge>
                      </div>
                    )}

                    {/* Reading Time */}
                    <div className="absolute bottom-3 right-3.5 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border/50 text-[11px] font-mono text-muted-foreground">
                      <Clock className="size-3 text-primary" />
                      <span>{post.reading_time_minutes || 6} min read</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 sm:p-6 space-y-3">
                    {/* Meta Info */}
                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3 text-muted-foreground/80" />
                        <span>{formattedDate}</span>
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1.5">
                        <Eye className="size-3 text-muted-foreground/80" />
                        <span>{post.views_count || 1} views</span>
                      </span>
                    </div>

                    {/* Post Title */}
                    <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-200">
                      <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                        <span className="absolute inset-0 z-0" aria-hidden="true" />
                        {post.title}
                      </Link>
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                {/* Footer Bar */}
                <div className="p-5 sm:p-6 pt-0 mt-auto border-t border-border/30 pt-4 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2.5">
                    <div className="relative size-7 rounded-full overflow-hidden border border-border/60 bg-muted">
                      <Image
                        src={post.author_avatar || "/pp.png"}
                        alt={post.author_name || "Author"}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {post.author_name || "Prasanga"}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:underline">
                    <span>Read Article</span>
                    <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
