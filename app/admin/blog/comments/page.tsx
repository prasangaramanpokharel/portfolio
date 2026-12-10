"use client"

import * as React from "react"
import Link from "next/link"
import { CircleCheckGlassIcon as CheckCircle2 } from "@thesvg/ui-react/circle-check"
import { CircleXGlassIcon as XCircle } from "@thesvg/ui-react/circle-x"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { AdminNav } from "@/components/admin/admin-nav"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import type { Comment } from "@/lib/blog-db"

import useSWR from "swr"

const fetcher = (url: string) => fetch(url, { cache: "no-store" }).then((res) => res.json())
const LIVE_ENABLED = process.env.NEXT_PUBLIC_ICPDB_LIVE !== "false"
const LIVE_INTERVAL_MS = Number(process.env.NEXT_PUBLIC_ICPDB_LIVE_INTERVAL_MS || 3000)

export default function AdminBlogCommentsPage() {
  const [search, setSearch] = React.useState("")
  const [liveMode, setLiveMode] = React.useState(LIVE_ENABLED)

  const { data, isLoading, mutate } = useSWR(
    "/api/blog/comments?admin=true",
    fetcher,
    {
      refreshInterval: liveMode ? LIVE_INTERVAL_MS : 0,
      revalidateOnFocus: true,
      dedupingInterval: 1500,
    }
  )

  const comments: Comment[] = React.useMemo(() => data?.comments || [], [data?.comments])

  const fetchComments = () => {
    mutate()
  }

  const handleToggleApproval = async (id: number) => {
    try {
      const res = await fetch("/api/blog/comments", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      })
      if (res.ok) fetchComments()
    } catch (err) {
      console.error("Error toggling approval:", err)
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this comment?")) return
    try {
      const res = await fetch(`/api/blog/comments?id=${id}`, {
        method: "DELETE",
      })
      if (res.ok) fetchComments()
    } catch (err) {
      console.error("Error deleting comment:", err)
    }
  }

  const filteredComments = React.useMemo(() => {
    const q = search.toLowerCase().trim()
    if (!q) return comments
    return comments.filter(
      (c) =>
        c.author_name.toLowerCase().includes(q) ||
        c.author_email.toLowerCase().includes(q) ||
        c.content.toLowerCase().includes(q) ||
        (c.post_title && c.post_title.toLowerCase().includes(q))
    )
  }, [comments, search])

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Comment Moderation
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Review, approve, and moderate reader comments across all published articles.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant={liveMode ? "secondary" : "outline"}
              size="sm"
              onClick={() => setLiveMode((prev) => !prev)}
              className="border-border/60 tabular-nums"
            >
              <span
                className={`size-2 rounded-full mr-1.5 ${
                  liveMode ? "bg-emerald-500 animate-pulse" : "bg-muted-foreground/40"
                }`}
              />
              <span>{liveMode ? `Live (${LIVE_INTERVAL_MS / 1000}s)` : "Live Paused"}</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={fetchComments}
              disabled={isLoading}
              className="border-border/60"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search comments by author, email, or content..."
            className="pl-9 h-9 text-xs sm:text-sm bg-card/80"
          />
        </div>

        <Card className="border-border/60 overflow-hidden shadow-xs">
          <Table>
            <TableHeader className="bg-muted/40">
              <TableRow>
                <TableHead>Author</TableHead>
                <TableHead>Article</TableHead>
                <TableHead className="w-1/3">Comment Content</TableHead>
                <TableHead className="text-center">Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-xs text-muted-foreground">
                    <RefreshCw className="size-4 animate-spin inline-block mr-2" />
                    Loading comments...
                  </TableCell>
                </TableRow>
              ) : filteredComments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-sm text-muted-foreground">
                    No comments found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredComments.map((cm) => (
                  <TableRow key={cm.id} className="hover:bg-muted/30">
                    <TableCell>
                      <div className="font-semibold text-foreground text-xs sm:text-sm">
                        {cm.author_name}
                      </div>
                      <div className="text-[11px] text-muted-foreground font-mono">
                        {cm.author_email}
                      </div>
                    </TableCell>

                    <TableCell>
                      <div className="text-xs font-medium text-foreground line-clamp-1">
                        {cm.post_title || "Article"}
                      </div>
                      {cm.post_slug && (
                        <Link
                          href={`/blog/${cm.post_slug}#comments`}
                          target="_blank"
                          className="text-[11px] text-primary hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                          <span>View on post</span>
                          <ExternalLink className="size-2.5" />
                        </Link>
                      )}
                    </TableCell>

                    <TableCell>
                      <p className="text-xs text-foreground/90 line-clamp-3 leading-relaxed">
                        {cm.content}
                      </p>
                    </TableCell>

                    <TableCell className="text-center">
                      <Button
                        variant={cm.is_approved ? "secondary" : "outline"}
                        size="xs"
                        onClick={() => handleToggleApproval(cm.id)}
                        className={`rounded-full text-xs font-medium h-6 px-2.5 ${
                          cm.is_approved
                            ? "text-emerald-500 bg-emerald-500/15 hover:bg-emerald-500/25 border-0"
                            : "text-amber-500 bg-amber-500/15 hover:bg-amber-500/25 border-0"
                        }`}
                      >
                        {cm.is_approved ? "Approved" : "Pending"}
                      </Button>
                    </TableCell>

                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleToggleApproval(cm.id)}
                          className="size-8 text-muted-foreground hover:text-foreground"
                          title={cm.is_approved ? "Reject comment" : "Approve comment"}
                        >
                          {cm.is_approved ? (
                            <XCircle className="size-4 text-amber-500" />
                          ) : (
                            <CheckCircle2 className="size-4 text-emerald-500" />
                          )}
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(cm.id)}
                          className="size-8 text-destructive hover:bg-destructive/10"
                          title="Delete comment"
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
