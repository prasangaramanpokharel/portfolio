"use client"

import * as React from "react"
import Link from "next/link"
import { Send, Rss, Sparkles, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const topics = [
  "Go 1.24 Distributed Systems",
  "Zero-Downtime DB Migrations",
  "Autonomous AI Agents",
  "Serverless Postgres Pooling",
  "Real-Time Protocols",
]

export function NewsletterSection() {
  const [email, setEmail] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "loading" | "success" | "error">("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !email.includes("@")) return

    setStatus("loading")
    try {
      // Simulate/persist subscription
      await new Promise((resolve) => setTimeout(resolve, 800))
      setStatus("success")
      setEmail("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section id="dispatch" className="py-16 md:py-24 border-t border-border/40 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border/70 bg-card/60 backdrop-blur-xl p-8 sm:p-12 md:p-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left copy */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2">
                <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
                  Engineering Dispatch
                </Badge>
                <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-mono">
                  <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Weekly Architectural Digest
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground leading-[1.2]">
                Stay ahead of modern systems architecture
              </h2>

              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed max-w-xl">
                Curated technical teardowns covering distributed database scaling, autonomous LLM workflows,
                and high-concurrency Go backends. Zero spam, 100% production engineering.
              </p>

              {/* Topics Pills */}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {topics.map((t) => (
                  <Badge
                    key={t}
                    variant="secondary"
                    className="text-[11px] font-normal border border-border/40 bg-muted/60"
                  >
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Right form container */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="rounded-2xl border border-border/60 bg-background/70 backdrop-blur-md p-6 space-y-4 shadow-lg">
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
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-center space-y-2">
                    <div className="flex items-center justify-center gap-1.5 text-emerald-400 font-semibold text-sm">
                      <CheckCircle2 className="size-4" />
                      <span>Subscription Confirmed</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      You are queued for the next architecture deep dive. Welcome aboard!
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full h-11 px-3.5 rounded-xl border border-border/80 bg-background/80 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-mono"
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs tracking-tight shadow-md cursor-pointer"
                    >
                      {status === "loading" ? (
                        <span>Subscribing...</span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <span>Get Architectural Insights</span>
                          <Send className="size-3.5" />
                        </span>
                      )}
                    </Button>
                  </form>
                )}

                <div className="flex items-center justify-between pt-1 text-[11px] text-muted-foreground/80 font-mono">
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
