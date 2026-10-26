import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TextAnimate } from "@/components/ui/text-animate"
import { NepalFlag } from "@/components/ui/icons"
import { HeroDock } from "@/components/pages/hero-dock"
import { Announcement, AnnouncementTitle } from "@/components/ui/announcement"
import { AnimatedTooltip, type AnimatedTooltipItem } from "@/components/ui/animated-tooltip"

const engineeringStack: AnimatedTooltipItem[] = [
  { id: 1, name: "Prasanga Pokharel", designation: "Lead Systems Architect & Full Stack", image: "/pp.png" },
  { id: 2, name: "Marcus Vance", designation: "Staff Distributed Systems Engineer", image: "/images/avatars/avatar-1.jpg" },
  { id: 3, name: "Elena Rostova", designation: "AI Platform & LLM Architect", image: "/images/avatars/avatar-2.jpg" },
  { id: 4, name: "Devon Chen", designation: "High-Throughput Go Backend Lead", image: "/images/avatars/avatar-3.jpg" },
  { id: 5, name: "Sophia Reynolds", designation: "Cloud & DevOps Infrastructure Lead", image: "/images/avatars/avatar-4.jpg" },
]

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative pt-8 sm:pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden select-none"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Interactive Announcement Pill */}
            <div>
              <Announcement className="cursor-pointer">
                <Badge variant="secondary" className="gap-1.5 font-normal bg-background/80 border-border/60">
                  <NepalFlag className="w-3.5 h-4 shrink-0" />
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
              Architecting scalable software with clarity & speed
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

          {/* Right Side: Scaled-Up Studio Portrait with Ambient Radial Glow */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-center lg:-ml-4">
            {/* Soft Ambient Radial Glow behind portrait */}
            <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
              <div className="w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-primary/25 via-sky-500/15 to-purple-500/20 blur-3xl opacity-80" />
            </div>

            {/* Scaled-up Portrait Container */}
            <div className="relative w-full max-w-[480px] sm:max-w-[540px] lg:max-w-[580px] aspect-[4/5] rounded-3xl overflow-hidden p-2 flex items-end justify-center scale-105 lg:scale-110 transition-transform duration-300">
              {/* Portrait Cutout with crisp grounding */}
              <div className="relative w-full h-full flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_90%,transparent_100%)]">
                <Image
                  src="/images/main/pp.gif"
                  alt="Prasanga Raman Pokharel portrait"
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 580px"
                  className="object-contain object-bottom drop-shadow-2xl"
                  priority
                />
              </div>

              {/* Grounding subtle bottom shadow */}
              <div className="absolute inset-x-4 bottom-0 h-8 bg-gradient-to-t from-background/80 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
