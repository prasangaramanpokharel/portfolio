"use client"

import * as React from "react"
import Link from "next/link"
import { DatabaseGlassIcon as Database } from "@thesvg/ui-react/database"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"
import { LockGlassIcon as Lock } from "@thesvg/ui-react/lock"
import { PlusGlassIcon as Plus } from "@thesvg/ui-react/plus"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { RotateCcwGlassIcon as RotateCcw } from "@thesvg/ui-react/rotate-ccw"
import { SaveGlassIcon as Save } from "@thesvg/ui-react/save"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
import { UploadGlassIcon as Upload } from "@thesvg/ui-react/upload"
import { AdminNav } from "@/components/admin/admin-nav"
import { Alert, AlertDescription, AlertTitle } from "@/components/reui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { SiteSectionRecord } from "@/lib/site-content"
import { cn } from "@/lib/utils"

interface IcpdbTelemetry {
  health?: { status: string; engine: string }
  stats?: {
    queries: number
    xactCommits: number
    xactRollbacks: number
    cacheHits: number
    cacheMisses: number
    rowsInserted: number
  } | null
  describe?: {
    databaseId: string
    tableCount: number
    totalRows: number
  } | null
  tables?: { name: string; rowCount: number }[]
  cacheEntries?: number
  certifiedRoot?: { epoch?: number; rootHash?: string } | null
}

interface BenchmarkResult {
  network: { count: number; p50Ms: number; p95Ms: number; p99Ms: number; rps: number }
  l1Cache: { count: number; p50Ms: number; p95Ms: number; p99Ms: number; rps: number }
}

