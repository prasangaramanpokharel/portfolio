"use client"

import * as React from "react"
import Link from "next/link"
import { LockGlassIcon as Lock } from "@thesvg/ui-react/lock"
import { PencilGlassIcon as Pencil } from "@thesvg/ui-react/pencil"
import { PlusGlassIcon as Plus } from "@thesvg/ui-react/plus"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { TargetGlassIcon as Target } from "@thesvg/ui-react/target"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import type { OutreachTarget } from "@/lib/leads-db"

const EMPTY_TARGET: Partial<OutreachTarget> = {
  title: "",
  period: "daily",
  channel: "all",
  target_value: 20,
  current_value: 0,
  unit: "agencies",
  period_key: new Date().toISOString().slice(0, 10),
  notes: "",
}

export default function AdminTargetsPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminEmail, setAdminEmail] = React.useState("")
  const [targets, setTargets] = React.useState<OutreachTarget[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [isSaving, setIsSaving] = React.useState(false)
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null)
  const [notice, setNotice] = React.useState<{ type: "success" | "destructive"; text: string } | null>(
    null
  )

  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [form, setForm] = React.useState<Partial<OutreachTarget>>(EMPTY_TARGET)

  const loadTargets = React.useCallback(async () => {
    setIsLoading(true)
    setErrorMsg(null)
    try {
      const res = await fetch("/api/admin/targets", { cache: "no-store" })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Failed to load targets")
      setTargets(json.targets || [])
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Failed to load targets")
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
          loadTargets()
        } else {
          setIsAuthenticated(false)
          setIsLoading(false)
        }
      })
      .catch(() => {
        setIsAuthenticated(false)
        setIsLoading(false)
      })
  }, [loadTargets])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthenticated(false)
  }

  const handleIncrement = async (target: OutreachTarget, delta: number) => {
    const nextVal = Math.max(0, target.current_value + delta)
    setTargets((prev) =>
      prev.map((t) => (t.id === target.id ? { ...t, current_value: nextVal } : t))
    )
    try {
      const res = await fetch("/api/admin/targets", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: target.id, delta }),
      })
      if (!res.ok) throw new Error("Failed to increment target")
    } catch {
      loadTargets()
    }
  }

  const handleSaveTarget = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title?.trim()) return
    setIsSaving(true)
    setNotice(null)
    try {
      const res = await fetch("/api/admin/targets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json?.error || "Failed to save target")
      setDialogOpen(false)
      setNotice({ type: "success", text: `Saved target "${form.title}" in ICPDB.` })
      loadTargets()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to save target",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleDeleteTarget = async (id: string) => {
    if (!window.confirm("Delete this outreach target?")) return
    try {
      const res = await fetch(`/api/admin/targets?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      })
      if (!res.ok) throw new Error("Delete failed")
      setNotice({ type: "success", text: "Target deleted." })
      loadTargets()
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Delete failed",
      })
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
              Sign in via the Admin Console to manage daily and weekly outreach targets.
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

  const dailyTargets = targets.filter((t) => t.period === "daily")
  const weeklyTargets = targets.filter((t) => t.period === "weekly")
  const dailyOutreach = dailyTargets.reduce((a, t) => a + t.current_value, 0)
  const dailyGoal = dailyTargets.reduce((a, t) => a + t.target_value, 0)
  const weeklyOutreach = weeklyTargets
    .filter((t) => t.channel !== "revenue")
    .reduce((a, t) => a + t.current_value, 0)
  const weeklyGoal = weeklyTargets
    .filter((t) => t.channel !== "revenue")
    .reduce((a, t) => a + t.target_value, 0)
  const revenueTarget = targets.find((t) => t.channel === "revenue")

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav onLogout={handleLogout} adminEmail={adminEmail} />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col gap-6 min-w-0 max-w-7xl">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2">
              <Target className="size-5 text-primary" aria-hidden="true" />
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Daily &amp; Weekly Outreach Targets
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Set daily agency outreach quotas, track weekly conversion goals, and log progress in ICPDB.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadTargets}
              disabled={isLoading}
            >
              <RefreshCw
                className={`size-4 ${isLoading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              <span>Refresh</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => {
                setForm({ ...EMPTY_TARGET })
                setDialogOpen(true)
              }}
            >
              <Plus className="size-4" aria-hidden="true" />
              <span>New Target</span>
            </Button>
          </div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Today&apos;s Outreach</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {dailyOutreach} / {dailyGoal}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Weekly Outreach</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                {weeklyOutreach} / {weeklyGoal}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Weekly Revenue Target</CardDescription>
              <CardTitle className="text-2xl tabular-nums">
                ${(revenueTarget?.current_value ?? 0).toLocaleString()} / $
                {(revenueTarget?.target_value ?? 0).toLocaleString()}
              </CardTitle>
            </CardHeader>
          </Card>
          <Card size="sm">
            <CardHeader className="pb-1">
              <CardDescription>Active Trackers</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{targets.length}</CardTitle>
            </CardHeader>
          </Card>
        </div>

        {notice && (
          <Alert variant={notice.type} role="status" aria-live="polite">
            <AlertTitle>{notice.type === "success" ? "Updated" : "Error"}</AlertTitle>
            <AlertDescription>{notice.text}</AlertDescription>
          </Alert>
        )}

        {/* Targets Grid */}
        {errorMsg ? (
          <Alert variant="destructive">
            <AlertTitle>Failed to load targets</AlertTitle>
            <AlertDescription className="flex items-center justify-between gap-4">
              <span>{errorMsg}</span>
              <Button type="button" size="sm" variant="outline" onClick={loadTargets}>
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <CardHeader>
                  <Skeleton className="h-5 w-48" />
                  <Skeleton className="h-4 w-64" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-3 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : targets.length === 0 ? (
          <Card>
            <CardContent className="py-12 flex flex-col items-center gap-3 text-center">
              <Target className="size-8 text-muted-foreground" aria-hidden="true" />
              <div className="flex flex-col gap-0.5">
                <p className="text-sm font-medium text-foreground">No outreach targets configured</p>
                <p className="text-xs text-muted-foreground">
                  Create a daily or weekly goal to track agency calls, DMs, and onchain revenue.
                </p>
              </div>
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  setForm({ ...EMPTY_TARGET })
                  setDialogOpen(true)
                }}
              >
                Create First Target
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {targets.map((target) => {
              const pct =
                target.target_value > 0
                  ? Math.min(100, Math.round((target.current_value / target.target_value) * 100))
                  : 0
              const step = target.channel === "revenue" ? 50 : 1

              return (
                <Card key={target.id} className="flex flex-col justify-between">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Badge variant={target.period === "daily" ? "default" : "secondary"}>
                            {target.period.toUpperCase()}
                          </Badge>
                          <Badge variant="outline">{target.channel}</Badge>
                          <span className="text-xs text-muted-foreground tabular-nums">
                            {target.period_key}
                          </span>
                        </div>
                        <CardTitle>{target.title}</CardTitle>
                      </div>
                      <div className="flex items-center gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => {
                            setForm({ ...target })
                            setDialogOpen(true)
                          }}
                          title="Edit target"
                        >
                          <Pencil className="size-3.5" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-xs"
                          onClick={() => handleDeleteTarget(target.id)}
                          title="Delete target"
                        >
                          <Trash2 className="size-3.5 text-destructive" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                    {target.notes && <CardDescription>{target.notes}</CardDescription>}
                  </CardHeader>

                  <CardContent className="flex flex-col gap-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-foreground tabular-nums">
                        {target.channel === "revenue" ? "$" : ""}
                        {target.current_value.toLocaleString()} /{" "}
                        {target.channel === "revenue" ? "$" : ""}
                        {target.target_value.toLocaleString()} {target.unit}
                      </span>
                      <span className="text-muted-foreground tabular-nums">{pct}%</span>
                    </div>
                    <Progress value={pct} />
                  </CardContent>

                  <CardFooter className="flex items-center justify-between gap-2 pt-2 border-t border-border/40">
                    <span className="text-xs text-muted-foreground">Quick log</span>
                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleIncrement(target, -step)}
                      >
                        -{step}
                      </Button>
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => handleIncrement(target, step)}
                      >
                        +{step}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handleIncrement(target, step * 5)}
                      >
                        +{step * 5}
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              )
            })}
          </div>
        )}

        {/* Create / Edit Target Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>{form.id ? "Edit Target" : "New Outreach Target"}</DialogTitle>
              <DialogDescription>
                Configure a daily, weekly, or monthly agency outreach or revenue goal.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSaveTarget} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <Label>Target Title *</Label>
                <Input
                  required
                  value={form.title || ""}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Daily Agency Calls"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <Label>Period</Label>
                  <Select
                    value={form.period || "daily"}
                    onValueChange={(v) => {
                      if (v) setForm({ ...form, period: v as OutreachTarget["period"] })
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Channel</Label>
                  <Select
                    value={form.channel || "all"}
                    onValueChange={(v) => {
                      if (v) setForm({ ...form, channel: v as OutreachTarget["channel"] })
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Channels</SelectItem>
                      <SelectItem value="email">Cold Email</SelectItem>
                      <SelectItem value="x_dm">X / Twitter DM</SelectItem>
                      <SelectItem value="call">Phone Call</SelectItem>
                      <SelectItem value="whatsapp">WhatsApp</SelectItem>
                      <SelectItem value="linkedin">LinkedIn</SelectItem>
                      <SelectItem value="revenue">Revenue ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Target Goal</Label>
                  <Input
                    type="number"
                    min={1}
                    value={form.target_value ?? 20}
                    onChange={(e) =>
                      setForm({ ...form, target_value: Number(e.target.value) || 1 })
                    }
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Current Progress</Label>
                  <Input
                    type="number"
                    min={0}
                    value={form.current_value ?? 0}
                    onChange={(e) =>
                      setForm({ ...form, current_value: Number(e.target.value) || 0 })
                    }
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Unit</Label>
                  <Input
                    value={form.unit || "agencies"}
                    onChange={(e) => setForm({ ...form, unit: e.target.value })}
                    placeholder="agencies, DMs, calls, USD..."
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label>Period Key</Label>
                  <Input
                    value={form.period_key || ""}
                    onChange={(e) => setForm({ ...form, period_key: e.target.value })}
                    placeholder="2026-12-11 or 2026-W50"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <Label>Notes</Label>
                <Textarea
                  rows={2}
                  value={form.notes || ""}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Strategy or daily execution checklist..."
                />
              </div>

              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Target"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  )
}
