"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { PlusGlassIcon as Plus } from "@thesvg/ui-react/plus"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { EyeGlassIcon as Eye } from "@thesvg/ui-react/eye"
import { HeartGlassIcon as Heart } from "@thesvg/ui-react/heart"
import { MessageSquareGlassIcon as MessageSquare } from "@thesvg/ui-react/message-square"
import { SquarePenGlassIcon as Edit } from "@thesvg/ui-react/square-pen"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import type { Post, Category } from "@/lib/blog-db"
import { AdminNav } from "@/components/admin/admin-nav"
import { AutoPilotHeaderControl } from "@/components/admin/auto-pilot-header-control"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"

import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminBlogPage() {
  const [search, setSearch] = React.useState("")
  const [categoryFilter, setCategoryFilter] = React.useState("all")
  const [isIndexing, setIsIndexing] = React.useState(false)
  const [indexSuccess, setIndexSuccess] = React.useState<string | null>(null)

  const handleBatchGoogleIndex = async () => {
    setIsIndexing(true)
    setIndexSuccess(null)
    try {
      const res = await fetch("/api/blog/indexing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batchAll: true }),
      })
      const json = await res.json()
      if (json.success) {
        setIndexSuccess(`Successfully submitted ${json.count} pages to Google Indexing API!`)
        setTimeout(() => setIndexSuccess(null), 7000)
      } else {
        alert(json.error || "Failed to index")
      }
    } catch (err: unknown) {
      alert("Error: " + (err instanceof Error ? err.message : String(err)))
    } finally {
      setIsIndexing(false)
    }
  }

  const { data, isLoading, mutate } = useSWR(
    "/api/blog/posts?admin=true",
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 10000 }
  )

  const posts: Post[] = React.useMemo(() => data?.posts || [], [data?.posts])
  const categories: Category[] = React.useMemo(() => data?.categories || [], [data?.categories])

  const fetchPosts = () => {
    mutate()
  }

  // Toggle publish
  const handleTogglePublish = async (id: number) => {
    try {
      const res = await fetch(`/api/blog/posts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle-publish" }),
      })
      if (res.ok) {
        fetchPosts()
      }
    } catch (err) {
      console.error("Error toggling publish:", err)
    }
  }

  // Delete post
  const handleDeletePost = async (id: number, title: string) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) return
    try {
      const res = await fetch(`/api/blog/posts/${id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        fetchPosts()
      }
    } catch (err) {
      console.error("Error deleting post:", err)
    }
  }

  // Filtered posts
  const filteredPosts = React.useMemo(() => {
    return posts.filter((p) => {
      const matchesCategory =
        categoryFilter === "all" || String(p.category_id) === categoryFilter
      const query = search.toLowerCase().trim()
      const matchesSearch =
        query === "" ||
        p.title.toLowerCase().includes(query) ||
        p.slug.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [posts, categoryFilter, search])

  // Stats
  const stats = React.useMemo(() => {
    return {
      total: posts.length,
      published: posts.filter((p) => p.published).length,
      views: posts.reduce((acc, p) => acc + (p.views_count || 0), 0),
      likes: posts.reduce((acc, p) => acc + (p.likes_count || 0), 0),
      comments: posts.reduce((acc, p) => acc + (p.comment_count || 0), 0),
    }
  }, [posts])

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Blog Post Management
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Create, edit, generate with AI, and manage published articles in 3NF schema.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBatchGoogleIndex}
              disabled={isIndexing}
              className="border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 font-semibold"
              title="Ping Google Search Console Indexing API for all published posts"
            >
              <Globe className={`size-3.5 mr-1.5 ${isIndexing ? "animate-spin text-primary" : "text-primary"}`} />
              <span>{isIndexing ? "Indexing..." : "Google Index Sync"}</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={fetchPosts}
              disabled={isLoading}
              className="border-border/60"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>

            <Button asChild size="sm" className="bg-primary text-primary-foreground font-semibold shadow-xs">
              <Link href="/admin/blog/create">
                <Plus className="size-4 mr-1.5" />
                <span>New Article</span>
              </Link>
            </Button>
          </div>
        </div>

        {indexSuccess && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="size-4 shrink-0 text-emerald-500" />
              <span>{indexSuccess}</span>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setIndexSuccess(null)}
              className="text-muted-foreground hover:text-foreground text-xs h-6 px-2"
            >
              Dismiss
            </Button>
          </div>
        )}

        {/* Auto-Pilot 24h AI Engine Control */}
        <AutoPilotHeaderControl />

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <Card className="p-3.5 border-border/60 bg-card/70 space-y-1">
            <span className="text-xs text-muted-foreground font-medium">Total Posts</span>
            <div className="text-xl font-extrabold text-foreground">{stats.total}</div>
          </Card>
          <Card className="p-3.5 border-border/60 bg-card/70 space-y-1">
            <span className="text-xs text-muted-foreground font-medium">Published</span>
            <div className="text-xl font-extrabold text-emerald-500">{stats.published}</div>
          </Card>
          <Card className="p-3.5 border-border/60 bg-card/70 space-y-1">
            <span className="text-xs text-muted-foreground font-medium">Total Views</span>
            <div className="text-xl font-extrabold text-foreground">{stats.views}</div>
          </Card>
          <Card className="p-3.5 border-border/60 bg-card/70 space-y-1">
            <span className="text-xs text-muted-foreground font-medium">Total Likes</span>
            <div className="text-xl font-extrabold text-rose-500">{stats.likes}</div>
          </Card>
          <Card className="p-3.5 border-border/60 bg-card/70 space-y-1 col-span-2 sm:col-span-1">
            <span className="text-xs text-muted-foreground font-medium">Comments</span>
            <div className="text-xl font-extrabold text-primary">{stats.comments}</div>
          </Card>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or slug..."
              className="pl-9 h-9 text-xs sm:text-sm bg-card/80"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            <Button
              variant={categoryFilter === "all" ? "default" : "secondary"}
              size="xs"
              onClick={() => setCategoryFilter("all")}
              className="rounded-full text-xs font-medium whitespace-nowrap h-7"
            >
              All Categories
            </Button>
            {categories.map((c) => (
              <Button
                key={c.id}
                variant={categoryFilter === String(c.id) ? "default" : "secondary"}
                size="xs"
                onClick={() => setCategoryFilter(String(c.id))}
                className="rounded-full text-xs font-medium whitespace-nowrap h-7"
              >
                {c.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Posts Table */}
        <Card className="border-border/60 overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead className="w-16">Cover</TableHead>
                <TableHead>Title & Slug</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-center">Stats</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-xs text-muted-foreground">
                    <RefreshCw className="size-4 animate-spin inline-block mr-2" />
                    Loading articles from Neon Postgres...
                  </TableCell>
                </TableRow>
              ) : filteredPosts.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-sm text-muted-foreground">
                    No articles found matching filters.
                  </TableCell>
                </TableRow>
              ) : (
                filteredPosts.map((post) => (
                  <TableRow key={post.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="relative size-12 rounded-lg overflow-hidden border border-border/50 bg-muted/30">
                        <Image
                          src={post.cover_image}
                          alt={post.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      </div>
                    </TableCell>

                    <TableCell className="max-w-md">
                      <div className="font-semibold text-foreground text-sm line-clamp-1">
                        {post.title}
                      </div>
                      <div className="text-[11px] font-mono text-muted-foreground line-clamp-1">
                        /blog/{post.slug}
                      </div>
                    </TableCell>

                    <TableCell>
                      <Badge variant="outline" className="text-xs font-normal">
                        {post.category_name || "General"}
                      </Badge>
                    </TableCell>

                    <TableCell>
                      <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1" title="Views">
                          <Eye className="size-3" />
                          {post.views_count || 0}
                        </span>
                        <span className="flex items-center gap-1" title="Likes">
                          <Heart className="size-3 text-rose-500" />
                          {post.likes_count || 0}
                        </span>
                        <span className="flex items-center gap-1" title="Comments">
                          <MessageSquare className="size-3 text-primary" />
                          {post.comment_count || 0}
                        </span>
                      </div>
                    </TableCell>

                    <TableCell className="text-center">
                      <Button
                        variant={post.published ? "secondary" : "outline"}
                        size="xs"
                        onClick={() => handleTogglePublish(post.id)}
                        className={`rounded-full text-xs font-medium h-6 px-2.5 ${
                          post.published
                            ? "bg-emerald-500/15 text-emerald-500 hover:bg-emerald-500/25 border-0"
                            : "bg-amber-500/15 text-amber-500 hover:bg-amber-500/25 border-0"
                        }`}
                        title="Click to toggle publish status"
                      >
                        {post.published ? "Published" : "Draft"}
                      </Button>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {post.published && (
                          <Button asChild variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground">
                            <Link href={`/blog/${post.slug}`} target="_blank" title="View live article">
                              <ExternalLink className="size-3.5" />
                            </Link>
                          </Button>
                        )}

                        <Button asChild variant="ghost" size="icon" className="size-8 text-muted-foreground hover:text-foreground">
                          <Link href={`/admin/blog/edit/${post.id}`} title="Edit article">
                            <Edit className="size-3.5" />
                          </Link>
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeletePost(post.id, post.title)}
                          className="size-8 text-destructive hover:bg-destructive/10"
                          title="Delete article"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      </main>
    </div>
  )
}
