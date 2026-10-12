import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon } from "@/components/ui/icons"
import { TextAnimate } from "@/components/ui/text-animate"
import { HeroDock } from "@/components/pages/hero-dock"

export function HeroSection() {
  return (
    <section id="hero" className="relative pt-28 pb-10 md:pt-36 md:pb-14 overflow-hidden">
      {/* Background Radial Ambient Glows using semantic CSS tokens */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-primary/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-primary/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Clean Semantic Eyebrow Badge without hardcoded colors or pulse dot */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/80 bg-card/60 backdrop-blur-md shadow-xs">
              <span className="text-xs font-semibold text-foreground tracking-wide">
                Full Stack Software Developer • Go, Next.js & AI Systems
              </span>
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
            <div className="flex flex-wrap items-center gap-3 pt-2">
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
                  <GitLabIcon className="w-4 h-4 text-foreground/80" />
                  <span>GitLab Profile</span>
                </a>
              </Button>

              <Button asChild variant="ghost" size="lg" className="h-11 px-4 text-muted-foreground hover:text-foreground">
                <Link href="/resume" className="flex items-center gap-2">
                  <span>Resume</span>
                </Link>
              </Button>
            </div>

            {/* Interactive Quick Dock directly aligned below CTA buttons */}
            <div className="pt-2">
              <HeroDock />
            </div>
          </div>

          {/* Right Side: Clean Transparent Profile Cutout (No white circle, no location div, no extra chips) */}
          <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] flex items-end justify-center">
              {/* Backlight Ambient Glow Aura using semantic primary token */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] bg-primary/20 blur-3xl pointer-events-none -z-10" />

              {/* Transparent Cutout Image with seamless bottom mask fade into background */}
              <div className="relative w-full h-full flex items-end justify-center [mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent_100%)]">
                <Image
                  src="/images/main/profile.png"
                  alt="Prasanga Raman Pokharel portrait cutout"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                  className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)] transition-transform duration-700 hover:scale-[1.02]"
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
