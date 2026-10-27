"use client"

import * as React from "react"
import Link from "next/link"
import {
  Sparkles,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Play,
  RotateCw,
  ExternalLink,
  ChevronDown,
} from "lucide-react"
import useSWR from "swr"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { BlogSettings } from "@/lib/blog-db"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

const INTERVAL_OPTIONS = [
  { value: "3h", label: "Every 3 Hours (Fast Growth)" },
  { value: "6h", label: "Every 6 Hours" },
  { value: "12h", label: "Every 12 Hours" },
  { value: "24h", label: "Every 24 Hours (Default)" },
  { value: "48h", label: "Every 48 Hours" },
  { value: "7d", label: "Every 7 Days" },
]

export function AutoPilotHeaderControl() {
  const { data, mutate, isLoading } = useSWR<{
    settings: BlogSettings
    qstashStatus?: { active: boolean; cron?: string; scheduleId?: string }
  }>(
    "/api/blog/auto-pilot",
    fetcher,
    { refreshInterval: 15000, dedupingInterval: 5000 }
  )

  const settings = data?.settings
  const [isToggling, setIsToggling] = React.useState(false)
  const [isTriggering, setIsTriggering] = React.useState(false)
  const [countdown, setCountdown] = React.useState<string>("Calculating...")
  const [showIntervalMenu, setShowIntervalMenu] = React.useState(false)
  const [feedbackMsg, setFeedbackMsg] = React.useState<{ text: string; type: "success" | "error" } | null>(null)

  const intervalMenuRef = React.useRef<HTMLDivElement>(null)

  // Close interval menu when clicking outside
  React.useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (intervalMenuRef.current && !intervalMenuRef.current.contains(event.target as Node)) {
        setShowIntervalMenu(false)
      }
    }
    if (showIntervalMenu) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showIntervalMenu])

  // Live countdown timer ticking every second
  React.useEffect(() => {
    const updateCountdown = () => {
      if (!settings?.auto_mode) {
        setCountdown("Paused")
        return
      }

      if (!settings.next_run_at) {
        setCountdown("Ready to publish")
        return
      }

      const target = new Date(settings.next_run_at).getTime()
      const now = Date.now()
      const diff = target - now

      if (diff <= 0) {
        setCountdown("Ready to publish")
        return
      }

      const hours = Math.floor(diff / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setCountdown(
        `${hours > 0 ? `${hours}h ` : ""}${minutes.toString().padStart(2, "0")}m ${seconds
          .toString()
          .padStart(2, "0")}s`
      )
    }

    updateCountdown()
    const timer = setInterval(updateCountdown, 1000)
    return () => clearInterval(timer)
  }, [settings?.auto_mode, settings?.next_run_at])

  // Handle Toggle Switch
  const handleToggle = async () => {
    if (!settings || isToggling) return
    setIsToggling(true)
    const newAutoMode = !settings.auto_mode
    try {
      const res = await fetch("/api/blog/auto-pilot", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ auto_mode: newAutoMode }),
      })
      const result = await res.json()
      if (result.success) {
        mutate({ settings: result.settings }, false)
        setFeedbackMsg({
          text: newAutoMode ? "Auto-Pilot enabled (24h publishing active)" : "Auto-Pilot paused",
          type: "success",
        })
      } else {
        setFeedbackMsg({ text: result.error || "Failed to update", type: "error" })
      }
    } catch (err: any) {
      setFeedbackMsg({ text: err.message, type: "error" })
    } finally {
      setIsToggling(false)
      setTimeout(() => setFeedbackMsg(null), 4000)
    }
  }

  // Handle Interval Change
  const handleIntervalChange = async (interval: string) => {
    setShowIntervalMenu(false)
    if (!settings) return
    try {
      const res = await fetch("/api/blog/auto-pilot", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cron_interval: interval }),
      })
      const result = await res.json()
      if (result.success) {
        mutate({ settings: result.settings }, false)
        setFeedbackMsg({ text: `Interval updated to ${interval}`, type: "success" })
      }
    } catch (err: any) {
      setFeedbackMsg({ text: err.message, type: "error" })
    } finally {
      setTimeout(() => setFeedbackMsg(null), 3000)
    }
  }

  // Handle Manual "Run Now" (forces immediate publish)
  const handleRunNow = async () => {
    if (isTriggering) return
    setIsTriggering(true)
    setFeedbackMsg({ text: "AI is researching, writing, and selecting Pexels image...", type: "success" })
    try {
      const res = await fetch("/api/blog/auto-pilot", {
        method: "POST",
      })
      const result = await res.json()
      if (result.success) {
        mutate()
        setFeedbackMsg({
          text: `✓ Published: "${result.post?.title?.slice(0, 40)}..."`,
          type: "success",
        })
      } else {
        setFeedbackMsg({ text: result.error || "Failed to run", type: "error" })
      }
    } catch (err: any) {
      setFeedbackMsg({ text: err.message, type: "error" })
    } finally {
      setIsTriggering(false)
      setTimeout(() => setFeedbackMsg(null), 6000)
    }
  }

  const isAutoModeOn = settings?.auto_mode ?? false

  return (
    <div className="relative rounded-2xl border border-primary/20 bg-gradient-to-r from-card/90 via-card/60 to-primary/5 p-4 shadow-sm backdrop-blur-md z-20">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Brand + Toggle Switch */}
        <div className="flex items-center gap-3.5">
          <div className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 border border-primary/20 text-primary">
            <Sparkles className="size-5" />
            {isAutoModeOn && (
              <span className="absolute -top-1 -right-1 flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-3 rounded-full bg-emerald-500" />
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-foreground">AI Auto-Pilot Engine</span>
              <Badge
                variant={isAutoModeOn ? "default" : "outline"}
                className={`text-[10px] px-1.5 py-0 h-4.5 font-medium transition-colors ${
                  isAutoModeOn
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                    : "text-muted-foreground border-border/60"
                }`}
              >
                {isAutoModeOn ? "Active" : "Disabled"}
              </Badge>
              {data?.qstashStatus?.active && (
                <Badge
                  variant="outline"
                  className="text-[9px] px-1.5 py-0 h-4 font-mono border-sky-500/30 bg-sky-500/10 text-sky-400"
                  title={`Upstash QStash schedule armed: ${data.qstashStatus.cron}`}
                >
                  QStash Cron
                </Badge>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Autonomous AI research, Pexels photography, and cited technical publishing
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="ml-auto sm:ml-4 flex items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={isAutoModeOn}
              disabled={isToggling || isLoading}
              onClick={handleToggle}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                isAutoModeOn ? "bg-emerald-500" : "bg-muted-foreground/30"
              } ${isToggling ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              <span
                className={`pointer-events-none inline-block size-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                  isAutoModeOn ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
            <span className="text-xs font-semibold text-foreground/80 hidden sm:inline">
              {isAutoModeOn ? "ON" : "OFF"}
            </span>
          </div>
        </div>

        {/* Right: Interval dropdown, Countdown timer, and Run Now button */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* Interval Selector */}
          <div className="relative" ref={intervalMenuRef}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowIntervalMenu(!showIntervalMenu)}
              className="h-8.5 text-xs gap-1.5 bg-background/50 border-border/60 font-medium cursor-pointer"
            >
              <Clock className="size-3.5 text-muted-foreground" />
              <span>Interval: {settings?.cron_interval || "24h"}</span>
              <ChevronDown className="size-3 text-muted-foreground opacity-60" />
            </Button>

            {showIntervalMenu && (
              <div className="absolute right-0 top-full mt-2 z-50 w-52 rounded-xl border border-border/80 bg-popover/95 p-1.5 shadow-xl backdrop-blur-md">
                {INTERVAL_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleIntervalChange(opt.value)}
                    className={`flex w-full items-center justify-between px-3 py-1.5 text-xs rounded-lg transition-colors text-left cursor-pointer ${
                      (settings?.cron_interval || "24h") === opt.value
                        ? "bg-primary text-primary-foreground font-semibold"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {(settings?.cron_interval || "24h") === opt.value && (
                      <CheckCircle2 className="size-3.5" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Live Countdown Display */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background/60 border border-border/50 text-xs shadow-2xs">
            <span className="text-muted-foreground font-medium">Next Post:</span>
            <span
              className={`font-mono font-bold tracking-tight ${
                isAutoModeOn
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {countdown}
            </span>
          </div>

          {/* "Run Now" Manual Trigger Button */}
          <Button
            size="sm"
            onClick={handleRunNow}
            disabled={isTriggering || isLoading}
            className="h-8.5 gap-1.5 font-semibold text-xs bg-primary hover:bg-primary/90 text-primary-foreground shadow-xs cursor-pointer"
          >
            {isTriggering ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                <span>Writing Post...</span>
              </>
            ) : (
              <>
                <Play className="size-3.5 fill-current" />
                <span>Run Now</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Bottom Sub-Bar: Last published post link and feedback message */}
      {(feedbackMsg || settings?.last_post_title || settings?.last_error_message) && (
        <div className="mt-3 pt-2.5 border-t border-border/40 flex flex-wrap items-center justify-between gap-2 text-xs">
          {feedbackMsg ? (
            <div
              className={`flex items-center gap-1.5 font-medium transition-all ${
                feedbackMsg.type === "success" ? "text-emerald-500" : "text-destructive"
              }`}
            >
              {feedbackMsg.type === "success" ? (
                <CheckCircle2 className="size-3.5" />
              ) : (
                <AlertCircle className="size-3.5" />
              )}
              <span>{feedbackMsg.text}</span>
            </div>
          ) : settings?.last_error_message ? (
            <div className="flex items-center gap-1.5 text-destructive font-medium">
              <AlertCircle className="size-3.5" />
              <span>Last Error: {settings.last_error_message}</span>
            </div>
          ) : settings?.last_post_title ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>Last Published:</span>
              <Link
                href={`/blog/${settings.last_post_slug}`}
                target="_blank"
                className="font-medium text-foreground hover:text-primary transition-colors flex items-center gap-1 underline underline-offset-2"
              >
                <span>{settings.last_post_title}</span>
                <ExternalLink className="size-3" />
              </Link>
            </div>
          ) : null}

          <div className="text-[11px] text-muted-foreground ml-auto">
            Total Auto-Published:{" "}
            <span className="font-semibold text-foreground">
              {settings?.total_auto_published || 0}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
