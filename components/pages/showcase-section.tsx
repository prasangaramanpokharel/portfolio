"use client"

import * as React from "react"
import Image from "next/image"
import { ExternalLink, Layers, ChevronRight, ChevronLeft } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"

interface ShowcaseProject {
  id: string
  name: string
  subtitle: string
  tech: string
  url?: string
  screens: { src: string; caption: string }[]
}

const showcaseData: ShowcaseProject[] = [
  {
    id: "icppay",
    name: "ICP Pay Wallet",
    subtitle: "Username-based token transfers on the Internet Computer with Internet Identity",
    tech: "Motoko + Next.js",
    url: "https://ic-pay.vercel.app/",
    screens: [
      { src: "/showcase/icppay/image.png", caption: "Wallet Dashboard" },
      { src: "/showcase/icppay/image%20copy.png", caption: "Token Transfer Flow" },
      { src: "/showcase/icppay/image%20copy%202.png", caption: "Ledger History" },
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
              Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched.
            </p>
          </div>
        </div>

        {/* Tabs for Showcase */}
        <Tabs defaultValue="icppay" value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <div className="overflow-x-auto pb-2 scrollbar-none">
            <TabsList className="bg-muted/60 p-1 rounded-xl h-auto flex flex-nowrap border border-border/40 min-w-max">
              {showcaseData.map((project) => (
                <TabsTrigger
                  key={project.id}
                  value={project.id}
                  className="rounded-lg text-xs sm:text-sm font-medium px-4 py-2 transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm"
                >
                  {project.name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {showcaseData.map((project) => (
            <TabsContent key={project.id} value={project.id} className="space-y-6 animate-in fade-in-50 duration-300">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-card/60 border border-border/50 backdrop-blur-md">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-foreground">{project.name}</h3>
                    <Badge variant="secondary" className="text-xs bg-primary/10 text-primary border-primary/20">
                      {project.tech}
                    </Badge>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">{project.subtitle}</p>
                </div>

                {project.url && (
                  <Button asChild size="sm" variant="outline" className="self-start sm:self-auto text-xs border-border/60">
                    <a href={project.url} target="_blank" rel="noopener noreferrer">
                      <span>Visit Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5 ml-1 text-primary" />
                    </a>
                  </Button>
                )}
              </div>

              {/* Screens Grid / Horizontal Scroll */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {project.screens.map((screen, idx) => (
                  <Card
                    key={idx}
                    className="overflow-hidden border-border/60 bg-card/60 backdrop-blur-md group hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
                      <Image
                        src={screen.src}
                        alt={`${project.name} - ${screen.caption}`}
                        fill
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                    </div>
                    <CardHeader className="p-3 bg-card/80">
                      <CardTitle className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors flex items-center justify-between">
                        <span>{screen.caption}</span>
                        <span className="text-[10px] text-muted-foreground/60 font-mono">0{idx + 1}</span>
                      </CardTitle>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  )
}
