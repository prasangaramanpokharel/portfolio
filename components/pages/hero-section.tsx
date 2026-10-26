import Link from "next/link"
import { ArrowUpRight, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TextAnimate } from "@/components/ui/text-animate"
import { HeroDock } from "@/components/pages/hero-dock"
import { Announcement, AnnouncementTitle } from "@/components/ui/announcement"
import { AnimatedTooltip, type AnimatedTooltipItem } from "@/components/ui/animated-tooltip"
import { PortfolioDynamicIsland } from "@/components/pages/portfolio-dynamic-island"
import { ColorPanelsVisual, ColorPanelsMobileVisual } from "@/components/ui/color-panels-visual"

const engineeringStack: AnimatedTooltipItem[] = [
  { id: 1, name: "Prasanga Pokharel", designation: "Lead Systems Architect & Full Stack", image: "/pp.png" },
  { id: 2, name: "Marcus Vance", designation: "Staff Distributed Systems Engineer", image: "/images/avatars/avatar-1.jpg" },
  { id: 3, name: "Elena Rostova", designation: "AI Platform & LLM Architect", image: "/images/avatars/avatar-2.jpg" },
  { id: 4, name: "Devon Chen", designation: "High-Throughput Go Backend Lead", image: "/images/avatars/avatar-3.jpg" },
  { id: 5, name: "Sophia Reynolds", designation: "Cloud & DevOps Infrastructure Lead", image: "/images/avatars/avatar-4.jpg" },
]

const heroTechStack = [
  { name: "Next.js", version: "v16" },
  { name: "AI SDK", version: "v6" },
  { name: "Go", version: "v1.24" },
  { name: "Tailwind", version: "v4" },
]

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-6 sm:pt-10 md:pt-14 pb-12 md:pb-16 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Interactive Dynamic Island */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <PortfolioDynamicIsland />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Interactive Announcement Pill (Nepal flag removed, emerald pulse badge) */}
            <div>
              <Announcement className="cursor-pointer">
                <Badge variant="secondary" className="gap-1.5 font-normal bg-background/80 border-border/60">
                  <span className="relative flex size-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
                  </span>
                  <span>Available for Work</span>
                </Badge>
                <AnnouncementTitle className="text-xs sm:text-sm">
                  Full Stack Developer • Go, Next.js &amp; AI
                </AnnouncementTitle>
                <Link href="/blog" className="inline-flex items-center text-primary ml-0.5 hover:underline" title="Explore technical articles">
                  <ArrowUpRight className="size-3 text-muted-foreground group-hover/announcement:text-primary transition-colors" />
                </Link>
              </Announcement>
            </div>

            {/* Crisp, High-Contrast Animated Headline */}
            <TextAnimate
              as="h1"
              by="word"
              animation="blurInUp"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent drop-shadow-sm"
              segmentClassName="bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent"
            >
              Architecting scalable software with clarity &amp; speed
            </TextAnimate>

            {/* High-Contrast Body Copy */}
            <p className="text-base sm:text-lg text-foreground/85 max-w-xl leading-relaxed">
              I build production-grade web systems, high-performance Go backends, Next.js frontends,
              real-time architectures, AI agent workflows, and decentralized protocols.
            </p>

            {/* 2 Focused Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 px-6 font-semibold cursor-pointer">
                <Link href="/project">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-11 px-5 border-border/80 bg-background/50 backdrop-blur-sm hover:bg-accent/60 font-semibold cursor-pointer">
                <Link href="#projects" className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-foreground/80" />
                  <span>Explore Work</span>
                </Link>
              </Button>
            </div>

            {/* Tech Stack Badges (Hero Color Panels format) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {heroTechStack.map((tech) => (
                <Badge
                  key={tech.name}
                  variant="outline"
                  className="px-3 py-1 font-medium transition-all duration-150 border-border/60 bg-card/60 backdrop-blur-xs text-card-foreground shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] hover:-translate-y-px"
                >
                  <span className="font-semibold tracking-tight text-xs">{tech.name}</span>
                  <span className="font-mono text-[11px] opacity-60 ml-1.5">{tech.version}</span>
                </Badge>
              ))}
            </div>

            {/* Interactive Quick Dock */}
            <div className="pt-2">
              <HeroDock />
            </div>

            {/* Verified Stack with Animated Tooltips */}
            <div className="pt-2 flex items-center gap-3.5 border-t border-border/40">
              <AnimatedTooltip items={engineeringStack} />
              <div className="text-xs text-muted-foreground leading-tight">
                <span className="font-semibold text-foreground block">Verified Technical Architect</span>
                <span className="text-[11px] text-muted-foreground/80">Hover tools to inspect roles</span>
              </div>
            </div>
          </div>

          {/* Right Side: Cult UI ColorPanels WebGL Shader Visual */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <ColorPanelsVisual />
          </div>
        </div>
      </div>

      {/* Mobile Ambient ColorPanels Shader Flow */}
      <ColorPanelsMobileVisual />
    </section>
  )
}
