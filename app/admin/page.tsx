"use client"

import * as React from "react"
import Link from "next/link"
import {
  Shield,
  Lock,
  Mail,
  Search,
  RefreshCw,
  LogOut,
  Database,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Sparkles,
  ExternalLink,
  Trash2,
  Eye,
  MessageSquare,
  AlertCircle,
  FolderArchive,
  Layers,
} from "lucide-react"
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
import type { Inquiry } from "@/lib/db"
import { AdminNav } from "@/components/admin/admin-nav"

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminUser, setAdminUser] = React.useState<{ email: string } | null>(null)
  const [neonInfo, setNeonInfo] = React.useState<{
    projectId: string
    branch: string
    database: string
  } | null>(null)

  // Login form state
  const [email, setEmail] = React.useState("prasangaramanpokharel@gmail.com")
  const [password, setPassword] = React.useState("")
  const [loginLoading, setLoginLoading] = React.useState(false)
  const [loginError, setLoginError] = React.useState("")

  // Dashboard state
  const [inquiries, setInquiries] = React.useState<Inquiry[]>([])
  const [stats, setStats] = React.useState({
    total: 0,
    new: 0,
    contacted: 0,
    accepted: 0,
    completed: 0,
  })
  const [isLoadingInquiries, setIsLoadingInquiries] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState("all")
  const [selectedInquiry, setSelectedInquiry] = React.useState<Inquiry | null>(null)
  const [notesDraft, setNotesDraft] = React.useState("")
  const [savingNotes, setSavingNotes] = React.useState(false)

  // Check auth on load
  const checkSession = React.useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me")
      const data = await res.json()
      if (res.ok && data.authenticated) {
        setIsAuthenticated(true)
        setAdminUser(data.user)
        setNeonInfo(data.neon)
      } else {
        setIsAuthenticated(false)
      }
    } catch {
      setIsAuthenticated(false)
    }
  }, [])

  React.useEffect(() => {
    checkSession()
  }, [checkSession])

  // Fetch inquiries when authenticated or filters change
  const fetchInquiries = React.useCallback(async () => {
    if (!isAuthenticated) return
    setIsLoadingInquiries(true)
    try {
      const query = new URLSearchParams()
      if (statusFilter !== "all") query.set("status", statusFilter)
      if (search.trim()) query.set("search", search.trim())

      const res = await fetch(`/api/inquiries?${query.toString()}`)
      const data = await res.json()
      if (res.ok) {
        setInquiries(data.inquiries || [])
        if (data.stats) setStats(data.stats)
      }
    } catch (err) {
      console.error("Failed to load inquiries:", err)
    } finally {
      setIsLoadingInquiries(false)
    }
  }, [isAuthenticated, statusFilter, search])

  React.useEffect(() => {
    if (isAuthenticated) {
      fetchInquiries()
    }
  }, [isAuthenticated, fetchInquiries])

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
        fetchInquiries()
        if (selectedInquiry?.id === id) {
          setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus as any } : null))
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
        fetchInquiries()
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
        fetchInquiries()
        if (selectedInquiry?.id === id) setSelectedInquiry(null)
      }
    } catch (err) {
      console.error("Error deleting inquiry:", err)
    }
  }

  // Loading Session State
  if (isAuthenticated === null) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted-foreground text-sm font-medium">
          <RefreshCw className="size-4 animate-spin text-primary" />
          <span>Connecting to Neon Lakebase Postgres...</span>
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
              Direct access to Neon Lakebase Postgres project inquiries & object storage
            </p>
          </div>

          {/* Connection Status Badge */}
          <div className="p-3 rounded-xl border border-border/70 bg-muted/40 text-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              <span className="font-semibold text-foreground">Neon Lakebase Postgres</span>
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
                  placeholder="admin@example.com"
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
                className="w-full bg-primary text-primary-foreground font-semibold shadow-md"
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

  // DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />
      <div className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border/50">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              Inquiry Operations Center
            </h1>
            <Badge variant="outline" className="font-mono text-[10px] text-emerald-500 border-emerald-500/30">
              Live
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground flex items-center gap-2 flex-wrap">
            <span className="flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-primary" />
              <span>Neon Postgres: {neonInfo?.projectId || "super-paper-70603320"}</span>
            </span>
            <span>•</span>
            <span>Branch: <code className="font-mono text-[11px] text-primary">{neonInfo?.branch || "production"}</code></span>
            <span>•</span>
            <span>Admin: {adminUser?.email}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={fetchInquiries}
            disabled={isLoadingInquiries}
            className="border-border/60"
          >
            <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isLoadingInquiries ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </Button>

          <Button asChild variant="outline" size="sm" className="border-border/60">
            <Link href="/project" target="_blank">
              <span>View Inquiry Form</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
            </Link>
          </Button>

          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-destructive hover:bg-destructive/10">
            <LogOut className="w-3.5 h-3.5 mr-1.5" />
            <span>Logout</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Card className="p-4 border-border/60 bg-card/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Total Inquiries</span>
            <Layers className="size-4 text-primary" />
          </div>
          <div className="text-2xl font-extrabold text-foreground">{stats.total}</div>
        </Card>

        <Card className="p-4 border-border/60 bg-card/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>New Leads</span>
            <Sparkles className="size-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-500">{stats.new}</div>
        </Card>

        <Card className="p-4 border-border/60 bg-card/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>In Discussion</span>
            <Clock className="size-4 text-sky-500" />
          </div>
          <div className="text-2xl font-extrabold text-sky-500">{stats.contacted}</div>
        </Card>

        <Card className="p-4 border-border/60 bg-card/80 space-y-1">
          <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
            <span>Accepted Builds</span>
            <CheckCircle2 className="size-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-500">{stats.accepted}</div>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {/* Status segmented filters */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none bg-muted/40 p-1 rounded-xl border border-border/50">
          {[
            { id: "all", label: "All" },
            { id: "new", label: "New" },
            { id: "contacted", label: "Contacted" },
            { id: "accepted", label: "Accepted" },
            { id: "completed", label: "Completed" },
            { id: "archived", label: "Archived" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors shrink-0 ${
                statusFilter === tab.id
                  ? "bg-card text-foreground shadow-xs border border-border/60"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="size-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client, email, service..."
            className="pl-9 h-9 text-xs bg-background/90"
          />
        </div>
      </div>

      {/* Inquiries Table */}
      <div className="rounded-2xl border border-border/70 overflow-hidden bg-card shadow-lg">
        <Table>
          <TableHeader className="bg-muted/40">
            <TableRow className="border-b border-border/50">
              <TableHead className="w-[120px] font-bold text-xs uppercase tracking-wider text-foreground">
                Date
              </TableHead>
              <TableHead className="w-[200px] font-bold text-xs uppercase tracking-wider text-foreground">
                Client / Contact
              </TableHead>
              <TableHead className="w-[220px] font-bold text-xs uppercase tracking-wider text-foreground">
                Service Requested
              </TableHead>
              <TableHead className="w-[160px] font-bold text-xs uppercase tracking-wider text-foreground">
                Budget / Timeline
              </TableHead>
              <TableHead className="w-[130px] font-bold text-xs uppercase tracking-wider text-foreground">
                Status
              </TableHead>
              <TableHead className="text-right w-[120px] font-bold text-xs uppercase tracking-wider text-foreground">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="text-xs divide-y divide-border/40">
            {inquiries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                  <div className="space-y-2">
                    <MessageSquare className="size-8 mx-auto opacity-40" />
                    <p className="font-medium text-sm">No project inquiries found</p>
                    <p className="text-xs text-muted-foreground">
                      Submissions from the <Link href="/project" className="text-primary underline">/project form</Link> will populate here automatically.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              inquiries.map((inq) => {
                const dateStr = new Date(inq.created_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
                return (
                  <TableRow key={inq.id} className="hover:bg-muted/20 transition-colors">
                    <TableCell className="align-top font-mono text-[11px] text-muted-foreground">
                      {dateStr}
                    </TableCell>

                    <TableCell className="align-top">
                      <div className="font-bold text-foreground">{inq.name}</div>
                      <div className="text-muted-foreground hover:underline cursor-pointer">
                        <a href={`mailto:${inq.email}`}>{inq.email}</a>
                      </div>
                      {inq.telegram && (
                        <div className="text-[11px] text-sky-500 font-mono mt-0.5">
                          {inq.telegram}
                        </div>
                      )}
                    </TableCell>

                    <TableCell className="align-top font-medium text-foreground">
                      {inq.service}
                    </TableCell>

                    <TableCell className="align-top text-muted-foreground">
                      <div className="font-semibold text-foreground">{inq.budget || "Not set"}</div>
                      <div className="text-[11px]">{inq.timeline || "Flexible"}</div>
                    </TableCell>

                    <TableCell className="align-top">
                      <select
                        value={inq.status}
                        onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                        className={`h-7 px-2 rounded-md text-[11px] font-bold border cursor-pointer focus:outline-hidden ${
                          inq.status === "new"
                            ? "bg-amber-500/10 text-amber-500 border-amber-500/30"
                            : inq.status === "contacted"
                            ? "bg-sky-500/10 text-sky-500 border-sky-500/30"
                            : inq.status === "accepted"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                            : inq.status === "completed"
                            ? "bg-primary/10 text-primary border-primary/30"
                            : "bg-muted text-muted-foreground border-border"
                        }`}
                      >
                        <option value="new" className="bg-card text-foreground">New</option>
                        <option value="contacted" className="bg-card text-foreground">Contacted</option>
                        <option value="accepted" className="bg-card text-foreground">Accepted</option>
                        <option value="completed" className="bg-card text-foreground">Completed</option>
                        <option value="archived" className="bg-card text-foreground">Archived</option>
                      </select>
                    </TableCell>

                    <TableCell className="align-top text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => {
                            setSelectedInquiry(inq)
                            setNotesDraft(inq.notes || "")
                          }}
                          className="hover:bg-primary/10 hover:text-primary"
                        >
                          <Eye className="size-3.5" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleDelete(inq.id)}
                          className="hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 className="size-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* DETAIL MODAL DRAWER */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in-0 duration-200"
          onClick={() => setSelectedInquiry(null)}
        >
          <div
            className="relative max-w-2xl w-full bg-card border border-border/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-border/40 pb-4">
              <div>
                <span className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
                  Inquiry #{selectedInquiry.id} • {selectedInquiry.service}
                </span>
                <h3 className="text-xl font-bold text-foreground mt-0.5">{selectedInquiry.name}</h3>
              </div>
              <Button variant="ghost" size="icon-sm" onClick={() => setSelectedInquiry(null)}>
                ✕
              </Button>
            </div>

            {/* Quick Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-border/50 bg-muted/30">
                <span className="text-muted-foreground block text-[11px]">Email</span>
                <a href={`mailto:${selectedInquiry.email}`} className="font-semibold text-primary underline truncate block">
                  {selectedInquiry.email}
                </a>
              </div>
              <div className="p-3 rounded-xl border border-border/50 bg-muted/30">
                <span className="text-muted-foreground block text-[11px]">Telegram / WhatsApp</span>
                <span className="font-semibold text-foreground truncate block">
                  {selectedInquiry.telegram || "Not provided"}
                </span>
              </div>
              <div className="p-3 rounded-xl border border-border/50 bg-muted/30">
                <span className="text-muted-foreground block text-[11px]">Budget & Schedule</span>
                <span className="font-semibold text-foreground block">
                  {selectedInquiry.budget} • {selectedInquiry.timeline}
                </span>
              </div>
            </div>

            {/* Scope Details */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Project Scope & Requirements
              </label>
              <div className="p-4 rounded-xl border border-border/60 bg-muted/20 text-xs sm:text-sm text-foreground whitespace-pre-wrap leading-relaxed font-sans">
                {selectedInquiry.details}
              </div>
            </div>

            {/* Internal Notes */}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Internal Architecture Notes
              </label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add private technical notes, canister IDs, or estimation breakdown..."
                className="w-full text-xs p-3 rounded-xl border border-input bg-background/80 text-foreground resize-none focus:outline-hidden focus:ring-1 focus:ring-primary"
              />
              <div className="flex justify-end">
                <Button
                  size="sm"
                  onClick={handleSaveNotes}
                  disabled={savingNotes}
                  className="bg-primary text-primary-foreground font-semibold"
                >
                  {savingNotes ? "Saving..." : "Save Notes"}
                </Button>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-border/40">
              <div className="flex items-center gap-2">
                {selectedInquiry.telegram && (
                  <Button asChild size="sm" className="bg-[#24A1DE] text-white hover:bg-[#24A1DE]/90">
                    <a
                      href={`https://t.me/${selectedInquiry.telegram.replace("@", "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Telegram
                    </a>
                  </Button>
                )}
                <Button asChild size="sm" variant="outline">
                  <a href={`mailto:${selectedInquiry.email}?subject=Project Proposal: ${selectedInquiry.service}`}>
                    Reply via Email
                  </a>
                </Button>
              </div>

              <Button variant="ghost" size="sm" onClick={() => setSelectedInquiry(null)}>
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  )
}
