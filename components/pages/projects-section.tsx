"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { BoxGlassIcon as Box } from "@thesvg/ui-react/box"
import { LayoutGridGlassIcon as LayoutGrid } from "@thesvg/ui-react/layout-grid"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pin3D } from "@/components/ui/pin-3d"
import { MotionHighlight, MotionHighlightItem } from "@/components/ui/motion-highlight"
import {
  CutoutCard,
  CutoutCardAction,
  CutoutCardContent,
  CutoutCardImage,
  CutoutCardInsetLabel,
  CutoutCardMedia,
  CutoutCardOverlay,
  CutoutCardPin,
  cutoutCardSurfaceClassName,
  CutoutCorner,
} from "@/components/ui/cutout-card"
import type { SiteSectionRecord, ProjectsSectionData } from "@/lib/site-content"

export interface Project {
  title: string
  category: string
  image: string
  description: string
  tags: string[]
  link?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: "Nutri Nexas",
    category: "E-Commerce",
    image: "/showcase/nutrinexas/image.webp",
    description: "Full stack modern e-commerce storefront with native eSewa & Khalti payment integration, automated invoice generation, and custom inventory management.",
    tags: ["Next.js", "eSewa & Khalti", "TypeScript", "Tailwind CSS"],
    link: "https://nutrinexas-next.vercel.app/",
    featured: true,
  },
  {
    title: "ICPay Wallet",
    category: "Web3 Wallet",
    image: "/showcase/icppay/main.webp",
    description: "Decentralized ICP wallet allowing users to transfer tokens using clean human-readable usernames instead of 64-character principals, authenticated via Internet Identity.",
    tags: ["Motoko", "Internet Computer", "Next.js", "Web3"],
    link: "https://icpay.app",
    featured: true,
  },
  {
    title: "Perai AI Platform",
    category: "AI Studio",
    image: "/showcase/perai/1.webp",
    description: "Multi-model AI fine-tuning suite bringing together switchable foundation models, persistent memory vectors, prompt pipelines, and generation analytics.",
    tags: ["AI Orchestration", "LLM", "Next.js", "FastAPI"],
    link: "https://cheapestsmm.space",
    featured: true,
  },
  {
    title: "Phonesium Network",
    category: "Crypto Terminal",
    image: "/showcase/Phonesium/1.webp",
    description: "Cryptocurrency trading and market analysis platform combining a Django service layer with a responsive Next.js frontend and real-time order books.",
    tags: ["Django", "Next.js", "Web3", "Python"],
    link: "https://phonesium.com",
    featured: true,
  },
  {
    title: "ICFalcon Framework",
    category: "Motoko Canister",
    image: "/showcase/icfalcon/image.webp",
    description: "Architectural Motoko framework for building production canisters on the Internet Computer with modular routing, state isolation, and clean design patterns.",
    tags: ["Motoko", "Internet Computer", "npm CLI"],
    link: "https://www.npmjs.com/package/create-icfalcon",
    featured: true,
  },
  {
    title: "Metallica Steel Industries",
    category: "Industrial Portal",
    image: "/showcase/CompAi/metallica/1.webp",
    description: "Industrial product catalog and logistics lead portal for steel fabrication products serving all 77 districts of Nepal.",
    tags: ["Next.js", "Product Catalog", "SEO"],
    link: "https://metallicasteel.com.np/",
  },
  {
    title: "Sukuna Secondary School",
    category: "Institutional CMS",
    image: "/showcase/sukuna/1.webp",
    description: "Government secondary school institutional website with notice boards, staff directory, academic resources, and public bulletins.",
    tags: ["Laravel", "Tailwind CSS", "CMS"],
    link: "https://sukunaschool.edu.np/",
  },
  {
    title: "Nepal Cyber Club",
    category: "Security Platform",
    image: "/showcase/nepalcyberclub/Nepal Cyber CLub.webp",
    description: "Cybersecurity community platform featuring event registration, security research papers, vulnerability reports, and technical blogs.",
    tags: ["Cybersecurity", "Frontend", "Community"],
    link: "https://www.nepalcyberclub.com",
  },
]

