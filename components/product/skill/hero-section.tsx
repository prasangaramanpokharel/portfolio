"use client"

import * as React from "react"
import { Copy, Check, Sparkles, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ShineBorder } from "@/components/ui/shine-border"

// Official Vector Brand Icons for Supported AI Coding Agents
const AGENT_PLATFORMS = [
  {
    name: "Claude Code",
    icon: (
      // Official Anthropic Vector Glyph
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M17.304 3.541h-3.672l6.696 16.918H24Zm-10.608 0L0 20.459h3.744l1.37-3.553h7.005l1.369 3.553h3.744L10.536 3.541Zm-.371 10.223L8.616 7.82l2.291 5.945Z" />
      </svg>
    ),
  },
  {
    name: "Cursor IDE",
    icon: (
      // Official Cursor Isometric Box Vector
      <svg className="w-5 h-5 fill-current" viewBox="0 0 466.73 532.09">
        <path d="M457.43 125.94 244.42 2.96a22.13 22.13 0 0 0-22.12 0L9.3 125.94C3.55 129.26 0 135.4 0 142.05v247.99c0 6.65 3.55 12.79 9.3 16.11l213.01 122.98a22.13 22.13 0 0 0 22.12 0l213.01-122.98c5.75-3.32 9.3-9.46 9.3-16.11V142.05c0-6.65-3.55-12.79-9.3-16.11zm-13.38 26.05L238.42 508.15c-1.39 2.4-5.06 1.42-5.06-1.36V273.58c0-4.66-2.49-8.97-6.53-11.31L24.87 145.67c-2.4-1.39-1.42-5.06 1.36-5.06h411.26c5.84 0 9.49 6.33 6.57 11.39h-.01Z" />
      </svg>
    ),
  },
  {
    name: "Google Antigravity",
    icon: (
      // Official Google Gemini / Antigravity Sparkle
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M11.04 19.32Q12 21.51 12 24q0-2.49.93-4.68.96-2.19 2.58-3.81t3.81-2.55Q21.51 12 24 12q-2.49 0-4.68-.93a12.3 12.3 0 0 1-3.81-2.58 12.3 12.3 0 0 1-2.58-3.81Q12 2.49 12 0q0 2.49-.96 4.68-.93 2.19-2.55 3.81a12.3 12.3 0 0 1-3.81 2.58Q2.49 12 0 12q2.49 0 4.68.96 2.19.93 3.81 2.55t2.55 3.81" />
      </svg>
    ),
  },
  {
    name: "OpenCode",
    icon: (
      // OpenCode / Terminal Code Braces
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d="M8.7 16.6 3.4 12l5.3-4.6L7.3 6 0 12l7.3 6 1.4-1.4zm6.6 0 5.3-4.6-5.3-4.6L16.7 6 24 12l-7.3 6-1.4-1.4z" />
      </svg>
    ),
  },
  {
    name: "Windsurf",
    icon: (
      // Official Windsurf IDE Vector Logo
      <svg className="w-5 h-5 fill-current" viewBox="0 0 1024 1024">
        <path d="M897.246 286.869H889.819C850.735 286.808 819.017 318.46 819.017 357.539V515.589C819.017 547.15 792.93 572.716 761.882 572.716C743.436 572.716 725.02 563.433 714.093 547.85L552.673 317.304C539.28 298.16 517.486 286.747 493.895 286.747C457.094 286.747 423.976 318.034 423.976 356.657V515.619C423.976 547.181 398.103 572.746 366.842 572.746C348.335 572.746 329.949 563.463 319.021 547.881L138.395 289.882C134.316 284.038 125.154 286.93 125.154 294.052V431.892C125.154 438.862 127.285 445.619 131.272 451.34L309.037 705.2C319.539 720.204 335.033 731.344 352.9 735.392C397.616 745.557 438.77 711.135 438.77 667.278V508.406C438.77 476.845 464.339 451.279 495.904 451.279H495.995C515.02 451.279 532.857 460.562 543.785 476.145L705.235 706.661C718.659 725.835 739.327 737.218 763.983 737.218C801.606 737.218 833.841 705.9 833.841 667.308V508.376C833.841 476.815 859.41 451.249 890.975 451.249H897.276C901.233 451.249 904.43 448.053 904.43 444.097V294.021C904.43 290.065 901.233 286.869 897.276 286.869H897.246Z" />
      </svg>
    ),
  },
  {
    name: "GitHub Copilot",
    icon: <i className="devicon-github-original text-xl leading-none" />,
  },
]

export function SkillHeroSection() {
  const [copied, setCopied] = React.useState(false)
  const defaultCommand = "npx skillfullstack add nextjs"

  const handleCopy = () => {
    navigator.clipboard.writeText(defaultCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="relative pt-10 pb-14 md:pt-16 md:pb-20 border-b border-border/40 bg-background overflow-hidden">
      {/* Subtle background tech grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8881_1px,transparent_1px),linear-gradient(to_bottom,#8881_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_30%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-10">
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

        {/* Short, Clean H1 Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Blocky Banner with Short, Clean Headline */}
          <div className="lg:col-span-7 space-y-3 font-mono">
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground uppercase select-none leading-none">
                SKILLS
              </h1>
              <p className="text-xs sm:text-sm font-bold tracking-widest text-primary uppercase">
                The Open Agent Skills Ecosystem
              </p>
            </div>

            <p className="font-sans text-sm sm:text-base text-muted-foreground max-w-xl leading-relaxed pt-1">
              Zero-hallucination engineering skills for AI coding agents. 25 enterprise skills, 400+ bundled vendor docs, and native slash commands for Claude Code, Cursor, Antigravity, and Copilot.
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
          {/* Try It Now Box with ShineBorder */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              TRY IT NOW
            </span>

            <div className="relative rounded-xl border border-border/80 bg-card overflow-hidden shadow-sm">
              <ShineBorder
                borderWidth={1.5}
                duration={10}
                shineColor={["#A07CFE", "#6366F1", "#38BDF8"]}
              />
              <div className="p-3 flex items-center justify-between gap-3 font-mono text-xs sm:text-sm bg-muted/30">
                <div className="flex items-center gap-2 overflow-x-auto">
                  <span className="text-muted-foreground select-none">$</span>
                  <span className="text-foreground font-semibold">{defaultCommand}</span>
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

          {/* Available for These Agents with Official Brand SVGs */}
          <div className="lg:col-span-6 space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              AVAILABLE FOR THESE AGENTS
            </span>

            <div className="flex flex-wrap items-center gap-3 sm:gap-5 py-2.5 px-4 rounded-xl border border-border/40 bg-card/60">
              {AGENT_PLATFORMS.map((agent) => (
                <div
                  key={agent.name}
                  className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group cursor-default"
                  title={agent.name}
                >
                  <div className="p-1 rounded group-hover:scale-110 group-hover:text-primary transition-all">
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
