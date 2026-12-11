"use client"

import * as React from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { ChevronLeftGlassIcon as ChevronLeft } from "@thesvg/ui-react/chevron-left"
import { ChevronRightGlassIcon as ChevronRight } from "@thesvg/ui-react/chevron-right"
import { DownloadGlassIcon as Download } from "@thesvg/ui-react/download"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import { LockGlassIcon as Lock } from "@thesvg/ui-react/lock"
import { MailGlassIcon as Mail } from "@thesvg/ui-react/mail"
import { PencilGlassIcon as Pencil } from "@thesvg/ui-react/pencil"
import { PhoneGlassIcon as Phone } from "@thesvg/ui-react/phone"
import { PlusGlassIcon as Plus } from "@thesvg/ui-react/plus"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { StarGlassIcon as Star } from "@thesvg/ui-react/star"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
import { UploadGlassIcon as Upload } from "@thesvg/ui-react/upload"
import { UsersGlassIcon as Users } from "@thesvg/ui-react/users"
import { AdminNav } from "@/components/admin/admin-nav"
import { Alert, AlertDescription, AlertTitle } from "@/components/reui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Textarea } from "@/components/ui/textarea"
import {
  LEAD_PACKAGE_OPTIONS,
  LEAD_STATUS_OPTIONS,
  type AgencyLead,
  type LeadPackage,
  type LeadStatus,
} from "@/lib/leads-db"

interface LeadsSummary {
  total: number
  contacted: number
  interested: number
  onchainLive: number
  pipelineValue: number
}

const EMPTY_FORM: Partial<AgencyLead> = {
  business_name: "",
  website: "",
  category: "Web Agency",
  location: "",
  contact_name: "",
  email: "",
  phone: "",
  status: "new",
  package_type: "frontend_only",
  quoted_price: 50,
  currency: "USD",
  audit_score: 50,
  audit_note: "",
  next_action: "Pitch Onchain Migration",
  next_action_date: new Date().toISOString().slice(0, 10),
  starred: false,
  notes: "",
}

function parseCsvText(csvText: string): Array<Partial<AgencyLead> & { business_name: string }> {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
  if (lines.length < 2) return []

  const splitRow = (line: string) => {
    const result: string[] = []
    let current = ""
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = !inQuotes
        }
      } else if (ch === "," && !inQuotes) {
        result.push(current.trim())
        current = ""
      } else {
        current += ch
      }
    }
    result.push(current.trim())
    return result
  }

  const headers = splitRow(lines[0]).map((h) => h.toLowerCase().replace(/\s+/g, "_"))
  return lines
    .slice(1)
    .map((line) => {
      const cols = splitRow(line)
      const row: Record<string, string> = {}
      headers.forEach((h, idx) => {
        row[h] = cols[idx] ?? ""
      })
      const business_name =
        row.business_name || row.company || row.agency || row.name || ""
      return {
        business_name,
        website: row.website || row.url || "",
        category: row.category || row.industry || "Agency",
        location: row.location || row.city || "",
        contact_name: row.contact_name || row.contact || "",
        email: row.email || "",
        phone: row.phone || "",
        status: (row.status as LeadStatus) || "new",
        package_type: (row.package_type as LeadPackage) || "frontend_only",
        quoted_price: Number(row.quoted_price || row.price || 50) || 50,
        audit_score: Number(row.audit_score || row.score || 50) || 50,
        audit_note: row.audit_note || "",
        next_action: row.next_action || "",
        next_action_date: row.next_action_date || "",
        starred: row.starred === "true" || row.starred === "1",
        notes: row.notes || "",
      }
    })
    .filter((r) => Boolean(r.business_name))
}

function getStatusVariant(status: LeadStatus) {
  switch (status) {
    case "onchain_live":
      return "default"
    case "interested":
    case "proposal_sent":
    case "negotiating":
      return "secondary"
    case "closed_lost":
      return "destructive"
    default:
      return "outline"
  }
}

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("") || "AG"
}

