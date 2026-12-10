import Link from "next/link"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { BriefcaseGlassIcon as Briefcase } from "@thesvg/ui-react/briefcase"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TextAnimate } from "@/components/ui/text-animate"
import { HeroDock } from "@/components/pages/hero-dock"
import { Announcement, AnnouncementTitle } from "@/components/ui/announcement"
import { AnimatedTooltip, type AnimatedTooltipItem } from "@/components/ui/animated-tooltip"
import { ColorPanelsVisual, ColorPanelsMobileVisual } from "@/components/ui/color-panels-visual"
import type { HeroSectionData, SiteSectionRecord } from "@/lib/site-content"

const engineeringStack: AnimatedTooltipItem[] = [
  { id: 1, name: "Prasanga Pokharel", designation: "Lead Systems Architect & Full Stack", image: "/pp.webp" },
  { id: 2, name: "Marcus Vance", designation: "Staff Distributed Systems Engineer", image: "/images/avatars/avatar-1.webp" },
  { id: 3, name: "Elena Rostova", designation: "AI Platform & LLM Architect", image: "/images/avatars/avatar-2.webp" },
  { id: 4, name: "Devon Chen", designation: "High-Throughput Go Backend Lead", image: "/images/avatars/avatar-3.webp" },
  { id: 5, name: "Sophia Reynolds", designation: "Cloud & DevOps Infrastructure Lead", image: "/images/avatars/avatar-4.webp" },
]

const heroTechStack = [
  { name: "Next.js", version: "v16" },
  { name: "AI SDK", version: "v6" },
  { name: "Go", version: "v1.24" },
  { name: "Tailwind", version: "v4" },
]

export function HeroSection({ section }: { section?: SiteSectionRecord<HeroSectionData> }) {
  const stackItems = section?.data?.avatars?.length ? section.data.avatars : engineeringStack
  const techItems = section?.data?.techStack?.length ? section.data.techStack : heroTechStack
  const badgeLabel = section?.badge || section?.data?.announcementBadge || "Available for Work"
  const announcementText = section?.data?.announcementText || "Full Stack Developer • Go, Next.js & AI"
  const announcementHref = section?.data?.announcementHref || "/blog"
  const headline = section?.title || "Architecting scalable software with clarity & speed"
  const subhead =
    section?.subtitle ||
    "I build production-grade web systems, high-performance Go backends, Next.js frontends, real-time architectures, AI agent workflows, and decentralized protocols."
  const primaryLabel = section?.data?.primaryCtaLabel || "Start a Project"
  const primaryHref = section?.data?.primaryCtaHref || "/project"
  const secondaryLabel = section?.data?.secondaryCtaLabel || "Explore Work"
  const secondaryHref = section?.data?.secondaryCtaHref || "#projects"

  return (
    <section
      id="hero"
      className="relative pt-6 sm:pt-10 md:pt-14 pb-12 md:pb-16 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Centered Top Announcement Badge - Clean text, no dots/icons */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <Announcement className="cursor-pointer">
            <Badge variant="secondary" className="font-normal bg-background/80 border-border/60">
              {badgeLabel}
            </Badge>
            <AnnouncementTitle className="text-xs sm:text-sm">
              {announcementText}
            </AnnouncementTitle>
            <Link href={announcementHref} className="inline-flex items-center text-primary ml-0.5 hover:underline" title="Explore technical articles">
              <ArrowUpRight className="size-3 text-muted-foreground group-hover/announcement:text-primary transition-colors" />
            </Link>
          </Announcement>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Crisp, High-Contrast Animated Headline */}
            <TextAnimate
              as="h1"
              by="word"
              animation="blurInUp"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent drop-shadow-sm"
              segmentClassName="bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-700 dark:from-white dark:via-zinc-100 dark:to-zinc-300 bg-clip-text text-transparent"
            >
              {headline}
            </TextAnimate>

            {/* High-Contrast Body Copy */}
            <p className="text-base sm:text-lg text-foreground/85 max-w-xl leading-relaxed">
              {subhead}
            </p>

            {/* 2 Focused Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 px-6 font-semibold cursor-pointer">
                <Link href={primaryHref}>
                  {primaryLabel}
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-11 px-5 border-border/80 bg-background/50 backdrop-blur-sm hover:bg-accent/60 font-semibold cursor-pointer">
                <Link href={secondaryHref} className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-foreground/80" />
                  <span>{secondaryLabel}</span>
                </Link>
              </Button>
            </div>

            {/* Tech Stack Badges (Hero Color Panels format) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {techItems.map((tech) => (
                <Badge
                  key={tech.name}
                  variant="outline"
                  className="px-3 py-1 font-medium transition-[transform,colors] duration-150 border-border/60 bg-card/60 backdrop-blur-xs text-card-foreground shadow-[0_1px_3px_rgba(0,0,0,0.06)] dark:shadow-[0_1px_3px_rgba(0,0,0,0.3)] hover:-translate-y-px"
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
              <AnimatedTooltip items={stackItems} />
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
