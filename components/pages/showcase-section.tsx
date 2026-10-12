"use client"

import * as React from "react"
import Image from "next/image"
import { ExternalLink, Maximize2, ChevronLeft, ChevronRight, X } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Pointer } from "@/components/ui/pointer"


interface ShowcaseProject {
  id: string
  name: string
  subtitle: string
  tech: string
  url?: string
  isMobile?: boolean
  screens: { src: string; caption: string }[]
}

const showcaseData: ShowcaseProject[] = [
  {
    id: "icppay",
    name: "ICP Pay Wallet",
    subtitle: "Username-based token transfers on the Internet Computer with Internet Identity",
    tech: "Motoko + Next.js",
    url: "https://icpay.app",
    screens: [
      { src: "/showcase/icppay/auth.png", caption: "Internet Identity Sign-In & Auth" },
      { src: "/showcase/icppay/main.png", caption: "Wallet Dashboard & Balances" },
    ],
  },
  {
    id: "perai",
    name: "Perai AI Platform",
    subtitle: "Multi-model fine-tuning suite with persistent memory and generation pipelines",
    tech: "AI Orchestration",
    screens: [
      { src: "/showcase/perai/1.png", caption: "Model Studio" },
      { src: "/showcase/perai/2.png", caption: "Prompt Playground" },
      { src: "/showcase/perai/3.png", caption: "Generation Inspector" },
      { src: "/showcase/perai/4.png", caption: "Knowledge Vectors" },
      { src: "/showcase/perai/5.png", caption: "Memory Console" },
      { src: "/showcase/perai/6.png", caption: "Fine-tune Tuning" },
      { src: "/showcase/perai/7.png", caption: "Billing & Tokens" },
      { src: "/showcase/perai/8.png", caption: "Analytics Board" },
    ],
  },
  {
    id: "icfalcon",
    name: "ICFalcon Motoko Framework",
    subtitle: "Enterprise Motoko architectural framework and package manager",
    tech: "Motoko Framework",
    url: "https://github.com/icfalcon",
    screens: [
      { src: "/showcase/icfalcon/image.png", caption: "Framework Architecture" },
      { src: "/showcase/icfalcon/packages/image.png", caption: "Package Ecosystem" },
    ],
  },
  {
    id: "nutrinexas",
    name: "Nutri Nexas E-Commerce",
    subtitle: "High-conversion nutrition storefront with local payment gateways (eSewa & Khalti)",
    tech: "Next.js + Payments",
    url: "https://nutrinexas-next.vercel.app/",
    screens: [
      { src: "/showcase/nutrinexas/image.png", caption: "Storefront Catalog" },
      { src: "/showcase/nutrinexas/image%20copy.png", caption: "Product Checkout" },
    ],
  },
  {
    id: "phonesium",
    name: "Phonesium Network",
    subtitle: "Full-stack crypto trading terminal with real-time tickers and portfolio balances",
    tech: "Django + Next.js",
    url: "https://phonesium.com",
    screens: [
      { src: "/showcase/Phonesium/1.png", caption: "Trading Terminal" },
      { src: "/showcase/Phonesium/2.png", caption: "Order Book" },
      { src: "/showcase/Phonesium/3.png", caption: "Asset Balances" },
      { src: "/showcase/Phonesium/4.png", caption: "Market Overview" },
      { src: "/showcase/Phonesium/5.png", caption: "Settings & API" },
    ],
  },
  {
    id: "compai",
    name: "CompAi & Metallica Steel",
    subtitle: "Enterprise business portals and heavy industry catalog distribution",
    tech: "Corporate Portals",
    url: "https://metallicasteel.com.np/",
    screens: [
      { src: "/showcase/CompAi/1.png", caption: "Admin Dashboard" },
      { src: "/showcase/CompAi/2.png", caption: "Workspace View" },
      { src: "/showcase/CompAi/metallica/1.png", caption: "Metallica Steel Industries" },
    ],
  },
]

