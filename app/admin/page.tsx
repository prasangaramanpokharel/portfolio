"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ShieldGlassIcon as Shield } from "@thesvg/ui-react/shield"
import { LockGlassIcon as Lock } from "@thesvg/ui-react/lock"
import { MailGlassIcon as Mail } from "@thesvg/ui-react/mail"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { DatabaseGlassIcon as Database } from "@thesvg/ui-react/database"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
import { EyeGlassIcon as Eye } from "@thesvg/ui-react/eye"
import { CircleAlertGlassIcon as AlertCircle } from "@thesvg/ui-react/circle-alert"
import { InboxGlassIcon as Inbox } from "@thesvg/ui-react/inbox"
import { FileTextGlassIcon as FileText } from "@thesvg/ui-react/file-text"
import { PlusGlassIcon as Plus } from "@thesvg/ui-react/plus"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import type { Inquiry } from "@/lib/db"
import type { Post } from "@/lib/blog-db"
import { AdminNav } from "@/components/admin/admin-nav"
import { AutoPilotHeaderControl } from "@/components/admin/auto-pilot-header-control"
import useSWR from "swr"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminUser, setAdminUser] = React.useState<{ email: string } | null>(null)
  const [icpdbInfo, setIcpdbInfo] = React.useState<{
    engine: string
    databaseId: string
    sdk: string
  } | null>(null)

  // Login form state
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [loginLoading, setLoginLoading] = React.useState(false)
  const [loginError, setLoginError] = React.useState("")

  // Filter state for inquiries
  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [selectedInquiry, setSelectedInquiry] = React.useState<Inquiry | null>(null)
  const [notesDraft, setNotesDraft] = React.useState("")
  const [savingNotes, setSavingNotes] = React.useState(false)
  const [isIndexing, setIsIndexing] = React.useState(false)
  const [indexFeedback, setIndexFeedback] = React.useState<string | null>(null)

  // Check auth on load
  const checkSession = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me")
      const data = await res.json()
      if (res.ok && data.authenticated) {
        setIsAuthenticated(true)
        setAdminUser(data.user)
        setIcpdbInfo(data.database)
      } else {
        setIsAuthenticated(false)
      }
    } catch {
      setIsAuthenticated(false)
    }
  }, [])

  React.useEffect(() => {
    queueMicrotask(() => {
      checkSession()
    })
  }, [checkSession])

  // Overview data from unified API
  const { data: overviewData, mutate: mutateOverview, isLoading: overviewLoading } = useSWR(
    isAuthenticated ? "/api/admin/overview" : null,
    fetcher,
    { refreshInterval: 20000, dedupingInterval: 6000 }
  )

  // Inquiries list with search/filter
  const { data: inquiriesData, mutate: mutateInquiries, isLoading: inquiriesLoading } = useSWR(
    isAuthenticated ? `/api/inquiries?status=${statusFilter}&search=${encodeURIComponent(search)}` : null,
    fetcher,
    { dedupingInterval: 4000 }
  )

  const inquiries: Inquiry[] = inquiriesData?.inquiries || []
  const stats = overviewData?.stats || {
    inquiries: { total: 0, new: 0, contacted: 0, accepted: 0, completed: 0 },
    posts: { total: 0, published: 0, total_views: 0, total_likes: 0 },
    comments: { total: 0, pending: 0 },
    views: { views_24h: 0, unique_visitors_24h: 0, tier1_views_24h: 0 },
  }
  const recentPosts = overviewData?.recentPosts || []

  // Refresh all dashboard metrics
  const refreshAll = () => {
    mutateOverview()
    mutateInquiries()
  }

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoginLoading(true)
    setLoginError("")
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setIsAuthenticated(true)
        setAdminUser(data.user)
        await checkSession()
      } else {
        setLoginError(data.error || "Invalid credentials")
      }
    } catch {
      setLoginError("Connection failed. Check network and database.")
    } finally {
      setLoginLoading(false)
    }
  }

  // Handle Logout
  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthenticated(false)
    setAdminUser(null)
  }

  // Handle Status Update
  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      })
      if (res.ok) {
        mutateInquiries()
        mutateOverview()
        if (selectedInquiry?.id === id) {
          setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus as Inquiry["status"] } : null))
        }
      }
    } catch (err) {
      console.error("Error updating status:", err)
    }
  }

  // Handle Notes Update
  const handleSaveNotes = async () => {
    if (!selectedInquiry) return
    setSavingNotes(true)
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: selectedInquiry.id,
          status: selectedInquiry.status,
          notes: notesDraft,
        }),
      })
      if (res.ok) {
        setSelectedInquiry((prev) => (prev ? { ...prev, notes: notesDraft } : null))
        mutateInquiries()
      }
    } catch (err) {
      console.error("Error saving notes:", err)
    } finally {
      setSavingNotes(false)
    }
  }

  // Handle Delete
  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this inquiry?")) return
    try {
      const res = await fetch(`/api/inquiries?id=${id}`, { method: "DELETE" })
      if (res.ok) {
        mutateInquiries()
        mutateOverview()
        if (selectedInquiry?.id === id) setSelectedInquiry(null)
      }
    } catch (err) {
      console.error("Error deleting inquiry:", err)
    }
  }

  // Handle Batch Google Indexing
  const handleBatchGoogleIndex = async () => {
    setIsIndexing(true)
    setIndexFeedback(null)
    try {
      const res = await fetch("/api/blog/indexing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ batchAll: true }),
      })
      const json = await res.json()
      if (json.success) {
        setIndexFeedback(`✓ Submitted ${json.count} pages to Google Indexing API!`)
        setTimeout(() => setIndexFeedback(null), 6000)
      } else {
        alert(json.error || "Failed to index with Google")
      }
    } catch (err: unknown) {
      alert("Indexing error: " + (err instanceof Error ? err.message : String(err)))
    } finally {
      setIsIndexing(false)
    }
  }

  // Loading Session State
  if (isAuthenticated === null) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground text-sm font-medium">
          <RefreshCw className="size-4 animate-spin text-primary" />
          <span>Connecting to ICPDB Mainnet...</span>
        </div>
      </div>
    )
  }

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="pt-20 pb-24 max-w-md mx-auto px-4 sm:px-6">
        <div className="space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mx-auto shadow-sm">
              <Shield className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-extrabold text-foreground tracking-tight">Admin Console</h1>
            <p className="text-xs text-muted-foreground">
              Direct access to ICPDB Mainnet project inquiries &amp; ICPay Bucket storage
            </p>
          </div>

          {/* Connection Status Badge */}
          <div className="p-3 rounded-xl border border-border/70 bg-muted/40 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              <span className="font-semibold text-foreground">ICPDB On-Chain Relational</span>
            </div>
            <Badge variant="outline" className="font-mono text-[10px] text-emerald-500 border-emerald-500/30">
              Ready
            </Badge>
          </div>

          <Card className="p-6 border-border/70 bg-card/90 shadow-xl space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              {loginError && (
                <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-primary" />
                  <span>Admin Email</span>
                </label>
                <Input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                  autoComplete="email"
                  className="bg-background/80"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-primary" />
                  <span>Admin Password</span>
                </label>
                <Input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="bg-background/80"
                />
              </div>

              <Button
                type="submit"
                disabled={loginLoading}
                className="w-full bg-primary text-primary-foreground font-semibold shadow-md cursor-pointer"
              >
                {loginLoading ? (
                  <span className="flex items-center gap-2">
                    <RefreshCw className="size-4 animate-spin" />
                    Authenticating...
                  </span>
                ) : (
                  <span>Sign In to Admin Portal</span>
                )}
              </Button>
            </form>
          </Card>

          <div className="text-center">
            <Button asChild variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-foreground">
              <Link href="/">
                <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
                Return to Portfolio
              </Link>
            </Button>
          </div>
        </div>
      </div>
    )
  }

  // ==========================================
  // DASHBOARD-01 VIEW (Shadcn Dashboard-01 Layout)
  // ==========================================
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <AdminNav onLogout={handleLogout} adminEmail={adminUser?.email} />

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl">
        {/* Top Header / Breadcrumb & Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
              <span>Admin</span>
              <span>/</span>
              <span className="font-semibold text-foreground">Dashboard</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Overview & Operations
            </h1>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Google Search Console Sync Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleBatchGoogleIndex}
              disabled={isIndexing}
              className="border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 font-semibold cursor-pointer text-xs"
              title="Ping Google Indexing API for all pages"
            >
              <Globe className={`size-3.5 mr-1.5 ${isIndexing ? "animate-spin" : ""}`} />
              <span>{isIndexing ? "Indexing..." : "Google Index Sync"}</span>
            </Button>

            {/* Refresh Metrics */}
            <Button
              variant="outline"
              size="sm"
              onClick={refreshAll}
              disabled={overviewLoading || inquiriesLoading}
              className="border-border/60 text-xs cursor-pointer"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${overviewLoading || inquiriesLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>

            {/* Create Article CTA */}
            <Button asChild size="sm" className="bg-primary text-primary-foreground font-semibold shadow-xs text-xs cursor-pointer">
              <Link href="/admin/blog/create">
                <Plus className="size-3.5 mr-1.5" />
                <span>New Article</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Feedback Alert */}
        {indexFeedback && (
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-medium flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="size-4 shrink-0 text-emerald-500" />
              <span>{indexFeedback}</span>
            </div>
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setIndexFeedback(null)}
              className="text-muted-foreground hover:text-foreground text-xs h-6 px-2"
            >
              Dismiss
            </Button>
          </div>
        )}

        {/* Dashboard-01: 4 Stat KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Project Inquiries */}
          <Card className="p-4 border-border/60 bg-card/80 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Project Inquiries</span>
              <Inbox className="size-4 text-primary" />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-extrabold text-foreground">{stats.inquiries.total}</div>
              <Badge variant="outline" className="text-[10px] text-amber-500 border-amber-500/30 font-semibold">
                {stats.inquiries.new} New Leads
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {stats.inquiries.accepted} Accepted • {stats.inquiries.contacted} In Discussion
            </p>
          </Card>

          {/* Card 2: Published Articles */}
          <Card className="p-4 border-border/60 bg-card/80 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Published Articles</span>
              <FileText className="size-4 text-emerald-500" />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-extrabold text-foreground">{stats.posts.published}</div>
              <Badge variant="outline" className="text-[10px] text-emerald-500 border-emerald-500/30 font-semibold">
                3NF Schema
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {stats.posts.total} Total Articles • 24h Auto-Pilot Active
            </p>
          </Card>

          {/* Card 3: Total Reader Views */}
          <Card className="p-4 border-border/60 bg-card/80 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Total Reader Views</span>
              <Eye className="size-4 text-sky-500" />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-extrabold text-foreground">
                {(stats.posts.total_views || 0).toLocaleString()}
              </div>
              <Badge variant="outline" className="text-[10px] text-sky-500 border-sky-500/30 font-semibold">
                +{stats.views?.views_24h || 0} today
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {stats.views?.unique_visitors_24h || 0} Unique 24h • Deduplication ON
            </p>
          </Card>

          {/* Card 4: AI & DB Infrastructure */}
          <Card className="p-4 border-border/60 bg-card/80 space-y-2 shadow-xs">
            <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>AI &amp; ICPDB Engine</span>
              <Sparkles className="size-4 text-purple-500" />
            </div>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-extrabold text-foreground">DeepSeek</div>
              <Badge variant="outline" className="text-[10px] text-purple-500 border-purple-500/30 font-semibold font-mono">
                V4.1 Flash
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {icpdbInfo?.databaseId
                ? `ICPDB ${icpdbInfo.sdk} • ${icpdbInfo.databaseId}`
                : "ICPDB v0.2.1 • 0-Cycle GET"}
            </p>
          </Card>
        </div>

        {/* Auto-Pilot Header Control Banner */}
        <AutoPilotHeaderControl />

        {/* Dashboard-01: Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN (7 Cols): Recent Inquiries Table (Dashboard-01 Transactions style) */}
          <Card className="lg:col-span-7 border-border/60 bg-card/90 shadow-sm p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold text-foreground tracking-tight">
                  Project Inquiries & Leads
                </h2>
                <p className="text-xs text-muted-foreground">
                  Client submissions from portfolio project contact form
                </p>
              </div>

              {/* Status Segmented Filters */}
              <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none bg-muted/40 p-1 rounded-xl border border-border/50">
                {[
                  { id: "all", label: "All" },
                  { id: "new", label: "New" },
                  { id: "contacted", label: "Contacted" },
                  { id: "accepted", label: "Accepted" },
                ].map((tab) => (
                  <Button
                    key={tab.id}
                    variant={statusFilter === tab.id ? "secondary" : "ghost"}
                    size="xs"
                    onClick={() => setStatusFilter(tab.id)}
                    className="h-6 px-2.5 text-xs font-medium"
                  >
                    {tab.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search inquiries by client, email, service..."
                className="pl-9 h-8.5 text-xs bg-background/90"
              />
            </div>

            {/* Inquiries Table */}
            <div className="rounded-xl border border-border/50 overflow-hidden">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="border-b border-border/50 text-xs">
                    <TableHead className="font-semibold text-foreground text-xs">Client</TableHead>
                    <TableHead className="font-semibold text-foreground text-xs">Service & Budget</TableHead>
                    <TableHead className="font-semibold text-foreground text-xs">Status</TableHead>
                    <TableHead className="text-right font-semibold text-foreground text-xs">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiriesLoading ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-xs text-muted-foreground">
                        <RefreshCw className="size-4 animate-spin mx-auto mb-2 text-primary" />
                        Loading inquiries...
                      </TableCell>
                    </TableRow>
                  ) : inquiries.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-8 text-xs text-muted-foreground">
                        No inquiries found matching current filter.
                      </TableCell>
                    </TableRow>
                  ) : (
                    inquiries.map((inq) => (
                      <TableRow key={inq.id} className="hover:bg-muted/30 transition-colors text-xs">
                        {/* Client info */}
                        <TableCell className="py-2.5">
                          <p className="font-semibold text-foreground">{inq.name}</p>
                          <p className="text-[11px] text-muted-foreground font-mono">{inq.email}</p>
                        </TableCell>

                        {/* Service & Budget */}
                        <TableCell className="py-2.5">
                          <Badge variant="outline" className="text-[10px] font-medium border-border/60">
                            {inq.service}
                          </Badge>
                          {inq.budget && (
                            <p className="text-[11px] text-emerald-500 font-semibold font-mono mt-0.5">
                              {inq.budget}
                            </p>
                          )}
                        </TableCell>

                        {/* Status selector */}
                        <TableCell className="py-2.5">
                          <Select
                            value={inq.status}
                            onValueChange={(val) => {
                              if (val) handleStatusChange(inq.id, val)
                            }}
                          >
                            <SelectTrigger className="h-7 text-xs bg-background font-medium">
                              <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="new">New</SelectItem>
                              <SelectItem value="contacted">Contacted</SelectItem>
                              <SelectItem value="accepted">Accepted</SelectItem>
                              <SelectItem value="completed">Completed</SelectItem>
                              <SelectItem value="archived">Archived</SelectItem>
                            </SelectContent>
                          </Select>
                        </TableCell>

                        {/* Action buttons */}
                        <TableCell className="py-2.5 text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedInquiry(inq)
                              setNotesDraft(inq.notes || "")
                            }}
                            className="h-7 px-2 text-xs text-primary font-medium cursor-pointer"
                          >
                            Details
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* RIGHT COLUMN (5 Cols): Recent Articles & Infrastructure Telemetry (Dashboard-01 Recent Sales style) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Card 1: Recent Published Articles */}
            <Card className="border-border/60 bg-card/90 shadow-sm p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-border/40">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Recent Articles</h3>
                  <p className="text-[11px] text-muted-foreground">Published in 3NF Postgres</p>
                </div>
                <Button asChild variant="ghost" size="sm" className="h-7 text-xs text-primary font-medium">
                  <Link href="/admin/blog" className="flex items-center gap-1">
                    <span>View All</span>
                    <ArrowUpRight className="size-3" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-3">
                {recentPosts.length === 0 ? (
                  <p className="text-xs text-muted-foreground py-4 text-center">No posts found</p>
                ) : (
                  recentPosts.map((post: Post) => (
                    <div
                      key={post.id}
                      className="flex items-start gap-3 p-2 rounded-xl hover:bg-muted/40 transition-colors"
                    >
                      {/* Post Cover Thumbnail */}
                      <div className="size-11 rounded-lg overflow-hidden shrink-0 bg-muted border border-border/50 relative">
                        {post.cover_image ? (
                          <Image
                            src={post.cover_image}
                            alt={post.title}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        ) : (
                          <FileText className="size-5 m-auto text-muted-foreground" />
                        )}
                      </div>

                      {/* Title & Meta */}
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/blog/${post.slug}`}
                          target="_blank"
                          className="text-xs font-semibold text-foreground hover:text-primary transition-colors line-clamp-1 flex items-center gap-1"
                        >
                          <span className="truncate">{post.title}</span>
                          <ExternalLink className="size-2.5 shrink-0 opacity-60" />
                        </Link>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-muted-foreground">
                          {post.category_name && (
                            <Badge variant="outline" className="text-[9px] px-1 py-0 h-4 border-border/60">
                              {post.category_name}
                            </Badge>
                          )}
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Eye className="size-2.5" />
                            {post.views_count || 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </Card>

            {/* Card 2: Infrastructure & Telemetry Health */}
            <Card className="border-border/60 bg-card/90 shadow-sm p-4 sm:p-5 space-y-3">
              <h3 className="text-sm font-bold text-foreground">Infrastructure Health</h3>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-background/60 border border-border/40">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Database className="size-3.5 text-emerald-500" />
                    <span>ICPDB On-Chain Relational</span>
                  </span>
                  <Badge variant="outline" className="text-[10px] text-emerald-500 border-emerald-500/30 font-mono">
                    Connected
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-background/60 border border-border/40">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Globe className="size-3.5 text-sky-500" />
                    <span>Google Indexing API</span>
                  </span>
                  <Badge variant="outline" className="text-[10px] text-sky-500 border-sky-500/30 font-mono">
                    v3 Active
                  </Badge>
                </div>

                <div className="flex items-center justify-between p-2 rounded-lg bg-background/60 border border-border/40">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <Sparkles className="size-3.5 text-purple-500" />
                    <span>DeepSeek-V4.1-Flash</span>
                  </span>
                  <Badge variant="outline" className="text-[10px] text-purple-500 border-purple-500/30 font-mono">
                    deepseek-flash
                  </Badge>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Inquiry Detail & Notes Modal */}
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <Card className="w-full max-w-lg p-5 sm:p-6 border-border/80 bg-card shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-border/50">
                <div>
                  <h3 className="text-base font-bold text-foreground">{selectedInquiry.name}</h3>
                  <p className="text-xs text-muted-foreground font-mono">{selectedInquiry.email}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedInquiry(null)}
                  className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  ✕
                </Button>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-semibold text-foreground">Service Required:</span>
                  <p className="text-muted-foreground mt-0.5">{selectedInquiry.service}</p>
                </div>

                {selectedInquiry.budget && (
                  <div>
                    <span className="font-semibold text-foreground">Budget:</span>
                    <p className="text-emerald-500 font-semibold font-mono mt-0.5">{selectedInquiry.budget}</p>
                  </div>
                )}

                {selectedInquiry.timeline && (
                  <div>
                    <span className="font-semibold text-foreground">Timeline:</span>
                    <p className="text-muted-foreground mt-0.5">{selectedInquiry.timeline}</p>
                  </div>
                )}

                <div>
                  <span className="font-semibold text-foreground">Project Details:</span>
                  <div className="p-3 rounded-lg bg-muted/40 border border-border/50 mt-1 whitespace-pre-wrap leading-relaxed text-foreground">
                    {selectedInquiry.details}
                  </div>
                </div>

                {/* Internal Admin Notes */}
                <div className="space-y-1.5 pt-2">
                  <label className="font-semibold text-foreground">Internal Notes:</label>
                  <Textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    placeholder="Add notes about client calls, proposals, or next steps..."
                    className="w-full text-xs p-2.5 bg-background font-sans"
                  />
                  <div className="flex items-center justify-between pt-1">
                    <Button
                      size="sm"
                      onClick={handleSaveNotes}
                      disabled={savingNotes}
                      className="bg-primary text-primary-foreground font-semibold h-7 text-xs cursor-pointer"
                    >
                      {savingNotes ? "Saving..." : "Save Notes"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(selectedInquiry.id)}
                      className="text-destructive hover:bg-destructive/10 h-7 text-xs cursor-pointer"
                    >
                      <Trash2 className="size-3 mr-1" />
                      Delete Inquiry
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  )
}
