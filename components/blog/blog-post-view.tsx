"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { CalendarGlassIcon as Calendar } from "@thesvg/ui-react/calendar"
import { ClockGlassIcon as Clock } from "@thesvg/ui-react/clock"
import { HeartGlassIcon as Heart } from "@thesvg/ui-react/heart"
import { MessageSquareGlassIcon as MessageSquare } from "@thesvg/ui-react/message-square"
import { SendGlassIcon as Send } from "@thesvg/ui-react/send"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { FaGithub, FaXTwitter, FaLinkedin } from "react-icons/fa6"
import type { Post, Comment } from "@/lib/blog-db"
import { MarkdownContent } from "@/components/blog/markdown-content"
import { extractTocFromMarkdown } from "@/lib/markdown-utils"
import { BlogCopyPageDropdown } from "@/components/blog/blog-copy-page-dropdown"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import useSWR from "swr"

interface BlogPostViewProps {
  post: Post
  relatedPosts?: Post[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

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

export function BlogPostView({ post, relatedPosts = [] }: BlogPostViewProps) {
  const [likes, setLikes] = React.useState(post.likes_count || 0)
  const [views, setViews] = React.useState(post.views_count || 0)
  const [hasLiked, setHasLiked] = React.useState(false)

  // Track unique view in background with 24h deduplication and geolocation
  React.useEffect(() => {
    const referrer = typeof document !== "undefined" ? document.referrer : ""
    fetch("/api/blog/track-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id, referrer }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data && typeof data.viewsCount === "number") {
          setViews(data.viewsCount)
        }
      })
      .catch(() => {})
  }, [post.id])

