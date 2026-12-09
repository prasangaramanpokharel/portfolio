"use client"

import * as React from "react"
import Link from "next/link"
import { CpuGlassIcon as Cpu } from "@thesvg/ui-react/cpu"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { LockGlassIcon as Lock } from "@thesvg/ui-react/lock"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { SaveGlassIcon as Save } from "@thesvg/ui-react/save"
import { TrashGlassIcon as Trash2 } from "@thesvg/ui-react/trash"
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
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import type { Inquiry } from "@/lib/db"
import type { OnchainPlan } from "@/lib/onchain-config"

const STATUS_OPTIONS = ["new", "contacted", "accepted", "completed", "rejected"] as const

const STATUS_BADGE_VARIANT: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
  new: "default",
  contacted: "secondary",
  accepted: "secondary",
  completed: "outline",
  rejected: "destructive",
}

export default function AdminOnchainPage() {
  const [isAuthenticated, setIsAuthenticated] = React.useState<boolean | null>(null)
  const [adminEmail, setAdminEmail] = React.useState<string>("")

  const [plans, setPlans] = React.useState<OnchainPlan[]>([])
  const [inquiries, setInquiries] = React.useState<Inquiry[]>([])
  const [showAllInquiries, setShowAllInquiries] = React.useState(false)
  const [statusFilter, setStatusFilter] = React.useState("all")

  const [isLoading, setIsLoading] = React.useState(true)
  const [isSavingPlans, setIsSavingPlans] = React.useState(false)
  const [notice, setNotice] = React.useState<{ type: "success" | "destructive"; text: string } | null>(
    null
  )

  const loadData = React.useCallback(async () => {
    setIsLoading(true)
    try {
      const [configRes, inqRes] = await Promise.all([
        fetch("/api/onchain/config"),
        fetch("/api/inquiries"),
      ])
      const configJson = await configRes.json()
      const inqJson = await inqRes.json()

      if (Array.isArray(configJson?.plans)) {
        setPlans(configJson.plans)
      }
      if (Array.isArray(inqJson?.inquiries)) {
        setInquiries(inqJson.inquiries)
      }
    } catch {
      setNotice({ type: "destructive", text: "Failed to load Mission Onchain data." })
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
          loadData()
        } else {
          setIsAuthenticated(false)
          setIsLoading(false)
        }
      })
      .catch(() => {
        setIsAuthenticated(false)
        setIsLoading(false)
      })
  }, [loadData])

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" })
    setIsAuthenticated(false)
  }

  const updatePlanField = <K extends keyof OnchainPlan>(
    index: number,
    field: K,
    value: OnchainPlan[K]
  ) => {
    setPlans((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    )
  }

  const handleSavePlans = async () => {
    setIsSavingPlans(true)
    setNotice(null)
    try {
      const res = await fetch("/api/onchain/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plans }),
      })
      const json = await res.json()
      if (!res.ok) {
        throw new Error(json?.error || "Failed to save pricing configuration.")
      }
      if (Array.isArray(json?.plans)) {
        setPlans(json.plans)
      }
      setNotice({
        type: "success",
        text: "Pricing and package configuration updated for /move-to-onchain and /platform-onchain/create.",
      })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to save pricing.",
      })
    } finally {
      setIsSavingPlans(false)
    }
  }

  const handleStatusChange = async (id: number, newStatus: string) => {
    setNotice(null)
    try {
      const res = await fetch("/api/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      })
      if (!res.ok) {
        throw new Error("Unable to update status.")
      }
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: newStatus as Inquiry["status"] }
            : item
        )
      )
      setNotice({ type: "success", text: `Request #${id} status updated to ${newStatus}.` })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to update request status.",
      })
    }
  }

  const handleDeleteInquiry = async (id: number) => {
    setNotice(null)
    try {
      const res = await fetch(`/api/inquiries?id=${id}`, { method: "DELETE" })
      if (!res.ok) {
        throw new Error("Unable to delete request.")
      }
      setInquiries((prev) => prev.filter((item) => item.id !== id))
      setNotice({ type: "success", text: `Request #${id} deleted.` })
    } catch (err) {
      setNotice({
        type: "destructive",
        text: err instanceof Error ? err.message : "Failed to delete request.",
      })
    }
  }

  const filteredInquiries = React.useMemo(() => {
    return inquiries.filter((item) => {
      const isOnchain =
        showAllInquiries ||
        item.service.toLowerCase().includes("onchain") ||
        item.timeline === "Mission Onchain"
      const matchesStatus = statusFilter === "all" || item.status === statusFilter
      return isOnchain && matchesStatus
    })
  }, [inquiries, showAllInquiries, statusFilter])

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
              Sign in through the Admin Console to manage Mission Onchain pricing and submissions.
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

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav onLogout={handleLogout} adminEmail={adminEmail} />

      <main className="flex-1 p-4 sm:p-8 max-w-6xl flex flex-col gap-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Cpu className="size-5 text-primary" aria-hidden="true" />
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                Mission Onchain Management
              </h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Control live package pricing and review submitted on-chain migration requests.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadData}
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
              render={<Link href="/platform-onchain/create" target="_blank" />}
            >
              <span>View Public Form</span>
              <ExternalLink className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>

        {notice && (
          <Alert variant={notice.type} role="status" aria-live="polite">
            <AlertTitle>{notice.type === "success" ? "Updated" : "Notice"}</AlertTitle>
            <AlertDescription>{notice.text}</AlertDescription>
          </Alert>
        )}

        {/* Pricing Control Panel */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <CardTitle>Package Pricing &amp; Visibility</CardTitle>
              <CardDescription>
                Changes apply immediately to /move-to-onchain and /platform-onchain/create.
              </CardDescription>
            </div>
            <Button
              type="button"
              size="sm"
              onClick={handleSavePlans}
              disabled={isSavingPlans || plans.length === 0}
            >
              <Save className="size-4" aria-hidden="true" />
              <span>{isSavingPlans ? "Saving..." : "Save Pricing"}</span>
            </Button>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {plans.map((plan, index) => (
              <div
                key={plan.id}
                className="rounded-xl border border-border p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline">{plan.id}</Badge>
                  <div className="flex items-center gap-2">
                    <Label htmlFor={`enabled-${plan.id}`} className="text-xs">
                      Active
                    </Label>
                    <Switch
                      id={`enabled-${plan.id}`}
                      checked={plan.enabled}
                      onCheckedChange={(checked) => updatePlanField(index, "enabled", checked)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 flex flex-col gap-1.5">
                    <Label htmlFor={`title-${plan.id}`} className="text-xs">
                      Package Title
                    </Label>
                    <Input
                      id={`title-${plan.id}`}
                      value={plan.title}
                      onChange={(e) => updatePlanField(index, "title", e.target.value)}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <Label htmlFor={`price-${plan.id}`} className="text-xs">
                      Price (USD)
                    </Label>
                    <Input
                      id={`price-${plan.id}`}
                      type="number"
                      min={0}
                      value={plan.price}
                      onChange={(e) =>
                        updatePlanField(index, "price", Number(e.target.value) || 0)
                      }
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor={`subtitle-${plan.id}`} className="text-xs">
                    Description
                  </Label>
                  <Textarea
                    id={`subtitle-${plan.id}`}
                    rows={2}
                    value={plan.subtitle}
                    onChange={(e) => updatePlanField(index, "subtitle", e.target.value)}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Submitted Requests List */}
        <Card>
          <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <CardTitle>Submitted Requests ({filteredInquiries.length})</CardTitle>
              <CardDescription>
                Review incoming client submissions and update their workflow status.
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Switch
                  id="show-all-inquiries"
                  checked={showAllInquiries}
                  onCheckedChange={setShowAllInquiries}
                />
                <Label htmlFor="show-all-inquiries" className="text-xs">
                  Include General Inquiries
                </Label>
              </div>

              <Select
                value={statusFilter}
                onValueChange={(val) => {
                  if (val) setStatusFilter(val)
                }}
              >
                <SelectTrigger className="w-36">
                  <SelectValue placeholder="Filter status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  {STATUS_OPTIONS.map((st) => (
                    <SelectItem key={st} value={st}>
                      {st}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="flex flex-col gap-3">
            {filteredInquiries.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-8 text-center flex flex-col items-center gap-2">
                <p className="text-sm font-medium text-foreground">
                  No submissions found
                </p>
                <p className="text-xs text-muted-foreground">
                  Requests submitted via /move-to-onchain or /platform-onchain/create will appear here.
                </p>
              </div>
            ) : (
              filteredInquiries.map((inq) => (
                <div
                  key={inq.id}
                  className="rounded-xl border border-border p-4 flex flex-col gap-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {inq.name}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        ({inq.email})
                      </span>
                      {inq.budget && (
                        <Badge variant="secondary" className="tabular-nums">
                          {inq.budget}
                        </Badge>
                      )}
                      <Badge variant={STATUS_BADGE_VARIANT[inq.status] ?? "outline"}>
                        {inq.status}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      <Select
                        value={inq.status}
                        onValueChange={(val) => {
                          if (val) handleStatusChange(inq.id, val)
                        }}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((st) => (
                            <SelectItem key={st} value={st}>
                              {st}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete inquiry ${inq.id}`}
                        onClick={() => handleDeleteInquiry(inq.id)}
                      >
                        <Trash2 className="size-4 text-destructive" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    Service: <span className="text-foreground font-medium">{inq.service}</span>
                  </div>

                  <pre className="whitespace-pre-wrap font-sans text-xs text-muted-foreground bg-muted/40 rounded-lg p-3">
                    {inq.details}
                  </pre>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