export function ProjectsSection({ section }: { section?: SiteSectionRecord<ProjectsSectionData> }) {
  const [viewMode, setViewMode] = React.useState<"3d" | "grid">("3d")
  const items = section?.data?.items?.length ? section.data.items : projects
  const badge = section?.badge || "Portfolio"
  const title = section?.title || "Selected Work & Client Builds"
  const subtitle = section?.subtitle || "A selection of web apps, platforms, and backend infrastructure built for production use."

  return (
    <section id="projects" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              {badge}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* View Mode Switcher with Motion Highlight */}
            <div className="flex items-center rounded-full border border-border/60 bg-muted/40 p-1 shadow-2xs">
              <MotionHighlight
                value={viewMode}
                onValueChange={(val) => setViewMode(val as "3d" | "grid")}
                highlightClassName="rounded-full bg-background shadow-xs border border-border/40"
                className="flex items-center gap-1"
              >
                <MotionHighlightItem value="3d" asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => setViewMode("3d")}
                    className={`gap-1.5 rounded-full ${
                      viewMode === "3d" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Box className="size-3.5 text-primary" />
                    <span>3D Pin View</span>
                  </Button>
                </MotionHighlightItem>

                <MotionHighlightItem value="grid" asChild>
                  <Button
                    type="button"
                    variant="ghost"
                    size="xs"
                    onClick={() => setViewMode("grid")}
                    className={`gap-1.5 rounded-full ${
                      viewMode === "grid" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <LayoutGrid className="size-3.5 text-primary" />
                    <span>Cutout Grid</span>
                  </Button>
                </MotionHighlightItem>
              </MotionHighlight>
            </div>

            <Button asChild variant="outline" size="sm" className="border-border/60">
              <Link href="/project">
                Have a project?
                <ArrowUpRight className="w-4 h-4 ml-1 text-primary" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Dynamic Projects Presentation */}
        {viewMode === "3d" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((project) => (
              <Pin3D
                key={project.title}
                href={project.link}
                title={project.link ? "Explore Live" : project.title}
                className="h-full"
              >
                <div className="flex flex-col h-full space-y-3.5">
                  <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-muted/60 border border-border/40">
                    <Image
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      fill
                      unoptimized
                      className="object-cover"
                    />
                    <div className="absolute top-2 left-2 flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-primary text-primary-foreground shadow-xs">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-background/80 text-foreground border border-border/50 backdrop-blur-xs">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-base text-foreground group-hover/pin-3d:text-primary transition-colors">
                        {project.title}
                      </h3>
                      {project.link && (
                        <ArrowUpRight className="size-4 text-primary shrink-0 ml-1" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-[10px] font-normal px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Pin3D>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((project) => (
              <div key={project.title} className="relative flex flex-col h-full">
                <CutoutCard className={`${cutoutCardSurfaceClassName} flex flex-col h-full`}>
                  <CutoutCardMedia className="h-52 sm:h-56">
                    <CutoutCardImage
                      alt={`${project.title} screenshot`}
                      src={project.image}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <CutoutCardOverlay />

                    {/* Cutout Inset Label (Bottom-Left) */}
                    <CutoutCardInsetLabel className="bg-card bottom-0 left-0 rounded-tr-[20px] px-4 py-2 z-10">
                      <span className="text-primary text-[11px] font-bold tracking-wider uppercase">
                        {project.category}
                      </span>
                      <CutoutCorner className="text-card absolute -right-[31px] -bottom-px rotate-90" />
                      <CutoutCorner className="text-card absolute -top-[31px] -left-px rotate-90" />
                    </CutoutCardInsetLabel>

                    {/* Cutout Corner Pin (Top-Right) */}
                    {project.featured && (
                      <CutoutCardPin className="bg-primary text-primary-foreground shadow-foreground/10 ring-border/30 top-0 right-0 rounded-bl-[16px] px-3.5 py-1.5 text-xs font-semibold shadow-md ring-1 z-10">
                        Featured
                        <CutoutCorner className="text-primary absolute top-0 -left-[23px] -rotate-90" size={24} />
                        <CutoutCorner className="text-primary absolute right-0 -bottom-[23px] -rotate-90" size={24} />
                      </CutoutCardPin>
                    )}
                  </CutoutCardMedia>

                  {/* Card Content with aligned layout */}
                  <CutoutCardContent className="p-5 flex flex-col justify-between flex-1">
                    <div>
                      <h3 className="text-card-foreground mb-1.5 text-lg font-bold tracking-tight">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border/40 mt-auto pr-24">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-[11px] font-normal px-2 py-0.5">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CutoutCardContent>

                  {/* Hover Reveal Action Button (Bottom-Right) */}
                  {project.link && (
                    <CutoutCardAction className="right-4 bottom-4 z-20">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary text-primary-foreground rounded-full px-3.5 py-1.5 text-xs font-medium shadow-md transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] flex items-center gap-1.5 hover:opacity-95"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="size-3" />
                      </a>
                    </CutoutCardAction>
                  )}
                </CutoutCard>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
