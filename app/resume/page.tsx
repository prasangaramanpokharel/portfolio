import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeftGlassIcon as ArrowLeft } from "@thesvg/ui-react/arrow-left"
import { MailGlassIcon as Mail } from "@thesvg/ui-react/mail"
import { PinGlassIcon as MapPin } from "@thesvg/ui-react/pin"
import { BriefcaseGlassIcon as Briefcase } from "@thesvg/ui-react/briefcase"
import { CodeGlassIcon as Code } from "@thesvg/ui-react/code"
import { GraduationCapGlassIcon as GraduationCap } from "@thesvg/ui-react/graduation-cap"
import { AwardGlassIcon as Award } from "@thesvg/ui-react/award"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"
import { LinkedInIcon, TelegramIcon } from "@/components/ui/icons"

export const metadata: Metadata = {
  title: "Prasanga Raman Pokharel — Resume | Full Stack Developer",
  description: "Official resume of Prasanga Raman Pokharel - Full Stack Developer (Go, Next.js, AI, Blockchain, PostgreSQL).",
}

export default function ResumePage() {
  return (
    <div className="pt-20 sm:pt-24 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Button asChild variant="ghost" size="sm">
          <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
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
              <i className="devicon-gitlab-plain colored text-base mr-2" />
              <span>GitLab</span>
            </a>
          </Button>
          <Button asChild size="sm" className="bg-primary text-primary-foreground shadow-md font-semibold">
            <Link href="/project">
              Hire Prasanga
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Resume Document Card */}
      <div className="rounded-3xl border border-border/70 bg-card p-6 sm:p-10 md:p-12 shadow-2xl space-y-10">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-border/40">
          <div className="relative w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-primary/20 shrink-0 bg-muted shadow-md">
            <Image
              src="/pp.webp"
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
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-muted-foreground pt-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>Nepal (Remote / Worldwide)</span>
              </span>
              <a href="mailto:prasangaramanpokharel@gmail.com" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                <Mail className="w-3.5 h-3.5 text-primary" />
                <span>prasangaramanpokharel@gmail.com</span>
              </a>
              <a href="https://gitlab.com/prasangapokharel" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                <i className="devicon-gitlab-plain colored text-xs" />
                <span>gitlab.com/prasangapokharel</span>
              </a>
              <a href="https://www.linkedin.com/in/prasanga-raman-pokharel-4286ba391/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                <LinkedInIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>
              <a href="https://t.me/webdeveloperEN" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-foreground transition-colors">
                <TelegramIcon className="w-3.5 h-3.5 text-[#24A1DE]" />
                <span>Telegram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="space-y-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>Professional Summary</span>
          </h2>
          <div className="p-4 sm:p-5 rounded-2xl border border-border/50 bg-muted/20 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Full Stack Software Developer with practical experience architecting high-throughput Go microservices,
            responsive Next.js frontends, AI RAG systems, and Web3 Internet Computer canisters. Passionate about
            clean code structure, type safety, low latency, and maintainable systems. Successfully delivered 15+ web
            solutions, client stores with automated payment gateways, and community applications.
          </div>
        </div>

        {/* Technical Competencies - Formal Grid Table */}
        <div className="space-y-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Code className="w-4 h-4" />
            <span>Technical Competencies</span>
          </h2>
          <div className="rounded-2xl border border-border/60 overflow-hidden bg-card shadow-xs">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow className="border-b border-border/50">
                  <TableHead className="w-[160px] sm:w-[220px] font-bold text-xs uppercase tracking-wider text-foreground">
                    Domain / Discipline
                  </TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                    Technologies, Frameworks & Protocols
                  </TableHead>
                  <TableHead className="hidden md:table-cell w-[240px] font-bold text-xs uppercase tracking-wider text-foreground">
                    Architectural Focus
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="text-xs divide-y divide-border/40">
                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-semibold text-foreground align-top">
                    Backend & APIs
                  </TableCell>
                  <TableCell className="text-muted-foreground align-top leading-relaxed">
                    Go (Gin, standard library), Python (FastAPI, Django), RESTful APIs, WebSockets, Server-Sent Events, Microservices, Redis Caching.
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground align-top">
                    High-concurrency streaming & event queue pipelines
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-semibold text-foreground align-top">
                    Frontend & Web
                  </TableCell>
                  <TableCell className="text-muted-foreground align-top leading-relaxed">
                    Next.js 15/16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, ReUI, Responsive UX, Core Web Vitals (LCP/INP).
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground align-top">
                    Sub-second first load & enterprise interactive dashboards
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-semibold text-foreground align-top">
                    Databases & Cloud
                  </TableCell>
                  <TableCell className="text-muted-foreground align-top leading-relaxed">
                    PostgreSQL, Redis, MySQL, Supabase, Upstash, Google Cloud Platform, Docker, Linux (Ubuntu/Debian) admin, Vercel CI/CD.
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground align-top">
                    ACID transaction consistency & schema optimization
                  </TableCell>
                </TableRow>
                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="font-semibold text-foreground align-top">
                    AI & Web3 Systems
                  </TableCell>
                  <TableCell className="text-muted-foreground align-top leading-relaxed">
                    Motoko, Rust Canisters, Internet Identity auth, ICRC-1/2 token transfers, RAG pipelines, Vector Embeddings, OpenAI, Together AI.
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground align-top">
                    Decentralized state storage & LLM memory consoles
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Key Projects & Systems - Formal Grid Table */}
        <div className="space-y-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>Key Projects & Production Systems</span>
          </h2>
          <div className="rounded-2xl border border-border/60 overflow-hidden bg-card shadow-xs">
            <Table>
              <TableHeader className="bg-muted/40">
                <TableRow className="border-b border-border/50">
                  <TableHead className="w-[190px] sm:w-[240px] font-bold text-xs uppercase tracking-wider text-foreground">
                    Project / Platform
                  </TableHead>
                  <TableHead className="w-[170px] sm:w-[210px] font-bold text-xs uppercase tracking-wider text-foreground">
                    Stack & Ecosystem
                  </TableHead>
                  <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                    Key Technical Impact & Deliverables
                  </TableHead>
                  <TableHead className="text-right w-[110px] font-bold text-xs uppercase tracking-wider text-foreground">
                    Access
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="text-xs divide-y divide-border/40">
                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="align-top">
                    <div className="font-bold text-foreground text-sm">Nutri Nexas</div>
                    <span className="text-[11px] text-muted-foreground">E-Commerce & Storefront</span>
                  </TableCell>
                  <TableCell className="align-top">
                    <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary">
                      Next.js • Payments
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top text-muted-foreground leading-relaxed">
                    Developed a high-converting nutrition commerce storefront featuring automated eSewa & Khalti payment callbacks, PDF receipt generation, and real-time inventory management.
                  </TableCell>
                  <TableCell className="align-top text-right">
                    <a
                      href="https://nutrinexas-next.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline font-semibold text-xs"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </TableCell>
                </TableRow>

                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="align-top">
                    <div className="font-bold text-foreground text-sm">ICPay & ICFalcon</div>
                    <span className="text-[11px] text-muted-foreground">Web3 ICP Canisters</span>
                  </TableCell>
                  <TableCell className="align-top">
                    <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary">
                      Motoko • Internet Computer
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top text-muted-foreground leading-relaxed">
                    Engineered username-based token transfer canisters on ICP with Internet Identity authentication. Authored ICFalcon, an open architectural framework and package ecosystem for Motoko dApps.
                  </TableCell>
                  <TableCell className="align-top text-right">
                    <a
                      href="https://icpay.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline font-semibold text-xs"
                    >
                      <span>icpay.app</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </TableCell>
                </TableRow>

                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="align-top">
                    <div className="font-bold text-foreground text-sm">OpenSmm Engine</div>
                    <span className="text-[11px] text-muted-foreground">High-Throughput Backend</span>
                  </TableCell>
                  <TableCell className="align-top">
                    <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary">
                      Go • PostgreSQL • Redis
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top text-muted-foreground leading-relaxed">
                    Constructed high-speed backend in Go for high volume order queueing, status polling workers, and multi-tier client authentication with PostgreSQL persistence.
                  </TableCell>
                  <TableCell className="align-top text-right">
                    <span className="text-[11px] font-mono text-muted-foreground/70">Production</span>
                  </TableCell>
                </TableRow>

                <TableRow className="hover:bg-muted/20 transition-colors">
                  <TableCell className="align-top">
                    <div className="font-bold text-foreground text-sm">Perai AI Studio</div>
                    <span className="text-[11px] text-muted-foreground">Model Orchestration</span>
                  </TableCell>
                  <TableCell className="align-top">
                    <Badge variant="outline" className="font-mono text-[10px] border-primary/30 text-primary">
                      RAG • Vector Search • LLM
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top text-muted-foreground leading-relaxed">
                    Multi-model fine-tuning suite with persistent memory consoles, customizable prompt execution pipelines, token billing analytics, and vector search retrieval.
                  </TableCell>
                  <TableCell className="align-top text-right">
                    <span className="text-[11px] font-mono text-muted-foreground/70">Internal</span>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Education & Verified Certifications - Two Aligned Formal Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
          {/* Education Table */}
          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Education</span>
            </h2>
            <div className="rounded-2xl border border-border/60 overflow-hidden bg-card shadow-xs">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="border-b border-border/50">
                    <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                      Program & Degree
                    </TableHead>
                    <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                      Institution & University
                    </TableHead>
                    <TableHead className="text-right font-bold text-xs uppercase tracking-wider text-foreground">
                      Timeline
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="text-xs">
                  <TableRow className="hover:bg-muted/20 transition-colors">
                    <TableCell className="align-top font-semibold text-foreground">
                      Bachelor of Computer Application (BCA)
                    </TableCell>
                    <TableCell className="align-top text-muted-foreground">
                      <div>Itahari Namuna College</div>
                      <div className="text-[11px] text-muted-foreground/70">Tribhuvan University, Nepal</div>
                    </TableCell>
                    <TableCell className="align-top text-right font-mono text-muted-foreground">
                      2023 – Present
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Certifications Table */}
          <div className="space-y-3">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
              <Award className="w-4 h-4" />
              <span>Verified Certifications</span>
            </h2>
            <div className="rounded-2xl border border-border/60 overflow-hidden bg-card shadow-xs">
              <Table>
                <TableHeader className="bg-muted/40">
                  <TableRow className="border-b border-border/50">
                    <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                      Credential
                    </TableHead>
                    <TableHead className="font-bold text-xs uppercase tracking-wider text-foreground">
                      Issuing Body
                    </TableHead>
                    <TableHead className="text-right font-bold text-xs uppercase tracking-wider text-foreground">
                      Status
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="text-xs divide-y divide-border/40">
                  <TableRow className="hover:bg-muted/20 transition-colors">
                    <TableCell className="font-semibold text-foreground">
                      Google AI Essentials
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Google / Coursera
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="font-mono text-[10px] border border-border">
                        Verified
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-muted/20 transition-colors">
                    <TableCell className="font-semibold text-foreground">
                      Meta Database Engineer
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      Meta / Coursera
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="font-mono text-[10px] border border-border">
                        Verified
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow className="hover:bg-muted/20 transition-colors">
                    <TableCell className="font-semibold text-foreground">
                      ADP Certified Analyst
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      ADP / Coursera
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="secondary" className="font-mono text-[10px] border border-border">
                        Verified
                      </Badge>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
