"use client"

import * as React from "react"
import Link from "next/link"
import { ChartColumnGlassIcon as BarChart3 } from "@thesvg/ui-react/chart-column"
import { UsersGlassIcon as Users } from "@thesvg/ui-react/users"
import { EyeGlassIcon as Eye } from "@thesvg/ui-react/eye"
import { GlobeGlassIcon as Globe2 } from "@thesvg/ui-react/globe"
import { SmartphoneGlassIcon as Smartphone } from "@thesvg/ui-react/smartphone"
import { MonitorGlassIcon as Monitor } from "@thesvg/ui-react/monitor"
import { ShieldAlertGlassIcon as ShieldAlert } from "@thesvg/ui-react/shield-alert"
import { ShieldCheckGlassIcon as ShieldCheck } from "@thesvg/ui-react/shield-check"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { RefreshCwGlassIcon as RefreshCw } from "@thesvg/ui-react/refresh-cw"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import useSWR from "swr"
import { AdminNav } from "@/components/admin/admin-nav"
import { AutoPilotHeaderControl } from "@/components/admin/auto-pilot-header-control"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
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
import type { AnalyticsSummary } from "@/lib/blog-db"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

// Helper to convert 2-letter ISO country code into Flag Emoji
function getFlagEmoji(countryCode: string | null): string {
  if (!countryCode || countryCode.length !== 2) return "🌐"
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0))
  return String.fromCodePoint(...codePoints)
}

function formatDate(dateString: string): string {
  try {
    const d = new Date(dateString)
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  } catch {
    return dateString
  }
}

function maskIp(ip: string): string {
  if (ip.includes(":")) {
    // IPv6
    const parts = ip.split(":")
    return `${parts.slice(0, 2).join(":")}:****:****`
  }
  // IPv4
  const parts = ip.split(".")
  if (parts.length === 4) {
    return `${parts[0]}.${parts[1]}.***.***`
  }
  return ip
}