export default function AdminSiteSectionsPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminEmail, setAdminEmail] = React.useState("")
  const [sections, setSections] = React.useState<SiteSectionRecord[]>([])
  const [selectedId, setSelectedId] = React.useState<string>("hero")
  const [telemetry, setTelemetry] = React.useState<IcpdbTelemetry | null>(null)
  const [benchmark, setBenchmark] = React.useState<BenchmarkResult | null>(null)
  const [isBulkRunning, setIsBulkRunning] = React.useState(false)
  const [subscribers, setSubscribers] = React.useState<{ email: string; subscribed_at: string }[]>([])

  const [isLoading, setIsLoading] = React.useState(true)
  const [isSaving, setIsSaving] = React.useState(false)
  const [uploadingKey, setUploadingKey] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<{ type: "success" | "destructive"; text: string } | null>(
    null
  )

  const loadSections = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const [secRes, subRes] = await Promise.all([
        fetch("/api/site/sections?telemetry=true"),
        fetch("/api/newsletter"),
      ])
      const secJson = await secRes.json()
      const subJson = await subRes.json().catch(() => ({}))

      if (Array.isArray(secJson?.sections)) {
        setSections(secJson.sections)
      }
      if (secJson?.icpdb) {
        setTelemetry(secJson.icpdb)
      }
      if (Array.isArray(subJson?.subscribers)) {
        setSubscribers(subJson.subscribers)
      }
    } catch {
      setNotice({ type: "destructive", text: "Failed to load site sections from ICPDB." })
    } finally {
      setIsLoading(false)
    }
  }, [])

  React.useEffect(() => {
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data) => {
        if (data?.authenticated) {
          setIsAuthenticated(true)
          setAdminEmail(data.user?.email || "")
          loadSections()
        } else {
          setIsAuthenticated(false)
          setIsLoading(false)
        }
      })
      .catch(() => {
        setIsAuthenticated(false)
        setIsLoading(false)
      })
  }, [loadSections])

  const handleExportBackup = async () => {
    setIsBulkRunning(true)
    setNotice(null)
    try {
      const res = await fetch("/api/site/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "backup" }),
      })
      const json = await safeJson(res)
      if (!res.ok || !json?.backup) throw new Error(json?.error || "Backup failed")
      const blob = new Blob([String(json.backup)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `icpdb-backup-${new Date().toISOString().slice(0, 10)}.enc.json`
      a.click()
      URL.revokeObjectURL(url)
      setNotice({
        type: "success",
        text: "Exported AES-256-GCM encrypted ICPDB backup.",
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Backup export failed",
      })
    } finally {
      setIsBulkRunning(false)
    }
  }

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthenticated(false)
  }

  const activeSection = React.useMemo(
    () => sections.find((s) => s.id === selectedId) || sections[0] || null,
    [sections, selectedId]
  )

  const updateActiveSection = (patch: Partial<SiteSectionRecord>) => {
    if (!activeSection) return
    setSections((prev) =>
      prev.map((s) => (s.id === activeSection.id ? { ...s, ...patch } : s))
    )
  }

  const updateActiveData = (dataPatch: Record<string, unknown>) => {
    if (!activeSection) return
    updateActiveSection({
      data: { ...(activeSection.data as Record<string, unknown>), ...dataPatch },
    })
  }

  const safeJson = async (res: Response) => {
    const text = await res.text()
    try {
      return text ? JSON.parse(text) : {}
    } catch {
      return { error: text || `HTTP ${res.status}` }
    }
  }

  const handleUploadAsset = async (
    file: File,
    folder: string,
    onUrl: (url: string) => void,
    key: string
  ) => {
    setUploadingKey(key)
    setNotice(null)
    try {
      const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-")
      const formData = new FormData()
      formData.append("file", file)
      formData.append("path", `/site/${folder}/${Date.now()}-${cleanName}`)
      const res = await fetch("/api/storage", { method: "POST", body: formData })
      const json = await safeJson(res)
      if (!res.ok || !json?.url) {
        throw new Error(json?.error || `Asset upload failed (HTTP ${res.status})`)
      }
      onUrl(json.url)
      setNotice({
        type: "success",
        text: `Asset uploaded to ICPay Bucket (${json.url}). Click Save Section to store in ICPDB.`,
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Upload error",
      })
    } finally {
      setUploadingKey(null)
    }
  }

  const handleSave = async () => {
    if (!activeSection) return
    setIsSaving(true)
    setNotice(null)
    try {
      const res = await fetch(`/api/site/sections/${activeSection.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(activeSection),
      })
      const json = await safeJson(res)
      if (!res.ok) {
        throw new Error(json?.error || `Failed to save section (HTTP ${res.status})`)
      }
      if (json?.section) {
        updateActiveSection(json.section)
      }
      setNotice({
        type: "success",
        text: `Saved "${activeSection.label}" to ICPDB. Live landing page updated.`,
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to save section",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = async () => {
    if (!activeSection) return
    setIsSaving(true)
    setNotice(null)
    try {
      const res = await fetch(`/api/site/sections/${activeSection.id}`, {
        method: "POST",
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Failed to reset section")
      if (json?.section) {
        updateActiveSection(json.section)
      }
      setNotice({
        type: "success",
        text: `Reset "${activeSection.label}" to default content in ICPDB.`,
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Reset failed",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleBulkAction = async (action: "enable_all" | "disable_all" | "reset_all") => {
    setIsBulkRunning(true)
    setNotice(null)
    try {
      const res = await fetch("/api/site/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Bulk action failed")
      if (Array.isArray(json?.sections)) {
        setSections(json.sections)
      }
      const label =
        action === "enable_all"
          ? "Enabled all 10 landing sections via ICPDB patch."
          : action === "disable_all"
            ? "Disabled all 10 landing sections via ICPDB patch."
            : "Reset all 10 landing sections to defaults via ICPDB upsert."
      setNotice({ type: "success", text: label })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Bulk action failed",
      })
    } finally {
      setIsBulkRunning(false)
    }
  }

  const handleRunBenchmark = async () => {
    setIsBulkRunning(true)
    setNotice(null)
    try {
      const res = await fetch("/api/site/sections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "benchmark" }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Benchmark failed")
      if (json?.benchmark) {
        setBenchmark(json.benchmark)
      }
      setNotice({
        type: "success",
        text: "Completed live ICPDB network vs L1 cache read benchmark.",
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Benchmark failed",
      })
    } finally {
      setIsBulkRunning(false)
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
              Sign in via the Admin Console to edit dynamic site sections and asset paths.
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

  const dataObj = (activeSection?.data || {}) as Record<string, unknown>

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav onLogout={handleLogout} adminEmail={adminEmail} />

      <main className="flex-1 p-4 sm:p-8 max-w-6xl flex flex-col gap-6 min-w-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Layers className="size-5 text-primary" aria-hidden="true" />
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Dynamic Site Sections (ICPDB)
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Edit landing page copy, toggle sections, and manage asset paths stored in ICPDB.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadSections}
              disabled={isLoading}
            >
              <RefreshCw
                className={`size-4 ${isLoading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              nativeButton={false}
              render={<Link href="/" target="_blank" />}
            >
              <span>View Live Site</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {/* ICPDB Engine Telemetry & Bulk Actions */}
        {telemetry && (
          <Card size="sm">
            <CardContent className="flex flex-col gap-3 py-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <Database className="size-4 text-primary" aria-hidden="true" />
                  <span className="text-xs font-medium text-foreground">
                    ICPDB v0.2.1: {telemetry.health?.status || "ok"}
                  </span>
                  <Badge variant="secondary">0-Cycle GET + ETag 304</Badge>
                  {telemetry.certifiedRoot?.epoch !== undefined && (
                    <Badge variant="outline" className="tabular-nums">
                      Epoch #{telemetry.certifiedRoot.epoch}
                    </Badge>
                  )}
                  <Badge variant="secondary">
                    {telemetry.describe?.tableCount ?? telemetry.tables?.length ?? 0} Tables
                  </Badge>
                  <Badge variant="outline" className="tabular-nums">
                    {telemetry.describe?.totalRows ?? 0} Total Rows
                  </Badge>
                  <Badge variant="outline" className="tabular-nums">
                    L1 Cache: {telemetry.cacheEntries ?? 0}
                  </Badge>
                  {telemetry.stats && (
                    <>
                      <Badge variant="outline" className="tabular-nums">
                        Queries: {telemetry.stats.queries}
                      </Badge>
                      <Badge variant="outline" className="tabular-nums">
                        Commits: {telemetry.stats.xactCommits}
                      </Badge>
                      <Badge variant="outline" className="tabular-nums">
                        Hits: {telemetry.stats.cacheHits}
                      </Badge>
                    </>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isBulkRunning}
                    onClick={handleExportBackup}
                  >
                    Encrypted Backup
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isBulkRunning}
                    onClick={() => handleBulkAction("enable_all")}
                  >
                    Enable All
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isBulkRunning}
                    onClick={() => handleBulkAction("disable_all")}
                  >
                    Disable All
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isBulkRunning}
                    onClick={() => handleBulkAction("reset_all")}
                  >
                    Reset All
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    disabled={isBulkRunning}
                    onClick={handleRunBenchmark}
                  >
                    {isBulkRunning ? "Running..." : "Run Benchmark"}
                  </Button>
                </div>
              </div>

              {benchmark && (
                <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-border/50 text-xs text-muted-foreground tabular-nums">
                  <span>
                    <strong className="text-foreground">Network ({benchmark.network.count}x):</strong>{" "}
                    p50 {benchmark.network.p50Ms.toFixed(1)}ms / p95 {benchmark.network.p95Ms.toFixed(1)}ms ({Math.round(benchmark.network.rps)} req/s)
                  </span>
                  <span>
                    <strong className="text-foreground">L1 Cache ({benchmark.l1Cache.count}x):</strong>{" "}
                    p50 {benchmark.l1Cache.p50Ms.toFixed(4)}ms / p95 {benchmark.l1Cache.p95Ms.toFixed(4)}ms ({Math.round(benchmark.l1Cache.rps).toLocaleString()} req/s)
                  </span>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {notice && (
          <Alert variant={notice.type} role="status" aria-live="polite">
            <AlertTitle>{notice.type === "success" ? "Saved" : "Error"}</AlertTitle>
            <AlertDescription>{notice.text}</AlertDescription>
          </Alert>
        )}

        {/* Vertical Rail + Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Section Rail */}
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>Landing Sections</CardTitle>
              <CardDescription>Select a section to edit one by one.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
              {sections.map((sec) => {
                const isSelected = sec.id === activeSection?.id
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setSelectedId(sec.id)}
                    aria-current={isSelected ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-colors whitespace-nowrap",
                      isSelected
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    )}
                  >
                    <span>{sec.label}</span>
                    <Badge variant={sec.enabled ? "secondary" : "outline"}>
                      {sec.enabled ? "On" : "Off"}
                    </Badge>
                  </button>
                )
              })}
            </CardContent>
          </Card>

          {/* Active Section Editor */}
          {activeSection && (
            <Card className="lg:col-span-8">
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <CardTitle>{activeSection.label}</CardTitle>
                  <CardDescription>
                    Section ID: {activeSection.id} — stored in ICPDB site_sections
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="sec-enabled" className="text-xs">
                    Visible
                  </Label>
                  <Switch
                    id="sec-enabled"
                    checked={activeSection.enabled}
                    onCheckedChange={(checked) => updateActiveSection({ enabled: checked })}
                  />
                </div>
              </CardHeader>

              <CardContent className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sec-badge">Badge</Label>
                    <Input
                      id="sec-badge"
                      value={activeSection.badge}
                      onChange={(e) => updateActiveSection({ badge: e.target.value })}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor="sec-title">Section Title</Label>
                    <Input
                      id="sec-title"
                      value={activeSection.title}
                      onChange={(e) => updateActiveSection({ title: e.target.value })}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="sec-subtitle">Subtitle / Description</Label>
                  <Textarea
                    id="sec-subtitle"
                    rows={2}
                    value={activeSection.subtitle}
                    onChange={(e) => updateActiveSection({ subtitle: e.target.value })}
                  />
                </div>

                {/* Hero Specific Controls */}
                {activeSection.id === "hero" && (
                  <>
                    <Separator />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label>Announcement Text</Label>
                        <Input
                          value={String(dataObj.announcementText || "")}
                          onChange={(e) => updateActiveData({ announcementText: e.target.value })}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Announcement Link</Label>
                        <Input
                          value={String(dataObj.announcementHref || "")}
                          onChange={(e) => updateActiveData({ announcementHref: e.target.value })}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Primary CTA Label</Label>
                        <Input
                          value={String(dataObj.primaryCtaLabel || "")}
                          onChange={(e) => updateActiveData({ primaryCtaLabel: e.target.value })}
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label>Primary CTA Link</Label>
                        <Input
                          value={String(dataObj.primaryCtaHref || "")}
                          onChange={(e) => updateActiveData({ primaryCtaHref: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Label>Hero Avatars &amp; Image Paths</Label>
                      {((dataObj.avatars as Array<{ id: number; name: string; designation: string; image: string }>) || []).map(
                        (av, idx, arr) => (
                          <div key={av.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-lg border border-border p-3">
                            <Input
                              value={av.name}
                              placeholder="Name"
                              onChange={(e) => {
                                const next = [...arr]
                                next[idx] = { ...av, name: e.target.value }
                                updateActiveData({ avatars: next })
                              }}
                            />
                            <Input
                              value={av.designation}
                              placeholder="Role"
                              onChange={(e) => {
                                const next = [...arr]
                                next[idx] = { ...av, designation: e.target.value }
                                updateActiveData({ avatars: next })
                              }}
                            />
                            <div className="flex items-center gap-2">
                              <Input
                                value={av.image}
                                placeholder="/pp.webp"
                                onChange={(e) => {
                                  const next = [...arr]
                                  next[idx] = { ...av, image: e.target.value }
                                  updateActiveData({ avatars: next })
                                }}
                              />
                              <label className="cursor-pointer shrink-0">
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0]
                                    if (!file) return
                                    handleUploadAsset(
                                      file,
                                      "avatars",
                                      (url) => {
                                        const next = [...arr]
                                        next[idx] = { ...av, image: url }
                                        updateActiveData({ avatars: next })
                                      },
                                      `av-${idx}`
                                    )
                                  }}
                                />
                                <span className="inline-flex items-center justify-center rounded-md border border-border p-2 hover:bg-muted">
                                  <Upload className="size-4" aria-hidden="true" />
                                </span>
                              </label>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </>
                )}

                {/* Projects Specific Controls */}
                {activeSection.id === "projects" && (
                  <>
                    <Separator />
                    <div className="flex items-center justify-between gap-2">
                      <Label>Project Cards &amp; Asset Paths</Label>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const items = (dataObj.items as Array<Record<string, unknown>>) || []
                          updateActiveData({
                            items: [
                              ...items,
                              {
                                title: "New Project",
                                category: "Web App",
                                image: "/showcase/icppay/main.webp",
                                description: "Project description...",
                                tags: ["Next.js", "ICPDB"],
                                link: "https://prasangapokharel.com.np",
                                featured: false,
                              },
                            ],
                          })
                        }}
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        <span>Add Project</span>
                      </Button>
                    </div>

                    <div className="flex flex-col gap-3">
                      {((dataObj.items as Array<{
                        title: string
                        category: string
                        image: string
                        description: string
                        tags: string[]
                        link?: string
                      }>) || []).map((proj, idx, arr) => (
                        <div key={idx} className="rounded-xl border border-border p-3 flex flex-col gap-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-foreground">
                              Project #{idx + 1}
                            </span>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon-xs"
                              aria-label={`Remove project ${idx + 1}`}
                              onClick={() => {
                                updateActiveData({ items: arr.filter((_, i) => i !== idx) })
                              }}
                            >
                              <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                            </Button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <Input
                              value={proj.title}
                              placeholder="Title"
                              onChange={(e) => {
                                const next = [...arr]
                                next[idx] = { ...proj, title: e.target.value }
                                updateActiveData({ items: next })
                              }}
                            />
                            <Input
                              value={proj.category}
                              placeholder="Category"
                              onChange={(e) => {
                                const next = [...arr]
                                next[idx] = { ...proj, category: e.target.value }
                                updateActiveData({ items: next })
                              }}
                            />
                            <div className="flex items-center gap-2">
                              <Input
                                value={proj.image}
                                placeholder="Image path or URL"
                                onChange={(e) => {
                                  const next = [...arr]
                                  next[idx] = { ...proj, image: e.target.value }
                                  updateActiveData({ items: next })
                                }}
                              />
                              <label className="cursor-pointer shrink-0">
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="sr-only"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0]
                                    if (!file) return
                                    handleUploadAsset(
                                      file,
                                      "projects",
                                      (url) => {
                                        const next = [...arr]
                                        next[idx] = { ...proj, image: url }
                                        updateActiveData({ items: next })
                                      },
                                      `proj-${idx}`
                                    )
                                  }}
                                />
                                <span className="inline-flex items-center justify-center rounded-md border border-border p-2 hover:bg-muted">
                                  <Upload className="size-4" aria-hidden="true" />
                                </span>
                              </label>
                            </div>
                            <Input
                              value={proj.link || ""}
                              placeholder="Live URL"
                              onChange={(e) => {
                                const next = [...arr]
                                next[idx] = { ...proj, link: e.target.value }
                                updateActiveData({ items: next })
                              }}
                            />
                          </div>

                          <Textarea
                            rows={2}
                            value={proj.description}
                            onChange={(e) => {
                              const next = [...arr]
                              next[idx] = { ...proj, description: e.target.value }
                              updateActiveData({ items: next })
                            }}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Showcase Screenshots */}
                {activeSection.id === "showcase" && (
                  <>
                    <Separator />
                    <div className="flex items-center justify-between gap-2">
                      <Label>Showcase Screenshot Asset Paths</Label>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          const list = (dataObj.screenshots as string[]) || []
                          updateActiveData({ screenshots: [...list, "/showcase/icppay/main.webp"] })
                        }}
                      >
                        <Plus className="size-4" aria-hidden="true" />
                        <span>Add Image Path</span>
                      </Button>
                    </div>
                    <div className="flex flex-col gap-2">
                      {((dataObj.screenshots as string[]) || []).map((src, idx, arr) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Input
                            value={src}
                            onChange={(e) => {
                              const next = [...arr]
                              next[idx] = e.target.value
                              updateActiveData({ screenshots: next })
                            }}
                          />
                          <label className="cursor-pointer shrink-0">
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0]
                                if (!file) return
                                handleUploadAsset(
                                  file,
                                  "showcase",
                                  (url) => {
                                    const next = [...arr]
                                    next[idx] = url
                                    updateActiveData({ screenshots: next })
                                  },
                                  `shot-${idx}`
                                )
                              }}
                            />
                            <span className="inline-flex items-center justify-center rounded-md border border-border p-2 hover:bg-muted">
                              <Upload className="size-4" aria-hidden="true" />
                            </span>
                          </label>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Remove screenshot ${idx + 1}`}
                            onClick={() =>
                              updateActiveData({ screenshots: arr.filter((_, i) => i !== idx) })
                            }
                          >
                            <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {/* Packages / Content / Certifications / Velocity / Newsletter JSON & Quick Editors */}
                {["packages", "content", "certifications", "velocity"].includes(activeSection.id) && (
                  <>
                    <Separator />
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="sec-json">Items &amp; Asset Paths (JSON)</Label>
                      <Textarea
                        id="sec-json"
                        rows={10}
                        className="font-mono text-xs"
                        value={JSON.stringify(activeSection.data, null, 2)}
                        onChange={(e) => {
                          try {
                            const parsed = JSON.parse(e.target.value)
                            updateActiveSection({ data: parsed })
                          } catch {
                            // Allow user to finish typing valid JSON
                          }
                        }}
                      />
                      <span className="text-xs text-muted-foreground">
                        {uploadingKey ? "Uploading asset..." : "Edit item titles, links, and asset paths directly."}
                      </span>
                    </div>
                  </>
                )}

                {activeSection.id === "newsletter" && (
                  <>
                    <Separator />
                    <div className="flex flex-col gap-2">
                      <Label>ICPDB Newsletter Subscribers ({subscribers.length})</Label>
                      {subscribers.length === 0 ? (
                        <p className="text-xs text-muted-foreground">
                          No subscribers yet. Subscriptions on the landing page save directly to ICPDB.
                        </p>
                      ) : (
                        <div className="flex flex-col gap-1.5">
                          {subscribers.map((sub) => (
                            <div
                              key={sub.email}
                              className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs"
                            >
                              <span className="font-medium text-foreground">{sub.email}</span>
                              <span className="text-muted-foreground">{sub.subscribed_at}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </CardContent>

              <CardFooter className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleReset}
                  disabled={isSaving}
                >
                  <RotateCcw className="size-4" aria-hidden="true" />
                  <span>Reset Default</span>
                </Button>

                <Button type="button" onClick={handleSave} disabled={isSaving}>
                  <Save className="size-4" aria-hidden="true" />
                  <span>{isSaving ? "Saving to ICPDB..." : "Save Section"}</span>
                </Button>
              </CardFooter>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}
