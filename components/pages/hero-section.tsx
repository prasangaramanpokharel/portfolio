import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2, Sparkles, Terminal, Code2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"
import { TextAnimate } from "@/components/ui/text-animate"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { ShineBorder } from "@/components/ui/shine-border"
import { HeroDock } from "@/components/pages/hero-dock"

export function HeroSection() {
  return (
    <section id="hero" className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[450px] bg-primary/15 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-purple-600/10 blur-[110px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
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

          {/* Right Side Card with Transparent Profile Photo & ShineBorder */}
          <div className="lg:col-span-5 flex flex-col items-center sm:items-start lg:items-end">
            <div className="relative w-full max-w-md rounded-3xl border border-border/70 bg-card/40 backdrop-blur-2xl p-6 shadow-2xl shadow-primary/10 overflow-hidden space-y-6">
              {/* Shine Border animated effect */}
              <ShineBorder
                borderWidth={1.5}
                duration={12}
                shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]}
              />

              {/* Profile Image Canvas with transparent cutout */}
              <div className="relative w-full aspect-[4/4.2] rounded-2xl overflow-hidden bg-gradient-to-b from-primary/15 via-transparent to-primary/5 flex items-end justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.15)_0%,transparent_70%)] pointer-events-none" />
                <Image
                  src="/images/main/profile.png"
                  alt="Prasanga Raman Pokharel profile cutout"
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                  className="object-contain object-bottom drop-shadow-[0_20px_25px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-[1.02]"
                  priority
                />
              </div>

              {/* Profile Identity Details */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold text-xl text-foreground tracking-tight">
                      Prasanga Pokharel
                    </h3>
                    <p className="text-xs text-muted-foreground">Inaruwa, Sunsari, Nepal</p>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Available</span>
                  </div>
                </div>

                {/* Service Highlights */}
                <div className="space-y-2 pt-2 border-t border-border/40 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>High-concurrency Go services & REST microservices</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Modern Next.js 16 frontends & realtime dashboards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>AI orchestration, LLM tooling & RAG pipelines</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>Internet Computer (ICP) Motoko canisters & Web3</span>
                  </div>
                </div>

                {/* Direct CTA */}
                <div className="pt-2">
                  <Button asChild className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30 shadow-none text-xs font-semibold">
                    <Link href="/project">
                      Discuss Your Project Scope & Timeline
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
