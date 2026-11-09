"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LiniqoLiveFigure,
  LiniqoCiPipelineStages,
  LiniqoKubernetesClusterNodes,
  LiniqoDbStack,
  LiniqoLlmTokenStream,
} from "@/components/liniqo"
import { cn } from "@/lib/utils"

interface ArchitectureFigureTab {
  id: string
  slug: string
  title: string
  badge: string
  description: string
  stagePoints: string[]
}

const FIGURE_TABS: ArchitectureFigureTab[] = [
  {
    id: "deploy",
    slug: "code-to-deploy-scroll",
    title: "Code to Deploy Pipeline",
    badge: "Free Scroll Figure",
    description:
      "A complete delivery rail: the commit block rides from the dock through build and test arches into the server tower, lighting units as the page scrolls.",
    stagePoints: ["Git Commit Dock", "Build Stamp Arch", "Test Scan Sweep", "Cluster Activation"],
  },
  {
    id: "stack",
    slug: "exploded-stack-scroll",
    title: "Exploded Systems Stack",
    badge: "Free Scroll Figure",
    description:
      "An app screen deconstructed into isometric plates: window chrome, sidebar, data tables, and chart panels separate and illuminate as you scroll past.",
    stagePoints: ["Window Frame & Sidebar", "Reactive Chart Panels", "Component Tree", "Data Core"],
  },
  {
    id: "laptop",
    slug: "laptop-open-scroll",
    title: "Workstation & Developer Terminal",
    badge: "Free Scroll Figure",
    description:
      "High-precision laptop chassis opening its display lid on scroll, revealing the developer dashboard and telemetry graphs.",
    stagePoints: ["Precision Chassis", "Lid Unfold Angle", "Active Display", "Real-Time Telemetry"],
  },
  {
    id: "rocket",
    slug: "rocket-launch-scroll",
    title: "Production Flight & Release",
    badge: "Free Scroll Figure",
    description:
      "Zero-downtime release sequence: booster stage ignition and launch trajectory coordinated across distributed cloud regions.",
    stagePoints: ["Pre-flight Checks", "Stage Ignition", "Traffic Cutover", "Global Rollout"],
  },
  {
    id: "factory",
    slug: "factory-line-scroll",
    title: "Automated Build Factory",
    badge: "Free Scroll Figure",
    description:
      "Assembly line of continuous reconciliation, worker queues, and artifact packaging processing jobs in parallel.",
    stagePoints: ["Job Queue", "Worker Processing", "Binary Compiles", "Artifact Storage"],
  },
]

const COMPANION_ILLUSTRATIONS = [
  {
    title: "CI/CD Pipeline Stages",
    meta: "Automated Verification",
    desc: "Multi-stage automated test matrix, linting, and security gate pipeline running across every pull request.",
    component: LiniqoCiPipelineStages,
  },
  {
    title: "Kubernetes Cluster Mesh",
    meta: "Pod Orchestration",
    desc: "Fault-tolerant multi-node container distribution with auto-healing, load balancing, and zero-downtime rolling updates.",
    component: LiniqoKubernetesClusterNodes,
  },
  {
    title: "Distributed Data Stack",
    meta: "Lakebase Postgres & Cache",
    desc: "Persistent relational Postgres storage paired with in-memory Redis clusters for sub-millisecond query delivery.",
    component: LiniqoDbStack,
  },
  {
    title: "LLM Token Stream",
    meta: "Frontier AI Orchestration",
    desc: "Real-time SSE token delivery with vector embeddings, semantic cache, and structured JSON output guarantees.",
    component: LiniqoLlmTokenStream,
  },
]

export function PipelineSection() {
  const [activeTab, setActiveTab] = React.useState<ArchitectureFigureTab>(FIGURE_TABS[0])

  return (
    <section id="pipeline" className="py-16 md:py-24 border-t border-border/40 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Isometric Architecture
            </Badge>
            <Badge variant="secondary" className="text-xs font-mono">
              Liniqo Isometric Figures
            </Badge>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Interactive System &amp; Deployment Pipeline
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base text-balance leading-relaxed">
            Hairline isometric visuals and scroll-driven figures illustrating how code journeys from local commit to cloud clusters, distributed databases, and production release.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {FIGURE_TABS.map((tab) => {
            const isSelected = activeTab.id === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border cursor-pointer",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary shadow-xs"
                    : "bg-card/70 hover:bg-muted text-muted-foreground hover:text-foreground border-border/60"
                )}
              >
                {tab.title}
              </button>
            )
          })}
        </div>

        {/* Main Live Figure Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-border/60 bg-card/40 backdrop-blur-md p-6 sm:p-8 lg:p-10 shadow-xs">
          {/* Left: Interactive Live Figure Viewport */}
          <div className="lg:col-span-7 flex flex-col items-center justify-center relative">
            <div className="w-full max-w-xl relative">
              <LiniqoLiveFigure
                key={activeTab.slug}
                slug={activeTab.slug}
                theme="auto"
                accent="#3a57ff"
                interactiveControls={true}
                autoPlay={false}
                label={activeTab.title}
                className="w-full"
              />
            </div>
            <p className="text-[11px] font-mono text-muted-foreground/80 mt-2 text-center">
              Scroll the page or drag the slider above to explore the isometric motion
            </p>
          </div>

          {/* Right: Technical Explanation & Stage Milestones */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-primary text-xs font-mono">
                  {activeTab.slug}
                </Badge>
                <span className="text-xs text-muted-foreground font-mono">
                  {activeTab.badge}
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {activeTab.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {activeTab.description}
              </p>
            </div>

            {/* Pipeline Stage Points */}
            <div className="space-y-2.5 pt-2 border-t border-border/40">
              <span className="text-xs font-semibold text-foreground uppercase tracking-wider block">
                Execution Milestones
              </span>
              <div className="grid grid-cols-2 gap-2">
                {activeTab.stagePoints.map((point, idx) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 p-2.5 rounded-lg border border-border/50 bg-background/60 text-xs"
                  >
                    <span className="size-5 rounded-full bg-primary/10 text-primary font-mono font-bold flex items-center justify-center shrink-0 text-[11px]">
                      {idx + 1}
                    </span>
                    <span className="font-medium text-foreground/90 truncate">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Companion Hairline Isometric Component Grid */}
        <div className="space-y-4 pt-4">
          <div className="text-center space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-foreground">
              Production Architecture Primitives
            </h3>
            <p className="text-xs text-muted-foreground">
              Configurable isometric SVG components with dark mode reactivity and gentle line draw animations
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANION_ILLUSTRATIONS.map((item) => {
              const Comp = item.component
              return (
                <Card
                  key={item.title}
                  className="border-border/60 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-colors duration-200 group flex flex-col"
                >
                  <CardHeader className="pb-2 space-y-1">
                    <div className="w-full aspect-square max-w-[140px] mx-auto flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-200">
                      <Comp
                        theme="auto"
                        accent="#3a57ff"
                        animation="draw-float"
                        trigger="inView"
                        speed={1}
                        size="100%"
                      />
                    </div>
                    <span className="text-[11px] font-mono text-primary uppercase tracking-wide">
                      {item.meta}
                    </span>
                    <CardTitle className="text-sm font-bold text-foreground">
                      {item.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="mt-auto pt-0">
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
