import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export function HeroSection() {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border/60 bg-muted/50 backdrop-blur-md text-xs font-medium text-foreground/90">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span>Full Stack Software Developer & AI Systems Engineer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1]">
              Architecting scalable software with{" "}
              <span className="bg-gradient-to-r from-primary via-purple-500 to-indigo-500 bg-clip-text text-transparent">
                clarity & speed
              </span>
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              I build production-grade web systems, high-performance Go backends, Next.js frontends,
              real-time architectures, AI agent workflows, and decentralized protocols.
            </p>

            {/* Quick Tag Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs">clean architecture</Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs">Go & Next.js</Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs">AI & RAG</Badge>
              <Badge variant="secondary" className="px-3 py-1 font-mono text-xs">Web3 & ICP</Badge>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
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
                <a
                  href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <LinkedInIcon className="w-4 h-4 text-blue-500" />
                  <span className="hidden sm:inline">LinkedIn</span>
                </a>
              </Button>

              <Button asChild variant="ghost" size="lg" className="h-11 px-4 text-muted-foreground hover:text-foreground">
                <a
                  href="https://t.me/webdeveloperEN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <TelegramIcon className="w-4 h-4 text-sky-400" />
                  <span className="hidden sm:inline">Telegram</span>
                </a>
              </Button>

              <Button asChild variant="ghost" size="lg" className="h-11 px-4 text-muted-foreground hover:text-foreground">
                <Link href="/resume" className="flex items-center gap-2">
                  <span>Resume</span>
                </Link>
              </Button>
            </div>
          </div>

          {/* Side Card & Profile Photo */}
          <div className="lg:col-span-5 flex flex-col items-center sm:items-start lg:items-end">
            <div className="relative w-full max-w-sm rounded-2xl border border-border/60 bg-card/60 backdrop-blur-xl p-6 shadow-xl shadow-black/5 space-y-6">
              {/* Photo & Identity */}
              <div className="flex items-center gap-4">
                <div className="relative w-20 h-20 rounded-2xl overflow-hidden ring-2 ring-primary/40 shadow-inner bg-muted">
                  <Image
                    src="/pp.png"
                    alt="Prasanga Pokharel profile photo"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-foreground">Prasanga Pokharel</h3>
                  <p className="text-xs text-muted-foreground">Inaruwa, Sunsari, Nepal</p>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-emerald-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Open to client projects</span>
                  </div>
                </div>
              </div>

              {/* Service Highlights */}
              <div className="space-y-2.5 pt-2 border-t border-border/40 text-xs text-muted-foreground">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>End-to-end full stack web platforms & real-time APIs</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>High-concurrency Go services & microservices</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>AI orchestration, LLM tooling & RAG pipelines</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Internet Computer (ICP) Motoko dApps & canisters</span>
                </div>
              </div>

              {/* Action Banner */}
              <div className="rounded-xl bg-primary/10 border border-primary/20 p-3 text-center">
                <p className="text-xs font-medium text-foreground">
                  Ready to discuss scope & timeline?
                </p>
                <Link
                  href="/project"
                  className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1 mt-1"
                >
                  Request a proposal <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