  // Sync likes with localStorage on mount
  React.useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(`blog_liked_${post.id}`)
      if (stored) {
        queueMicrotask(() => setHasLiked(true))
      }
    }
  }, [post.id])

  // Live SWR for automatic deduping, background caching, and live 3s polling
  const liveEnabled = process.env.NEXT_PUBLIC_ICPDB_LIVE !== "false"
  const liveIntervalMs = Number(process.env.NEXT_PUBLIC_ICPDB_LIVE_INTERVAL_MS || 3000)
  const { data: commentsData, mutate: mutateComments, isLoading: isLoadingComments } = useSWR(
    `/api/blog/comments?postId=${post.id}`,
    fetcher,
    {
      refreshInterval: liveEnabled ? liveIntervalMs : 0,
      revalidateOnFocus: true,
      dedupingInterval: 1500,
    }
  )
  const comments: Comment[] = commentsData?.comments || []

  // Comment Form state
  const [commentName, setCommentName] = React.useState("")
  const [commentEmail, setCommentEmail] = React.useState("")
  const [commentText, setCommentText] = React.useState("")
  const [submittingComment, setSubmittingComment] = React.useState(false)
  const [commentSuccess, setCommentSuccess] = React.useState(false)
  const [commentError, setCommentError] = React.useState("")

  // Table of Contents
  const toc = React.useMemo(() => {
    return extractTocFromMarkdown(post.content)
  }, [post.content])

  // Completely Non-blocking & Optimistic Like Handler
  const handleLike = () => {
    if (hasLiked) return
    setHasLiked(true)
    setLikes((prev) => prev + 1)
    if (typeof window !== "undefined") {
      localStorage.setItem(`blog_liked_${post.id}`, "true")
    }

    // Fire non-blocking async network request in background
    void fetch("/api/blog/like", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id }),
    })
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json()
          if (data.likes_count) setLikes(data.likes_count)
        }
      })
      .catch(() => {
        // Soft fail gracefully without resetting UI
      })
  }

  // Submit comment handler with SWR optimistic update
  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentName.trim() || !commentEmail.trim() || !commentText.trim()) {
      setCommentError("All fields are required")
      return
    }

    setSubmittingComment(true)
    setCommentError("")

    const newCommentPayload = {
      id: Date.now(),
      post_id: post.id,
      author_name: commentName.trim(),
      author_email: commentEmail.trim(),
      content: commentText.trim(),
      is_approved: true,
      created_at: new Date().toISOString(),
    }

    // Optimistic UI update via SWR
    mutateComments(
      { comments: [newCommentPayload, ...comments] },
      false
    )

    try {
      const res = await fetch("/api/blog/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          postId: post.id,
          authorName: commentName,
          authorEmail: commentEmail,
          content: commentText,
        }),
      })

      if (res.ok) {
        setCommentSuccess(true)
        setCommentText("")
        mutateComments() // Revalidate with server
        setTimeout(() => setCommentSuccess(false), 4000)
      } else {
        const err = await res.json()
        setCommentError(err.error || "Failed to submit comment")
        mutateComments() // Rollback
      }
    } catch {
      setCommentError("Failed to submit comment. Please try again.")
      mutateComments()
    } finally {
      setSubmittingComment(false)
    }
  }

  return (
    <div className="pt-8 sm:pt-12 pb-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Header / Breadcrumb navigation & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-2">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-border/70 hover:bg-muted text-foreground transition-colors mr-2"
          >
            <ArrowLeft className="size-3.5" />
            <span>All Articles</span>
          </Link>

          {post.category_name && (
            <Link
              href={`/blog?category=${post.category_slug}`}
              className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted/80 text-foreground hover:bg-muted transition-colors"
            >
              {post.category_name}
            </Link>
          )}

          <span className="text-muted-foreground/60">•</span>

          <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
            <Calendar className="size-3.5" />
            {formatDate(post.published_at || post.created_at)}
          </span>

          <span className="text-muted-foreground/60">•</span>

          <span className="flex items-center gap-1 text-muted-foreground text-xs">
            <Clock className="size-3.5" />
            {post.reading_time_minutes || 5} min read
          </span>
        </div>

        {/* Copy Page Action Dropdown */}
        <div className="shrink-0 self-start sm:self-auto">
          <BlogCopyPageDropdown post={post} />
        </div>
      </div>

      {/* Main Headline */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-foreground tracking-tight leading-tight mb-4">
        {post.title}
      </h1>

      {/* Subtitle / Excerpt Hook */}
      <p className="text-base sm:text-xl text-muted-foreground leading-relaxed max-w-3xl mb-8">
        {post.excerpt}
      </p>

      {/* High-res Cover Image */}
      <div className="relative aspect-video sm:aspect-21/9 w-full rounded-2xl overflow-hidden mb-12 border border-border/60 bg-muted/30 shadow-md">
        <Image
          src={post.cover_image}
          alt={post.cover_image_alt || post.title}
          fill
          unoptimized
          priority
          className="object-cover object-center"
        />
        {post.cover_image_credit && (
          <span className="absolute bottom-2 right-3 px-2 py-0.5 rounded bg-black/60 text-white text-[11px] backdrop-blur-xs font-mono">
            {post.cover_image_credit}
          </span>
        )}
      </div>

      {/* Article Body: 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Main Column: Content, Likes, Comments */}
        <div className="lg:col-span-8 space-y-12 min-w-0">
          {/* Markdown Content */}
          <MarkdownContent content={post.content} />

          {/* Social CTAs & Like Bar */}
          <div className="pt-8 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Button
                onClick={handleLike}
                variant={hasLiked ? "default" : "outline"}
                size="sm"
                className={`gap-2 rounded-full transition-colors ${
                  hasLiked ? "bg-rose-600 hover:bg-rose-700 text-white" : ""
                }`}
              >
                <Heart
                  className={`size-4 ${
                    hasLiked ? "fill-white text-white" : "text-rose-500 fill-rose-500/20"
                  }`}
                />
                <span>{likes} Likes</span>
              </Button>

              <BlogCopyPageDropdown post={post} />

              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-1.5 rounded-full px-2.5"
              >
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                    post.title
                  )}&url=${encodeURIComponent(
                    `https://prasangapokharel.com.np/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                  title="Share on X (Twitter)"
                >
                  <FaXTwitter className="size-3.5" />
                  <span className="hidden sm:inline">Post</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="gap-1.5 rounded-full px-2.5"
              >
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    `https://prasangapokharel.com.np/blog/${post.slug}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-foreground"
                  title="Share on LinkedIn"
                >
                  <FaLinkedin className="size-3.5 text-[#0A66C2]" />
                  <span className="hidden sm:inline">Share</span>
                </a>
              </Button>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span>{views} views</span>
              <span>•</span>
              <span>{comments.length} comments</span>
            </div>
          </div>

          {/* Comments Section */}
          <section className="pt-10 border-t border-border/60 space-y-8" id="comments">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="size-5 text-primary" />
                <h2 className="text-xl font-bold text-foreground">
                  Discussion ({comments.length})
                </h2>
              </div>
            </div>

            {/* Post a Comment Form */}
            <form
              onSubmit={handleSubmitComment}
              className="p-5 rounded-2xl border border-border/70 bg-card/70 space-y-4 shadow-sm"
            >
              <h3 className="text-sm font-semibold text-foreground">Join the conversation</h3>

              {commentError && (
                <div className="p-3 text-xs rounded-lg bg-destructive/10 text-destructive border border-destructive/20">
                  {commentError}
                </div>
              )}
              {commentSuccess && (
                <div className="p-3 text-xs rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                  Thanks for your comment! It has been posted.
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Input
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  placeholder="Your Name"
                  required
                  className="bg-background/80"
                />
                <Input
                  type="email"
                  value={commentEmail}
                  onChange={(e) => setCommentEmail(e.target.value)}
                  placeholder="Your Email (kept private)"
                  required
                  className="bg-background/80"
                />
              </div>

              <Textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="What are your thoughts on this architecture or topic?"
                rows={3}
                required
                className="bg-background/80 resize-none"
              />

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={submittingComment}
                  size="sm"
                  className="gap-2 bg-primary text-primary-foreground font-semibold"
                >
                  <Send className="size-3.5" />
                  {submittingComment ? "Posting..." : "Post Comment"}
                </Button>
              </div>
            </form>

            {/* Comments Stream */}
            <div className="space-y-4">
              {isLoadingComments ? (
                <div className="text-center py-6 text-xs text-muted-foreground">
                  Loading comments...
                </div>
              ) : comments.length === 0 ? (
                <div className="text-center py-8 text-sm text-muted-foreground border border-dashed border-border/60 rounded-xl">
                  No comments yet. Be the first to share your thoughts!
                </div>
              ) : (
                comments.map((cm) => (
                  <div
                    key={cm.id}
                    className="p-4 rounded-xl border border-border/50 bg-muted/20 space-y-2"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-foreground">
                        {cm.author_name}
                      </span>
                      <time className="text-muted-foreground font-mono text-[11px]">
                        {formatDate(cm.created_at)}
                      </time>
                    </div>
                    <p className="text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
                      {cm.content}
                    </p>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* Right Sticky Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            {/* Author Profile Card - Matching screenshot 2 */}
            <div className="p-5 rounded-2xl border border-border/70 bg-card/80 space-y-3 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="relative size-12 rounded-full overflow-hidden border border-border/60 bg-muted shrink-0">
                  <Image
                    src={post.author_avatar || "/pp.webp"}
                    alt={post.author_name || "Author"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm leading-tight">
                    {post.author_name || "Prasanga Pokharel"}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {post.author_role || "Full Stack Developer"}
                  </p>
                </div>
              </div>

              {post.author_bio && (
                <p className="text-xs text-muted-foreground leading-relaxed pt-1 border-t border-border/40">
                  {post.author_bio}
                </p>
              )}

              <div className="flex items-center gap-2 pt-1">
                {post.github_handle && (
                  <Button asChild variant="ghost" size="sm" className="h-7 text-xs px-2">
                    <a
                      href={`https://github.com/${post.github_handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                    >
                      <FaGithub className="size-3.5" />
                      <span>GitHub</span>
                    </a>
                  </Button>
                )}
                <Button asChild variant="ghost" size="sm" className="h-7 text-xs px-2">
                  <Link
                    href="/#skills"
                    className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground"
                  >
                    <span>View Profile</span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* "On this page" Table of Contents Box - Matching screenshot 2 */}
            {toc.length > 0 && (
              <div className="p-5 rounded-2xl border border-border/70 bg-card/80 space-y-3 shadow-xs">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  On this page
                </h4>
                <nav className="flex flex-col space-y-1.5 text-xs">
                  {toc.map((item, idx) => (
                    <a
                      key={`${item.id}-${idx}`}
                      href={`#${item.id}`}
                      className={`hover:text-primary transition-colors leading-relaxed ${
                        item.level === 3 ? "pl-3 text-muted-foreground/80" : "text-muted-foreground font-medium"
                      }`}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Action CTA Card - Matching screenshot 2 callout */}
            <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-3 shadow-xs">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <Sparkles className="size-4" />
                <span>Need Custom Architecture?</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Work directly with Prasanga to build high-performance web applications, distributed systems, and agent workflows.
              </p>
              <Button asChild size="sm" className="w-full bg-primary text-primary-foreground font-semibold shadow-xs">
                <Link href="/project">
                  <span>Start a Project</span>
                  <ArrowUpRight className="size-3.5 ml-1.5" />
                </Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>

      {/* Related Technical Articles Section */}
      {relatedPosts && relatedPosts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-border/60 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                Continue Reading
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                More production-grade engineering deep dives and architectural guides
              </p>
            </div>
            <Link
              href="/blog"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Explore all articles</span>
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.id}
                href={`/blog/${rel.slug}`}
                className="group flex flex-col rounded-2xl border border-border/70 bg-card/60 hover:bg-card hover:border-primary/40 transition-colors overflow-hidden p-4 space-y-3 shadow-xs"
              >
                {rel.cover_image && (
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-muted">
                    <Image
                      src={rel.cover_image}
                      alt={rel.title}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {rel.category_name && (
                    <span className="font-medium text-foreground/80">
                      {rel.category_name}
                    </span>
                  )}
                  <span>•</span>
                  <span>{rel.reading_time_minutes || 5} min read</span>
                </div>
                <h3 className="font-bold text-sm text-foreground line-clamp-2 group-hover:text-primary transition-colors leading-snug">
                  {rel.title}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {rel.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
