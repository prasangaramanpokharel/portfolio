import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Sparkles, Terminal, Code2, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"
import { TextAnimate } from "@/components/ui/text-animate"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { Meteors } from "@/components/ui/meteors"
import { HeroDock } from "@/components/pages/hero-dock"

export function HeroSection() {
  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-primary/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-purple-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />

      {/* Meteors Streaking Background Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <Meteors number={25} minDuration={3} maxDuration={8} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-card/60 backdrop-blur-md shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <AnimatedGradientText
                speed={1.5}
                colorFrom="#A07CFE"
                colorTo="#FE8FB5"
                className="text-xs font-semibold"
              >
                Available for Client Projects • Full Stack Developer
              </AnimatedGradientText>
            </div>

            {/* Animated Headline with TextAnimate */}
            <TextAnimate
              as="h1"
              by="word"
              animation="blurInUp"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]"
            >
              Architecting scalable software with clarity & speed
            </TextAnimate>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              I build production-grade web systems, high-performance Go backends, Next.js frontends,
              real-time architectures, AI agent workflows, and decentralized protocols.
            </p>

            {/* Quick Tag Pills */}
            <div className="flex flex-wrap gap-2 pt-1">
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs border border-border/50">
                Go systems
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs border border-border/50">
                Next.js 16
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs border border-border/50">
                AI & RAG
              </Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs border border-border/50">
                Web3 & Motoko
              </Badge>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 px-6">
                <Link href="/project">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-11 px-5 border-border/80 hover:bg-accent/60">
                <a
                  href="https://gitlab.com/prasangapokharel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <GitLabIcon className="w-4 h-4 text-orange-500" />
                  <span>GitLab Profile</span>
                </a>
              </Button>

              <Button asChild variant="ghost" size="lg" className="h-11 px-4 text-muted-foreground hover:text-foreground">
                <Link href="/resume" className="flex items-center gap-2">
                  <span>Resume</span>
                </Link>
              </Button>
            </div>

            {/* Interactive Quick Dock */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80 mb-1">
                Quick Connect Dock
              </p>
              <HeroDock />
            </div>
          </div>

          {/* Right Side: Seamless Floating Cutout blending smoothly with background (NO CARD) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[4/5] flex items-end justify-center">
              {/* Backlight Glow Aura behind portrait silhouette */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] sm:w-[400px] sm:h-[400px] bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.3)_0%,rgba(147,51,234,0.12)_45%,transparent_75%)] blur-2xl pointer-events-none -z-10" />

              {/* Floating Glass Pill: Availability Status (Top Right) */}
              <div className="absolute top-4 right-0 sm:right-2 z-20 px-3.5 py-1.5 rounded-full border border-border/60 bg-background/50 backdrop-blur-xl shadow-xl flex items-center gap-2 animate-in fade-in-50 duration-500">
                <span className="size-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-semibold text-foreground">Available for Hire</span>
              </div>

              {/* Floating Glass Chip: Identity & Tech (Bottom Left) */}
              <div className="absolute bottom-6 left-0 sm:-left-4 z-20 p-3 sm:px-4 sm:py-2.5 rounded-2xl border border-border/60 bg-background/50 backdrop-blur-xl shadow-2xl flex items-center gap-3 animate-in fade-in-50 duration-700">
                <div className="size-8 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                  <Code2 className="size-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-foreground leading-tight">
                    Prasanga Pokharel
                  </h4>
                  <p className="text-[10px] sm:text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin className="size-3 text-primary shrink-0" />
                    <span>Inaruwa, Nepal • Go & Next.js</span>
                  </p>
                </div>
              </div>

              {/* Transparent Cutout Image with seamless bottom mask fade into background */}
              <div className="relative w-full h-full flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]">
                <Image
                  src="/images/main/profile.png"
                  alt="Prasanga Raman Pokharel portrait cutout"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 460px"
                  className="object-contain object-bottom drop-shadow-[0_25px_35px_rgba(0,0,0,0.6)] transition-transform duration-700 hover:scale-[1.02]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
