import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Mail, MapPin, Briefcase, Code, GraduationCap, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { GitLabIcon, LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export const metadata: Metadata = {
  title: "Prasanga Raman Pokharel — Resume | Full Stack Developer",
  description: "Official resume of Prasanga Raman Pokharel - Full Stack Developer (Go, Next.js, AI, Blockchain, PostgreSQL).",
}

export default function ResumePage() {
  return (
    <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Button asChild variant="ghost" size="sm">
          <Link href="/" className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio</span>
          </Link>
        </Button>

        <div className="flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="border-border/60"
          >
            <a href="https://gitlab.com/prasangapokharel" target="_blank" rel="noopener noreferrer">
              <GitLabIcon className="w-4 h-4 mr-2 text-orange-500" />
              GitLab
            </a>
          </Button>
          <Button asChild size="sm" className="bg-primary text-primary-foreground">
            <Link href="/project">
              Hire Prasanga
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Resume Paper Card */}
      <div className="rounded-3xl border border-border/60 bg-card p-6 sm:p-10 md:p-12 shadow-2xl space-y-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-border/40">
          <div className="relative w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-primary/20 shrink-0 bg-muted">
            <Image
              src="/pp.png"
              alt="Prasanga Raman Pokharel"
              fill
              sizes="112px"
              className="object-cover"
              priority
            />
          </div>

          <div className="space-y-3 text-center sm:text-left flex-1">
            <div className="space-y-1">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
                Prasanga Raman Pokharel
              </h1>
              <p className="text-base sm:text-lg font-medium text-primary">
                Full Stack Software Developer & AI Systems Engineer
              </p>
            </div>

            {/* Contact details */}
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Inaruwa-1, Sunsari, Nepal
              </span>
              <a href="mailto:prasangaramanpokharel@gmail.com" className="flex items-center gap-1.5 hover:text-foreground">
                <Mail className="w-3.5 h-3.5 text-primary" />
                prasangaramanpokharel@gmail.com
              </a>
              <a href="https://gitlab.com/prasangapokharel" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
                <GitLabIcon className="w-3.5 h-3.5 text-orange-500" />
                gitlab.com/prasangapokharel
              </a>
              <a href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
                <LinkedInIcon className="w-3.5 h-3.5 text-blue-500" />
                LinkedIn
              </a>
              <a href="https://t.me/webdeveloperEN" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground">
                <TelegramIcon className="w-3.5 h-3.5 text-sky-400" />
                Telegram
              </a>
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Professional Summary
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Full Stack Software Developer with practical experience architecting high-throughput Go microservices,
            responsive Next.js frontends, AI RAG systems, and Web3 Internet Computer canisters. Passionate about
            clean code structure, type safety, low latency, and maintainable systems. Successfully delivered 15+ web
            solutions, client stores with automated payment gateways, and community applications.
          </p>
        </div>

        {/* Technical Competencies */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Code className="w-4 h-4" />
            Technical Competencies
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl border border-border/40 bg-muted/40 space-y-1.5">
              <span className="font-semibold text-foreground">Backend & APIs:</span>
              <p className="text-muted-foreground">Go (Gin, standard library), Python (FastAPI, Django), REST APIs, WebSocket, Server-Sent Events, Microservices architecture.</p>
            </div>
            <div className="p-3.5 rounded-xl border border-border/40 bg-muted/40 space-y-1.5">
              <span className="font-semibold text-foreground">Frontend & Web:</span>
              <p className="text-muted-foreground">Next.js 15/16 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui, Responsive UX, Performance Optimization.</p>
            </div>
            <div className="p-3.5 rounded-xl border border-border/40 bg-muted/40 space-y-1.5">
              <span className="font-semibold text-foreground">Databases & Cloud:</span>
              <p className="text-muted-foreground">PostgreSQL, Redis, MySQL, Upstash, Supabase, Google Cloud, Docker, Linux administration, Vercel.</p>
            </div>
            <div className="p-3.5 rounded-xl border border-border/40 bg-muted/40 space-y-1.5">
              <span className="font-semibold text-foreground">AI & Blockchain:</span>
              <p className="text-muted-foreground">RAG pipelines, OpenAI, Together AI, Motoko (Internet Computer canisters), Internet Identity, Solana RPC integration.</p>
            </div>
          </div>
        </div>

        {/* Selected Projects */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            Key Projects & Systems
          </h2>
          <div className="space-y-4 text-xs">
            <div className="p-4 rounded-xl border border-border/50 bg-card/60 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-sm text-foreground">Nutri Nexas (E-Commerce Platform)</span>
                <Badge variant="outline" className="text-[10px]">Next.js • Payments</Badge>
              </div>
              <p className="text-muted-foreground">
                Developed an e-commerce platform with automated eSewa & Khalti payment callbacks, PDF receipt generation, and real-time inventory management.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border/50 bg-card/60 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-sm text-foreground">ICPay & ICFalcon Framework</span>
                <Badge variant="outline" className="text-[10px]">Motoko • Internet Computer</Badge>
              </div>
              <p className="text-muted-foreground">
                Engineered a username-based transfer canister on ICP with Internet Identity authentication. Created ICFalcon, an architectural framework for scalable Motoko dApps.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-border/50 bg-card/60 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-sm text-foreground">OpenSmm Marketing Engine</span>
                <Badge variant="outline" className="text-[10px]">Go • Next.js • PostgreSQL</Badge>
              </div>
              <p className="text-muted-foreground">
                Constructed high-speed backend in Go for high volume order queueing, status polling, and multi-tier client authentication with PostgreSQL storage.
              </p>
            </div>
          </div>
        </div>

        {/* Education & Certifications */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            <div className="p-4 rounded-xl border border-border/40 bg-muted/30 space-y-1 text-xs">
              <span className="font-bold text-foreground">Bachelor of Computer Application (BCA)</span>
              <p className="text-muted-foreground">Itahari Namuna College — Tribhuvan University</p>
              <p className="text-muted-foreground/80">2023 – Present • Sunsari, Nepal</p>
            </div>
          </div>

          {/* Certifications */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
              <Award className="w-4 h-4" />
              Verified Certifications
            </h2>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-lg border border-border/40 bg-muted/30 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Google AI Essentials</p>
                  <p className="text-muted-foreground text-[11px]">Google / Coursera</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-border/40 bg-muted/30 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">Meta Database Engineer</p>
                  <p className="text-muted-foreground text-[11px]">Meta / Coursera</p>
                </div>
              </div>
              <div className="p-2.5 rounded-lg border border-border/40 bg-muted/30 flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">ADP Certified Analyst</p>
                  <p className="text-muted-foreground text-[11px]">ADP / Coursera</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
