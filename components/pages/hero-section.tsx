import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Sparkles, ChevronRight, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { TextAnimate } from "@/components/ui/text-animate"
import { AnimatedGradientText } from "@/components/ui/animated-gradient-text"
import { HeroDock } from "@/components/pages/hero-dock"
import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative -mt-[69px] pt-[80px] sm:pt-[95px] md:pt-[110px] pb-12 md:pb-16 overflow-hidden select-none"
    >
      {/* Video Background Covering Header & Hero Area */}
      <div className="absolute inset-0 size-full overflow-hidden pointer-events-none -z-10">
        <video
          src="/videos/hero-bg.mp4"
          poster="/videos/hero-bg-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="size-full object-cover object-center"
        />
        {/* Softening & Grading Overlays for contrast */}
        <div className="absolute inset-0 bg-background/55 dark:bg-black/65 backdrop-blur-[1px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/25 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Main Hero Copy (Left Column) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Animated Gradient Border Eyebrow Badge */}
            <div className="group relative inline-flex items-center rounded-full bg-card/70 backdrop-blur-md px-3.5 py-1.5 shadow-[inset_0_-8px_10px_#8fdfff1f] transition-shadow duration-500 ease-out hover:shadow-[inset_0_-5px_10px_#8fdfff3f] border border-border/50">
              <span
                className={cn(
                  "animate-gradient absolute inset-0 block h-full w-full rounded-[inherit] bg-gradient-to-r from-[#ffaa40]/50 via-[#9c40ff]/50 to-[#ffaa40]/50 bg-[length:300%_100%] p-[1px]"
                )}
                style={{
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "destination-out",
                  mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  maskComposite: "subtract",
                  WebkitClipPath: "padding-box",
                }}
              />
              <Sparkles className="size-3 text-primary shrink-0 relative z-10" />
              <hr className="mx-2 h-3.5 w-px shrink-0 bg-border/80 border-none relative z-10" />
              <AnimatedGradientText className="text-xs sm:text-sm font-medium tracking-wide relative z-10">
                Full Stack Developer • Go, Next.js & AI
              </AnimatedGradientText>
              <ChevronRight className="ml-1 size-3 text-muted-foreground transition-transform duration-300 ease-in-out group-hover:translate-x-0.5 shrink-0 relative z-10" />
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
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 px-6 font-semibold">
                <Link href="/project">
                  Start a Project
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>

              <Button asChild variant="outline" size="lg" className="h-11 px-5 border-border/80 bg-background/50 backdrop-blur-sm hover:bg-accent/60 font-semibold">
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
                  src="/images/main/profile.png"
                  alt="Prasanga Raman Pokharel portrait"
                  fill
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
