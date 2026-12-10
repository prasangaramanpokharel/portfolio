"use client"

import * as React from "react"
import Link from "next/link"
import { SendGlassIcon as Send } from "@thesvg/ui-react/send"
import { RssGlassIcon as Rss } from "@thesvg/ui-react/rss"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { CircleCheckGlassIcon as CheckCircle2 } from "@thesvg/ui-react/circle-check"
import { ShieldCheckGlassIcon as ShieldCheck } from "@thesvg/ui-react/shield-check"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { NewsletterSectionData, SiteSectionRecord } from "@/lib/site-content"

const topics = [
  "Go 1.24 Distributed Systems",
  "Zero-Downtime DB Migrations",
  "Autonomous AI Agents",
  "Serverless Postgres Pooling",
  "Real-Time Protocols",
]

export function NewsletterSection({ section }: { section?: SiteSectionRecord<NewsletterSectionData> }) {
  const [email, setEmail] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle")
  const badgeText = section?.badge || "Engineering Dispatch"
  const heading = section?.title || "Stay ahead of modern systems architecture"
  const digestLabel = section?.data?.digestLabel || "Weekly Architectural Digest"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) return

    setStatus("loading")
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error("Failed")
      setStatus("success")
      setEmail("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="dispatch" className="py-16 md:py-20 border-t border-border/40 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/40 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left copy */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2">
                <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
                  {badgeText}
                </Badge>
                <span className="flex items-center gap-1.5 text-[11px] text-muted-foreground font-mono">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {digestLabel}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
                {heading}
              </h2>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
                Curated technical teardowns covering distributed database scaling, autonomous LLM workflows,
                and high-concurrency Go backends. Zero spam, 100% production engineering.
              </p>

              {/* Topics Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {topics.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="text-[11px] font-normal border border-border/40 bg-muted/50"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Right form container - Flat, clean, NO shadows */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="rounded-xl border border-border/60 bg-background/60 p-5 space-y-3.5">
                <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="size-3.5 text-primary" />
                    Join 1,200+ Engineers
                  </span>
                  <Link
                    href="/sitemap.xml"
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground hover:text-primary transition-colors"
                    title="Subscribe via RSS feed"
                  >
                    <Rss className="size-3" />
                    <span>RSS Feed</span>
                  </Link>
                </div>

                {status === "success" ? (
                  <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-center space-y-1.5">
                    <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-semibold text-sm">
                      <CheckCircle2 className="size-4" />
                      <span>Subscription Confirmed</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      You are queued for the next architecture deep dive. Welcome aboard!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-2.5">
                    <div>
                      <Input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-10 px-3 bg-background text-sm text-foreground font-mono"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs tracking-tight rounded-lg cursor-pointer transition-colors"
                    >
                      {status === "loading" ? (
                        <span>Subscribing...</span>
                      ) : (
                        <span className="flex items-center justify-center gap-1.5">
                          <span>Get Architectural Insights</span>
                          <Send className="size-3.5" />
                        </span>
                      )}
                    </Button>
                  </form>
                )}

                <div className="flex items-center justify-between pt-0.5 text-[11px] text-muted-foreground/80 font-mono">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="size-3 text-emerald-500" />
                    No spam ever
                  </span>
                  <Link href="/privacy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
