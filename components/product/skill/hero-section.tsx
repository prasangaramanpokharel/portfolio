"use client"

import * as React from "react"
import { Copy, Check, Sparkles, ArrowUpRight, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShineBorder } from "@/components/ui/shine-border"

// Agent Platform Icons (Clean SVG representations matching skills.sh style)
const AGENT_PLATFORMS = [
  {
    name: "Claude Code",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm4 0h-2v-4h2v4zm-2-8c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
      </svg>
    ),
  },
  {
    name: "Cursor IDE",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13H5.5L12 6.5z" />
      </svg>
    ),
  },
  {
    name: "Google Antigravity",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M12 2L4 7v10l8 5 8-5V7l-8-5zm0 2.8l5.5 3.4v6.8L12 18.4 6.5 15V8.2L12 4.8z" />
      </svg>
    ),
  },
  {
    name: "OpenCode",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
      </svg>
    ),
  },
  {
    name: "Windsurf",
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M4 18l8-14 8 14H4zm8-10.8L7.3 16h9.4L12 7.2z" />
      </svg>
    ),
  },
  {
    name: "GitHub Copilot",
    icon: (
      <i className="devicon-github-original text-xl leading-none" />
    ),
  },
]

export function SkillHeroSection() {
  const [copied, setCopied] = React.useState(false)
  const defaultCommand = "npx skillfullstack init"

  const handleCopy = () => {
    navigator.clipboard.writeText(defaultCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-border/40 bg-background overflow-hidden">
      {/* Subtle background tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-12">
        {/* Top Badges & Live Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-medium">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>npm: skillfullstack@1.0.4</span>
            <span className="text-muted-foreground">•</span>
            <span>25 Verified Skills</span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://www.npmjs.com/package/skillfullstack"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border/60 bg-muted/40 hover:bg-muted font-mono text-xs transition-colors"
            >
              <i className="devicon-npm-original-wordmark colored text-lg leading-none" />
              <span>v1.0.4</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>

            <a
              href="https://github.com/prasangaramanpokharel/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-border/60 bg-muted/40 hover:bg-muted font-mono text-xs transition-colors"
            >
              <i className="devicon-github-original text-sm leading-none" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>
          </div>
        </div>

        {/* Main Hero Row directly echoing skills.sh aesthetic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Blocky Banner */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1 font-mono">
              <div className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tighter text-foreground uppercase select-none leading-none">
                SKILLS
              </div>
              <div className="text-xs sm:text-sm font-semibold tracking-widest text-primary uppercase">
                THE OPEN AGENT SKILLS ECOSYSTEM
              </div>
            </div>

            <p className="text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed">
              Supercharge your AI coding agents with zero-hallucination engineering skills. 
              Eliminate outdated training cutoffs, deprecated API arguments, and broken code generation with 25+ verified skills, 400+ bundled vendor docs, and native slash commands.
            </p>
          </div>

          {/* Right Editorial Block directly from skills.sh */}
          <div className="lg:col-span-5 border-l-2 border-border/60 pl-6 space-y-3">
            <p className="text-base sm:text-lg font-medium text-foreground/90 leading-snug">
              &quot;Skills are reusable capabilities for AI agents. Install them with a single command to enhance your agents with access to procedural knowledge.&quot;
            </p>
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
              <span>Conforms to Open Agent Skills Standard (<code className="text-foreground">SKILL.md</code>)</span>
            </div>
          </div>
        </div>

        {/* TRY IT NOW & AVAILABLE AGENTS Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          {/* Try It Now Box with ShineBorder */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              TRY IT NOW
            </span>

            <div className="relative rounded-xl border border-border/80 bg-card overflow-hidden shadow-lg">
              <ShineBorder
                borderWidth={1.5}
                duration={10}
                shineColor={["#A07CFE", "#6366F1", "#38BDF8"]}
              />
              <div className="p-3.5 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm bg-muted/30">
                <div className="flex items-center gap-2.5 overflow-x-auto">
                  <span className="text-muted-foreground select-none">$</span>
                  <span className="text-foreground font-semibold">npx skillfullstack init</span>
                </div>

                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleCopy}
                  className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground shrink-0"
                >
                  {copied ? (
                    <span className="inline-flex items-center gap-1 text-emerald-500 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </span>
                  )}
                </Button>
              </div>
            </div>
          </div>

          {/* Available for These Agents */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              AVAILABLE FOR THESE AGENTS
            </span>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6 py-2.5 px-4 rounded-xl border border-border/40 bg-card/60">
              {AGENT_PLATFORMS.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors group cursor-default"
                  title={agent.name}
                >
                  <div className="p-1 rounded group-hover:scale-110 transition-transform">
                    {agent.icon}
                  </div>
                  <span className="text-xs font-mono hidden sm:inline">{agent.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