export function ShowcaseSection() {
  const [activeTab, setActiveTab] = React.useState("icppay")
  const [selectedImage, setSelectedImage] = React.useState<{
    src: string
    caption: string
    projectName: string
    index: number
    total: number
  } | null>(null)

  const activeProject = showcaseData.find((p) => p.id === activeTab) || showcaseData[0]

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!selectedImage) return
    const prevIndex = (selectedImage.index - 1 + activeProject.screens.length) % activeProject.screens.length
    setSelectedImage({
      src: activeProject.screens[prevIndex].src,
      caption: activeProject.screens[prevIndex].caption,
      projectName: activeProject.name,
      index: prevIndex,
      total: activeProject.screens.length,
    })
  }

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (!selectedImage) return
    const nextIndex = (selectedImage.index + 1) % activeProject.screens.length
    setSelectedImage({
      src: activeProject.screens[nextIndex].src,
      caption: activeProject.screens[nextIndex].caption,
      projectName: activeProject.name,
      index: nextIndex,
      total: activeProject.screens.length,
    })
  }

  return (
    <section id="showcase" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Screens & UI
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Production Showcase Gallery
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched. Click any preview to inspect in full resolution.
            </p>
          </div>
        </div>

        {/* Tabs for Showcase */}
        <Tabs defaultValue="icppay" value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/40 pb-4">
            <div className="overflow-x-auto pb-1 scrollbar-none">
              <TabsList className="bg-muted/40 p-1 rounded-xl h-auto flex flex-nowrap border border-border/40 min-w-max gap-1">
                {showcaseData.map((project) => (
                  <TabsTrigger
                    key={project.id}
                    value={project.id}
                    className="rounded-lg text-xs sm:text-sm font-medium px-3.5 py-1.5 transition-colors data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm data-[state=active]:border data-[state=active]:border-border/60 text-muted-foreground hover:text-foreground"
                  >
                    {project.name}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {activeProject.url && (
              <Button asChild size="sm" variant="outline" className="self-start sm:self-auto text-xs border-border/60 shrink-0">
                <a href={activeProject.url} target="_blank" rel="noopener noreferrer">
                  <span>Visit Live Site</span>
                  <ExternalLink className="w-3.5 h-3.5 ml-1 text-primary" />
                </a>
              </Button>
            )}
          </div>

          {showcaseData.map((project) => (
            <TabsContent key={project.id} value={project.id} className="space-y-6 outline-none">
              <div
                className={
                  project.screens.length <= 2
                    ? "grid grid-cols-1 md:grid-cols-2 gap-6"
                    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                }
              >
                {project.screens.map((screen, idx) => (
                  <div
                    key={idx}
                    onClick={() =>
                      setSelectedImage({
                        src: screen.src,
                        caption: screen.caption,
                        projectName: project.name,
                        index: idx,
                        total: project.screens.length,
                      })
                    }
                    className="group cursor-pointer rounded-2xl border border-border/60 bg-card overflow-hidden hover:border-primary/50 transition-all duration-200 flex flex-col hover:shadow-xl"
                  >
                    {/* Screenshot Container with Custom Modern Cursor */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted/40 select-none">
                      <Pointer>
                        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-neutral-900/90 text-white dark:bg-white/95 dark:text-neutral-950 text-xs font-semibold shadow-2xl backdrop-blur-md border border-white/20 dark:border-black/20 ring-1 ring-black/10 dark:ring-white/10">
                          <Maximize2 className="size-3.5 text-primary stroke-[2.5]" />
                          <span>Inspect</span>
                        </div>
                      </Pointer>

                      <Image
                        src={screen.src}
                        alt={`${project.name} - ${screen.caption}`}
                        fill
                        className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>

                    {/* Clean caption footer */}
                    <div className="p-4 bg-card flex items-center justify-between border-t border-border/40">
                      <span className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                        {screen.caption}
                      </span>
                      <span className="text-[11px] font-mono text-muted-foreground/60">
                        0{idx + 1}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>

      {/* Lightbox Modal / Dialog for Full Screen Preview */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in-0 duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[92vh] flex flex-col bg-background/95 border border-border/80 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border/60 bg-muted/30">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {selectedImage.projectName} • {selectedImage.caption}
                </h4>
                <p className="text-[11px] text-muted-foreground">
                  Screenshot {selectedImage.index + 1} of {selectedImage.total}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={handlePrev}
                  className="rounded-full"
                  title="Previous Screenshot"
                >
                  <ChevronLeft className="size-4" />
                </Button>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={handleNext}
                  className="rounded-full"
                  title="Next Screenshot"
                >
                  <ChevronRight className="size-4" />
                </Button>
                <Button
                  size="icon-sm"
                  variant="ghost"
                  onClick={() => setSelectedImage(null)}
                  className="rounded-full ml-1"
                  title="Close Preview"
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>

            {/* Modal Image Viewport */}
            <div className="relative w-full h-[65vh] sm:h-[75vh] bg-black/90 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
              <Image
                src={selectedImage.src}
                alt={selectedImage.caption}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 95vw, 1200px"
                priority
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