function LeadsCrmContent() {
  const searchParams = useSearchParams()
  const initialStatus = searchParams.get("status") || "all"

  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminEmail, setAdminEmail] = React.useState("")
  const [leads, setLeads] = React.useState<AgencyLead[]>([])
  const [summary, setSummary] = React.useState<LeadsSummary>({
    total: 0,
    contacted: 0,
    interested: 0,
    onchainLive: 0,
    pipelineValue: 0,
  })
  const [pagination, setPagination] = React.useState({
    page: 1,
    pageSize: 15,
    total: 0,
    totalPages: 1,
  })

  // Filters
  const [search, setSearch] = React.useState("")
  const [statusFilter, setStatusFilter] = React.useState(initialStatus)
  const [packageFilter, setPackageFilter] = React.useState("all")
  const [starredOnly, setStarredOnly] = React.useState(false)
  const [sort, setSort] = React.useState("newest")
  const [page, setPage] = React.useState(1)
  const [pageSize, setPageSize] = React.useState(15)

  // Selection & UI states
  const [selectedIds, setSelectedIds] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [isSaving, setIsSaving] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<{ type: "success" | "destructive"; text: string } | null>(
    null
  )

  // Add/Edit Dialog
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [form, setForm] = React.useState<Partial<AgencyLead>>(EMPTY_FORM)

  // Import Dialog
  const [importOpen, setImportOpen] = React.useState(false)
  const [importText, setImportText] = React.useState("")
  const [importPreviewCount, setImportPreviewCount] = React.useState(0)

  const fetchLeadsList = React.useCallback(async () => {
    const qs = new URLSearchParams({
      q: search,
      status: statusFilter,
      package: packageFilter,
      starred: String(starredOnly),
      sort,
      page: String(page),
      pageSize: String(pageSize),
    })
    const res = await fetch(`/api/admin/leads?${qs.toString()}`, { cache: "no-store" })
    const json = await res.json()
    if (!res.ok) throw new Error(json?.error || "Failed to load leads")
    return json
  }, [search, statusFilter, packageFilter, starredOnly, sort, page, pageSize])

  const loadLeads = React.useCallback(async () => {
    setIsLoading(true)
    setErrorMsg(null)
    try {
      const json = await fetchLeadsList()
      setLeads(json.leads || [])
      if (json.summary) setSummary(json.summary)
      if (json.pagination) setPagination(json.pagination)
      setSelectedIds([])
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load leads")
    } finally {
      setIsLoading(false)
    }
  }, [fetchLeadsList])

  React.useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data) => {
        if (data?.authenticated) {
          setIsAuthenticated(true)
          setAdminEmail(data.user?.email || "")
        } else {
          setIsAuthenticated(false)
          setIsLoading(false)
        }
      })
      .catch(() => {
        setIsAuthenticated(false)
        setIsLoading(false)
      })
  }, [])

  React.useEffect(() => {
    if (!isAuthenticated) return
    let cancelled = false
    fetchLeadsList()
      .then((json) => {
        if (cancelled) return
        setLeads(json.leads || [])
        if (json.summary) setSummary(json.summary)
        if (json.pagination) setPagination(json.pagination)
        setSelectedIds([])
        setErrorMsg(null)
      })
      .catch((err) => {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : "Failed to load leads")
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [isAuthenticated, fetchLeadsList])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthenticated(false)
  }

  const openCreate = () => {
    setForm({ ...EMPTY_FORM })
    setDialogOpen(true)
  }

  const openEdit = (lead: AgencyLead) => {
    setForm({ ...lead })
    setDialogOpen(true)
  }

  const handleSaveLead = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.business_name?.trim()) return
    setIsSaving(true)
    setNotice(null)
    try {
      const res = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Failed to save lead")
      setDialogOpen(false)
      setNotice({
        type: "success",
        text: `Saved "${form.business_name}" to ICPDB.`,
      })
      loadLeads()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to save lead",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleInlinePatch = async (id: string, fields: Partial<AgencyLead>) => {
    try {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, ...fields } : l)))
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, ...fields }),
      })
      if (!res.ok) throw new Error("Update failed")
      loadLeads()
    } catch {
      loadLeads()
    }
  }

  const handleDeleteLead = async (id: string) => {
    if (!window.confirm("Delete this agency lead from ICPDB?")) return
    try {
      const res = await fetch(`/api/admin/leads?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Delete failed")
      setNotice({ type: "success", text: "Deleted agency lead." })
      loadLeads()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Delete failed",
      })
    }
  }

  const handleBulkStatus = async (status: LeadStatus) => {
    if (selectedIds.length === 0) return
    setIsSaving(true)
    try {
      const res = await fetch("/api/admin/leads", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds, status }),
      })
      if (!res.ok) throw new Error("Bulk update failed")
      setNotice({
        type: "success",
        text: `Updated ${selectedIds.length} leads to "${status}".`,
      })
      loadLeads()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Bulk update failed",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return
    if (!window.confirm(`Delete ${selectedIds.length} selected leads?`)) return
    setIsSaving(true)
    try {
      const res = await fetch("/api/admin/leads", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      })
      if (!res.ok) throw new Error("Bulk delete failed")
      setNotice({ type: "success", text: `Deleted ${selectedIds.length} leads.` })
      loadLeads()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Bulk delete failed",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const parseImportInput = (raw: string) => {
    const trimmed = raw.trim()
    if (!trimmed) return []
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      try {
        const parsed = JSON.parse(trimmed)
        const arr = Array.isArray(parsed) ? parsed : parsed.leads || [parsed]
        return arr.filter((x: Record<string, unknown>) => String(x?.business_name || "").trim())
      } catch {
        return []
      }
    }
    return parseCsvText(trimmed)
  }

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const text = await file.text()
    setImportText(text)
    setImportPreviewCount(parseImportInput(text).length)
  }

  const handleImportSubmit = async () => {
    const rows = parseImportInput(importText)
    if (rows.length === 0) {
      setNotice({ type: "destructive", text: "No valid rows found in CSV or JSON." })
      return
    }
    setIsSaving(true)
    try {
      const res = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leads: rows }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Import failed")
      setImportOpen(false)
      setImportText("")
      setImportPreviewCount(0)
      setNotice({
        type: "success",
        text: `Imported ${json.imported ?? rows.length} agency leads via ICPDB bulk insert.`,
      })
      loadLeads()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Import failed",
      })
    } finally {
      setIsSaving(false)
    }
  }

  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="text-sm text-muted-foreground" role="status">
          Verifying admin session...
        </span>
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="size-4 text-primary" aria-hidden="true" />
              <CardTitle>Admin Authentication Required</CardTitle>
            </div>
            <CardDescription>
              Sign in via the Admin Console to manage agency leads and onchain outreach.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" nativeButton={false} render={<Link href="/admin" />}>
              Go to Admin Login
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const allOnPageSelected =
    leads.length > 0 && leads.every((l) => selectedIds.includes(l.id))

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav onLogout={handleLogout} adminEmail={adminEmail} />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 min-w-0 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <Users className="size-5 text-primary" aria-hidden="true" />
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Agency Leads &amp; Onchain Outreach
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Track Web2 agencies, audit readiness, pitch flexible packages, and move clients on-chain.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setImportOpen(true)}
            >
              <Upload className="size-4" aria-hidden="true" />
              <span>Import CSV/JSON</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<a href="/api/admin/leads?export=csv" />}
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Export CSV</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<a href="/api/admin/leads?export=json" />}
            >
              <span>Export JSON</span>
            </Button>
            <Button type="button" size="sm" onClick={openCreate}>
              <Plus className="size-4" aria-hidden="true" />
              <span>Add Agency Lead</span>
            </Button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Total Agencies</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{summary.total}</CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Active / Contacted</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{summary.contacted}</CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Interested &amp; Negotiating</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{summary.interested}</CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Onchain Live / Pipeline</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {summary.onchainLive} (${summary.pipelineValue.toLocaleString()})
              </CardTitle>
            </CardHeader>
          </Card>
        </div>

        {notice && (
          <Alert variant={notice.type} role="status" aria-live="polite">
            <AlertTitle>{notice.type === "success" ? "Success" : "Error"}</AlertTitle>
            <AlertDescription>{notice.text}</AlertDescription>
          </Alert>
        )}

        {/* Filter & Search Toolbar */}
        <Card>
          <CardContent className="p-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[220px]">
                <Search
                  className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <Input
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value)
                    setPage(1)
                  }}
                  placeholder="Search agency, website, contact, city, or email..."
                  className="pl-9"
                />
              </div>

              <Select
                value={statusFilter}
                onValueChange={(v) => {
                  if (v) {
                    setStatusFilter(v)
                    setPage(1)
                  }
                }}
              >
                <SelectTrigger className="w-[160px]" size="sm">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open Pipeline</SelectItem>
                  <SelectItem value="closed">Closed / Live</SelectItem>
                  {LEAD_STATUS_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={packageFilter}
                onValueChange={(v) => {
                  if (v) {
                    setPackageFilter(v)
                    setPage(1)
                  }
                }}
              >
                <SelectTrigger className="w-[180px]" size="sm">
                  <SelectValue placeholder="Package" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Packages</SelectItem>
                  {LEAD_PACKAGE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={sort}
                onValueChange={(v) => {
                  if (v) setSort(v)
                }}
              >
                <SelectTrigger className="w-[170px]" size="sm">
                  <SelectValue placeholder="Sort" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="score_desc">Highest Audit Score</SelectItem>
                  <SelectItem value="price_desc">Highest Quote ($)</SelectItem>
                  <SelectItem value="next_action">Next Action Due</SelectItem>
                </SelectContent>
              </Select>

              <Button
                type="button"
                variant={starredOnly ? "secondary" : "outline"}
                size="sm"
                onClick={() => {
                  setStarredOnly((v) => !v)
                  setPage(1)
                }}
              >
                <Star className="size-3.5" aria-hidden="true" />
                <span>Starred</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={loadLeads}
                disabled={isLoading}
              >
                <RefreshCw
                  className={`size-3.5 ${isLoading ? "animate-spin" : ""}`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </Button>
            </div>

            {selectedIds.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50">
                <span className="text-xs font-medium text-foreground tabular-nums">
                  {selectedIds.length} selected
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={isSaving}
                    onClick={() => handleBulkStatus("contacted")}
                  >
                    Mark Contacted
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={isSaving}
                    onClick={() => handleBulkStatus("interested")}
                  >
                    Mark Interested
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={isSaving}
                    onClick={() => handleBulkStatus("onchain_live")}
                  >
                    Mark Onchain Live
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    disabled={isSaving}
                    onClick={handleBulkDelete}
                  >
                    Delete Selected
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="overflow-hidden">
          {errorMsg ? (
            <CardContent className="p-6">
              <Alert variant="destructive">
                <AlertTitle>Failed to load leads</AlertTitle>
                <AlertDescription className="flex items-center justify-between gap-4">
                  <span>{errorMsg}</span>
                  <Button type="button" size="sm" variant="outline" onClick={loadLeads}>
                    Retry
                  </Button>
                </AlertDescription>
              </Alert>
            </CardContent>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-10">
                      <Checkbox
                        checked={allOnPageSelected}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedIds(leads.map((l) => l.id))
                          } else {
                            setSelectedIds([])
                          }
                        }}
                        aria-label="Select all leads on page"
                      />
                    </TableHead>
                    <TableHead>Agency / Business</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Website Audit</TableHead>
                    <TableHead>Package &amp; Quote</TableHead>
                    <TableHead>Next Action</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={8}>
                          <Skeleton className="h-10 w-full" />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : leads.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="py-12 text-center">
                        <div className="flex flex-col items-center gap-3">
                          <Users className="size-8 text-muted-foreground" aria-hidden="true" />
                          <div className="flex flex-col gap-0.5">
                            <p className="text-sm font-medium text-foreground">
                              No agency leads match your filters
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Add an agency manually or bulk-import a CSV/JSON prospect list.
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => setImportOpen(true)}
                            >
                              Import CSV/JSON
                            </Button>
                            <Button type="button" size="sm" onClick={openCreate}>
                              Add Agency Lead
                            </Button>
                          </div>
                        </div>
                      </TableCell>
                    </TableRow>
                  ) : (
                    leads.map((lead) => (
                      <TableRow key={lead.id}>
                        <TableCell>
                          <Checkbox
                            checked={selectedIds.includes(lead.id)}
                            onCheckedChange={(checked) => {
                              setSelectedIds((prev) =>
                                checked
                                  ? [...prev, lead.id]
                                  : prev.filter((x) => x !== lead.id)
                              )
                            }}
                            aria-label={`Select ${lead.business_name}`}
                          />
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-3 min-w-[210px]">
                            <div className="size-8 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center justify-center text-xs font-semibold shrink-0">
                              {getInitials(lead.business_name)}
                            </div>
                            <div className="flex flex-col gap-0.5 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-sm font-medium text-foreground truncate">
                                  {lead.business_name}
                                </span>
                                {lead.website && (
                                  <a
                                    href={
                                      lead.website.startsWith("http")
                                        ? lead.website
                                        : `https://${lead.website}`
                                    }
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-muted-foreground hover:text-primary"
                                    title={lead.website}
                                  >
                                    <ExternalLink className="size-3" aria-hidden="true" />
                                  </a>
                                )}
                              </div>
                              <span className="text-xs text-muted-foreground truncate">
                                {[lead.category, lead.location].filter(Boolean).join(" • ") ||
                                  "Agency"}
                              </span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-0.5 text-xs min-w-[160px]">
                            <span className="font-medium text-foreground">
                              {lead.contact_name || "Unassigned"}
                            </span>
                            {lead.phone && (
                              <span className="text-muted-foreground tabular-nums">
                                {lead.phone}
                              </span>
                            )}
                            {lead.email && (
                              <span className="text-muted-foreground truncate max-w-[180px]">
                                {lead.email}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <Select
                            value={lead.status}
                            onValueChange={(v) => {
                              if (v) handleInlinePatch(lead.id, { status: v as LeadStatus })
                            }}
                          >
                            <SelectTrigger className="w-[140px]" size="sm">
                              <Badge variant={getStatusVariant(lead.status)}>
                                {LEAD_STATUS_OPTIONS.find((o) => o.value === lead.status)?.label ||
                                  lead.status}
                              </Badge>
                            </SelectTrigger>
                            <SelectContent>
                              {LEAD_STATUS_OPTIONS.map((opt) => (
                                <SelectItem key={opt.value} value={opt.value}>
                                  {opt.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-1 min-w-[160px]">
                            <div className="flex items-center gap-1.5">
                              <Badge variant="outline" className="tabular-nums">
                                Score {lead.audit_score}/100
                              </Badge>
                            </div>
                            {lead.audit_note && (
                              <span className="text-xs text-muted-foreground truncate max-w-[190px]">
                                {lead.audit_note}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-0.5 min-w-[140px]">
                            <span className="text-sm font-semibold text-foreground tabular-nums">
                              ${Number(lead.quoted_price || 0).toLocaleString()} {lead.currency}
                            </span>
                            <span className="text-xs text-muted-foreground">
                              {LEAD_PACKAGE_OPTIONS.find((p) => p.value === lead.package_type)
                                ?.label || lead.package_type}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex flex-col gap-0.5 text-xs min-w-[140px]">
                            <span className="font-medium text-foreground">
                              {lead.next_action || "+ Set action"}
                            </span>
                            {lead.next_action_date && (
                              <span className="text-muted-foreground tabular-nums">
                                {lead.next_action_date}
                              </span>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-1">
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              onClick={() =>
                                handleInlinePatch(lead.id, { starred: !lead.starred })
                              }
                              title={lead.starred ? "Unstar" : "Star priority"}
                            >
                              <Star
                                className={`size-3.5 ${
                                  lead.starred ? "text-amber-500" : "text-muted-foreground"
                                }`}
                                aria-hidden="true"
                              />
                            </Button>
                            {lead.phone && (
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                nativeButton={false}
                                render={<a href={`tel:${lead.phone}`} />}
                                title={`Call ${lead.phone}`}
                              >
                                <Phone className="size-3.5" aria-hidden="true" />
                              </Button>
                            )}
                            {lead.email && (
                              <Button
                                variant="ghost"
                                size="icon-xs"
                                nativeButton={false}
                                render={
                                  <a
                                    href={`mailto:${lead.email}?subject=${encodeURIComponent(
                                      `Move ${lead.business_name} On-Chain (ICP)`
                                    )}`}
                                  />
                                }
                                title={`Email ${lead.email}`}
                              >
                                <Mail className="size-3.5" aria-hidden="true" />
                              </Button>
                            )}
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => openEdit(lead)}
                              title="Edit lead"
                            >
                              <Pencil className="size-3.5" aria-hidden="true" />
                            </Button>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => handleDeleteLead(lead.id)}
                              title="Delete lead"
                            >
                              <Trash2 className="size-3.5 text-destructive" aria-hidden="true" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          )}

          {/* Pagination Footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3 border-t border-border/50 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="tabular-nums">
                Showing{" "}
                {pagination.total === 0
                  ? 0
                  : (pagination.page - 1) * pagination.pageSize + 1}
                –{Math.min(pagination.page * pagination.pageSize, pagination.total)} of{" "}
                {pagination.total} agencies
              </span>
              <Select
                value={String(pageSize)}
                onValueChange={(v) => {
                  if (v) {
                    setPageSize(Number(v))
                    setPage(1)
                  }
                }}
              >
                <SelectTrigger className="w-[88px]" size="sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10 / pg</SelectItem>
                  <SelectItem value="15">15 / pg</SelectItem>
                  <SelectItem value="25">25 / pg</SelectItem>
                  <SelectItem value="50">50 / pg</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pagination.page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="size-3.5" aria-hidden="true" />
                <span>Prev</span>
              </Button>
              <span className="tabular-nums px-2">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
              >
                <span>Next</span>
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Add / Edit Lead Drawer */}
        <Sheet open={dialogOpen} onOpenChange={setDialogOpen}>
          <SheetContent side="right" className="w-full sm:max-w-xl p-0 flex flex-col gap-0">
            <SheetHeader className="px-6 py-4 border-b border-border/50 shrink-0">
              <SheetTitle>
                {form.id ? "Edit Agency Lead" : "Add Agency Lead"}
              </SheetTitle>
              <SheetDescription>
                Save agency details, audit notes, and flexible onchain pricing into ICPDB.
              </SheetDescription>
            </SheetHeader>
            <form onSubmit={handleSaveLead} className="flex-1 flex flex-col min-h-0">
              <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <Label>Business / Agency Name *</Label>
                    <Input
                      required
                      value={form.business_name || ""}
                      onChange={(e) => setForm({ ...form, business_name: e.target.value })}
                      placeholder="Northfield Digital Agency"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Website URL</Label>
                    <div className="relative">
                      <Globe
                        className="size-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <Input
                        value={form.website || ""}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        placeholder="https://agency.com"
                        className="pl-8"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Category / Niche</Label>
                    <Input
                      value={form.category || ""}
                      onChange={(e) => setForm({ ...form, category: e.target.value })}
                      placeholder="Web Agency, SaaS, Ecommerce..."
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Location</Label>
                    <Input
                      value={form.location || ""}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="London, UK / Remote"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Contact Name</Label>
                    <Input
                      value={form.contact_name || ""}
                      onChange={(e) => setForm({ ...form, contact_name: e.target.value })}
                      placeholder="Founder / CTO name"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Email</Label>
                    <Input
                      type="email"
                      value={form.email || ""}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="founder@agency.com"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Phone / WhatsApp</Label>
                    <Input
                      value={form.phone || ""}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+44 7700 900418"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Status</Label>
                    <Select
                      value={form.status || "new"}
                      onValueChange={(v) => {
                        if (v) setForm({ ...form, status: v as LeadStatus })
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {LEAD_STATUS_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Onchain Package</Label>
                    <Select
                      value={form.package_type || "frontend_only"}
                      onValueChange={(v) => {
                        if (v) {
                          const opt = LEAD_PACKAGE_OPTIONS.find((p) => p.value === v)
                          setForm({
                            ...form,
                            package_type: v as LeadPackage,
                            quoted_price: opt ? opt.defaultPrice : form.quoted_price,
                          })
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {LEAD_PACKAGE_OPTIONS.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Flexible Pricing (USD)</Label>
                    <Input
                      type="number"
                      min={0}
                      value={form.quoted_price ?? 50}
                      onChange={(e) =>
                        setForm({ ...form, quoted_price: Number(e.target.value) || 0 })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Audit Score (0-100)</Label>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={form.audit_score ?? 50}
                      onChange={(e) =>
                        setForm({ ...form, audit_score: Number(e.target.value) || 0 })
                      }
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Website Audit Note</Label>
                    <Input
                      value={form.audit_note || ""}
                      onChange={(e) => setForm({ ...form, audit_note: e.target.value })}
                      placeholder="e.g. Slow WordPress / High AWS bill"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Next Action</Label>
                    <Input
                      value={form.next_action || ""}
                      onChange={(e) => setForm({ ...form, next_action: e.target.value })}
                      placeholder="Send Motoko pitch / Follow-up call"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label>Next Action Date</Label>
                    <Input
                      type="date"
                      value={form.next_action_date || ""}
                      onChange={(e) => setForm({ ...form, next_action_date: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Outreach Notes</Label>
                  <Textarea
                    rows={3}
                    value={form.notes || ""}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="Key pain points, decision maker info, custom requirements..."
                  />
                </div>
              </div>

              <SheetFooter className="px-6 py-4 border-t border-border/50 flex-row justify-end gap-2 shrink-0">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Agency Lead"}
                </Button>
              </SheetFooter>
            </form>
          </SheetContent>
        </Sheet>

        {/* Import CSV / JSON Drawer */}
        <Sheet open={importOpen} onOpenChange={setImportOpen}>
          <SheetContent side="right" className="w-full sm:max-w-xl p-0 flex flex-col gap-0">
            <SheetHeader className="px-6 py-4 border-b border-border/50 shrink-0">
              <SheetTitle>Import Agency Leads (CSV or JSON)</SheetTitle>
              <SheetDescription>
                Upload a `.csv` or `.json` prospect list or paste rows below to bulk-insert into ICPDB.
              </SheetDescription>
            </SheetHeader>
            <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label>Upload CSV / JSON File</Label>
                <Input type="file" accept=".csv,.json,.txt" onChange={handleImportFile} />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <Label>Or Paste CSV / JSON</Label>
                  {importText && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="xs"
                      onClick={() => {
                        setImportText("")
                        setImportPreviewCount(0)
                      }}
                    >
                      Clear
                    </Button>
                  )}
                </div>
                <Textarea
                  value={importText}
                  onChange={(e) => {
                    setImportText(e.target.value)
                    setImportPreviewCount(parseImportInput(e.target.value).length)
                  }}
                  placeholder={`business_name,website,category,location,email,phone,quoted_price\nAcme Web,https://acme.co,Web Agency,NYC,hi@acme.co,+12125550100,120`}
                  className="h-72 min-h-72 max-h-72 overflow-y-auto resize-none font-mono text-xs"
                />
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="font-medium text-foreground tabular-nums">
                  Detected valid leads: {importPreviewCount}
                </span>
                <span>Bulk insert via ICPDB</span>
              </div>
            </div>
            <SheetFooter className="px-6 py-4 border-t border-border/50 flex-row justify-end gap-2 shrink-0">
              <Button type="button" variant="outline" onClick={() => setImportOpen(false)}>
                Cancel
              </Button>
              <Button
                type="button"
                disabled={isSaving || importPreviewCount === 0}
                onClick={handleImportSubmit}
              >
                {isSaving ? "Importing..." : `Import ${importPreviewCount} Leads`}
              </Button>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </main>
    </div>
  )
}

export default function AdminLeadsPage() {
  return (
    <React.Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <span className="text-sm text-muted-foreground">Loading Agency Leads CRM...</span>
        </div>
      }
    >
      <LeadsCrmContent />
    </React.Suspense>
  )
}