export default function AdminBlogAnalyticsPage() {
  const [days, setDays] = React.useState<number>(30)
  const [search, setSearch] = React.useState<string>("")
  const [countryFilter, setCountryFilter] = React.useState<string>("all")
  const [showFullIps, setShowFullIps] = React.useState<boolean>(false)
  const [copiedIp, setCopiedIp] = React.useState<string | null>(null)

  const { data, isLoading, mutate } = useSWR<{ analytics: AnalyticsSummary }>(
    `/api/blog/analytics?days=${days}&limit=100`,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 10000 }
  )

  const analytics = data?.analytics

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedIp(text)
    setTimeout(() => setCopiedIp(null), 2000)
  }

  // Filter logs
  const recentViews = analytics?.recentViews
  const filteredLogs = React.useMemo(() => {
    if (!recentViews) return []
    return recentViews.filter((view) => {
      const q = search.toLowerCase().trim()
      const matchesCountry =
        countryFilter === "all" || view.country_code === countryFilter

      const matchesSearch =
        q === "" ||
        view.ip_address.toLowerCase().includes(q) ||
        (view.country && view.country.toLowerCase().includes(q)) ||
        (view.city && view.city.toLowerCase().includes(q)) ||
        (view.isp_org && view.isp_org.toLowerCase().includes(q)) ||
        (view.post_title && view.post_title.toLowerCase().includes(q))

      return matchesCountry && matchesSearch
    })
  }, [recentViews, search, countryFilter])

  const topCountry = analytics?.topCountries?.[0]

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      <AdminNav />

      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-7xl">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/50">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                Reader Geolocation & Analytics
              </h1>
              <Badge variant="outline" className="font-mono text-[10px] text-emerald-500 border-emerald-500/30">
                24h IP Deduplication Active
              </Badge>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              Live telemetry powered by <code>api.ipquery.io</code> and 3NF <code>post_views</code> schema on Neon Postgres.
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* Days Filter */}
            <div className="flex items-center rounded-lg border border-border/60 p-0.5 bg-muted/40 text-xs gap-1">
              {[7, 30, 90].map((d) => (
                <Button
                  key={d}
                  variant={days === d ? "default" : "ghost"}
                  size="xs"
                  onClick={() => setDays(d)}
                  className="h-6 px-2.5 text-xs font-medium"
                >
                  {d}d
                </Button>
              ))}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => mutate()}
              disabled={isLoading}
              className="border-border/60 text-xs"
            >
              <RefreshCw className={`size-3.5 mr-1.5 ${isLoading ? "animate-spin" : ""}`} />
              <span>Refresh</span>
            </Button>
          </div>
        </div>

        {/* Auto-Pilot 24h AI Engine Control */}
        <AutoPilotHeaderControl />

        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          <Card className="p-4 border-border/60 bg-card/70 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
              <span>Total Views ({days}d)</span>
              <Eye className="size-4 text-primary" />
            </div>
            <div className="text-2xl font-extrabold text-foreground">
              {analytics?.totalViews ?? 0}
            </div>
            <p className="text-[11px] text-muted-foreground">Recorded read events</p>
          </Card>

          <Card className="p-4 border-border/60 bg-card/70 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
              <span>Unique Visitors</span>
              <Users className="size-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-extrabold text-emerald-500">
              {analytics?.uniqueVisitors ?? 0}
            </div>
            <p className="text-[11px] text-muted-foreground">Distinct IP addresses</p>
          </Card>

          <Card className="p-4 border-border/60 bg-card/70 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
              <span>Top Country</span>
              <Globe2 className="size-4 text-blue-500" />
            </div>
            <div className="text-xl font-extrabold text-foreground flex items-center gap-2 truncate">
              <span>{getFlagEmoji(topCountry?.country_code || null)}</span>
              <span className="truncate">{topCountry?.country || "None yet"}</span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              {topCountry ? `${topCountry.views} views (${topCountry.percentage}%)` : "No visits in window"}
            </p>
          </Card>

          <Card className="p-4 border-border/60 bg-card/70 space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground font-medium">
              <span>Devices & Risk</span>
              <Smartphone className="size-4 text-purple-500" />
            </div>
            <div className="text-sm font-bold text-foreground space-y-0.5 pt-1">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Mobile:</span>
                <span>{analytics?.mobileViews ?? 0}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">VPN / Proxy:</span>
                <span className={analytics?.vpnViews ? "text-amber-500 font-bold" : ""}>
                  {analytics?.vpnViews ?? 0}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* 2-Column Section: Top Countries & Top Articles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Countries Breakdown */}
          <Card className="lg:col-span-7 p-5 border-border/60 bg-card/80 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                <Globe2 className="size-4 text-primary" />
                <span>Geographic Reader Distribution</span>
              </div>
              <span className="text-xs text-muted-foreground font-mono">
                {analytics?.topCountries?.length || 0} Countries
              </span>
            </div>

            {analytics?.topCountries && analytics.topCountries.length > 0 ? (
              <div className="space-y-3">
                {analytics.topCountries.map((c) => (
                  <div key={c.country_code} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-medium">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{getFlagEmoji(c.country_code)}</span>
                        <span className="text-foreground font-semibold">{c.country}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">({c.country_code})</span>
                      </div>
                      <div className="flex items-center gap-3 text-muted-foreground">
                        <span>{c.unique_visitors} unique</span>
                        <span className="font-bold text-foreground">{c.views} views</span>
                        <span className="font-mono text-[11px] w-9 text-right text-primary font-semibold">
                          {c.percentage}%
                        </span>
                      </div>
                    </div>
                    {/* Visual Progress Bar */}
                    <div className="h-1.5 w-full bg-muted/60 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-[width] duration-500"
                        style={{ width: `${Math.max(c.percentage, 4)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No visitor location logs recorded yet. Visit an article to generate telemetry!
              </div>
            )}
          </Card>

          {/* Top Posts in Window */}
          <Card className="lg:col-span-5 p-5 border-border/60 bg-card/80 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm text-foreground">
                <BarChart3 className="size-4 text-primary" />
                <span>Top Articles ({days}d)</span>
              </div>
            </div>

            {analytics?.topPosts && analytics.topPosts.length > 0 ? (
              <div className="space-y-2.5">
                {analytics.topPosts.map((post, idx) => (
                  <div
                    key={post.id}
                    className="p-2.5 rounded-xl border border-border/50 bg-muted/20 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="size-5 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-[11px] shrink-0">
                        {idx + 1}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        target="_blank"
                        className="font-semibold text-foreground hover:text-primary transition-colors truncate"
                      >
                        {post.title}
                      </Link>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge variant="outline" className="text-[11px] font-mono">
                        {post.views} views
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No article logs recorded in this timeframe.
              </div>
            )}
          </Card>
        </div>

        {/* Live Visitor Logs Data Table */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-foreground">Visitor Telemetry Stream</h2>
              <p className="text-xs text-muted-foreground">
                Individual reader session records with IP deduplication and ISP metadata.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search IP, city, or article..."
                  className="pl-8 h-8 text-xs bg-card"
                />
              </div>

              <Select
                value={countryFilter}
                onValueChange={(val) => setCountryFilter(val || "all")}
              >
                <SelectTrigger className="h-8 text-xs bg-card">
                  <SelectValue placeholder="All Countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {analytics?.topCountries?.map((c) => (
                    <SelectItem key={c.country_code} value={c.country_code}>
                      {c.country} ({c.views})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFullIps(!showFullIps)}
                className="h-8 text-xs"
              >
                {showFullIps ? "Mask IPs" : "Show Full IPs"}
              </Button>
            </div>
          </div>

          <Card className="border-border/60 overflow-hidden shadow-xs">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow>
                  <TableHead className="w-1/4">Article</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>IP & Network</TableHead>
                  <TableHead className="text-center">Device / Risk</TableHead>
                  <TableHead className="text-right">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12 text-xs text-muted-foreground">
                      <RefreshCw className="size-4 animate-spin inline-block mr-2" />
                      Loading telemetry from Neon Postgres...
                    </TableCell>
                  </TableRow>
                ) : filteredLogs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-12 text-sm text-muted-foreground">
                      No visitor records found. Visit an article at <code>/blog/[slug]</code> to generate telemetry!
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredLogs.map((log) => {
                    const displayIp = showFullIps ? log.ip_address : maskIp(log.ip_address)
                    return (
                      <TableRow key={log.id} className="hover:bg-muted/30">
                        {/* Article */}
                        <TableCell>
                          <div className="font-semibold text-foreground text-xs line-clamp-1">
                            {log.post_title || `Post #${log.post_id}`}
                          </div>
                          {log.post_slug && (
                            <Link
                              href={`/blog/${log.post_slug}`}
                              target="_blank"
                              className="text-[11px] text-primary hover:underline inline-flex items-center gap-1 font-mono"
                            >
                              <span>/blog/{log.post_slug}</span>
                              <ExternalLink className="size-2.5" />
                            </Link>
                          )}
                        </TableCell>

                        {/* Location */}
                        <TableCell>
                          <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                            <span>{getFlagEmoji(log.country_code)}</span>
                            <span>{log.country || "Unknown"}</span>
                          </div>
                          <div className="text-[11px] text-muted-foreground">
                            {log.city || "Unknown City"}
                            {log.region ? `, ${log.region}` : ""}
                          </div>
                        </TableCell>

                        {/* IP & ISP */}
                        <TableCell>
                          <div className="flex items-center gap-1 font-mono text-xs text-foreground">
                            <span>{displayIp}</span>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={() => handleCopy(log.ip_address)}
                              className="size-5 text-muted-foreground hover:text-foreground"
                              title="Copy IP"
                            >
                              {copiedIp === log.ip_address ? (
                                <Check className="size-3 text-emerald-500" />
                              ) : (
                                <Copy className="size-3" />
                              )}
                            </Button>
                          </div>
                          <div className="text-[11px] text-muted-foreground truncate max-w-xs">
                            {log.isp_org || "Unknown ISP"}
                          </div>
                        </TableCell>

                        {/* Device & Risk */}
                        <TableCell className="text-center">
                          <div className="flex items-center justify-center gap-1.5 flex-wrap">
                            {log.is_mobile ? (
                              <Badge variant="outline" className="text-[10px] gap-1 border-purple-500/30 text-purple-400">
                                <Smartphone className="size-2.5" />
                                <span>Mobile</span>
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-[10px] gap-1">
                                <Monitor className="size-2.5" />
                                <span>Desktop</span>
                              </Badge>
                            )}

                            {log.is_vpn ? (
                              <Badge variant="outline" className="text-[10px] gap-1 border-amber-500/40 text-amber-500">
                                <ShieldAlert className="size-2.5" />
                                <span>VPN</span>
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-[10px] gap-1 border-emerald-500/30 text-emerald-500">
                                <ShieldCheck className="size-2.5" />
                                <span>Direct</span>
                              </Badge>
                            )}
                          </div>
                        </TableCell>

                        {/* Timestamp */}
                        <TableCell className="text-right">
                          <time className="text-xs font-mono text-muted-foreground">
                            {formatDate(log.viewed_at)}
                          </time>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </Card>
        </div>
      </main>
    </div>
  )
}
