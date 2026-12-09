"use client"

import * as React from "react"
import Link from "next/link"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import { TerminalGlassIcon as Terminal } from "@thesvg/ui-react/terminal"
import {
  DynamicContainer,
  DynamicDescription,
  DynamicIsland,
  DynamicIslandProvider,
  DynamicTitle,
  type SizePresets,
  useDynamicIslandSize,
} from "@/components/ui/dynamic-island"
import { Badge } from "@/components/ui/badge"

function DynamicIslandAction() {
  const { state: blobState, setSize } = useDynamicIslandSize()

  const blobStates: SizePresets[] = ["compact", "medium", "large"]

  const cycleBlobStates = () => {
    const currentIndex = blobStates.indexOf(blobState.size)
    const nextIndex = (currentIndex + 1) % blobStates.length
    setSize(blobStates[nextIndex])
  }

  // Compact Pill State (Default minimal floating status)
  const renderCompactState = () => (
    <DynamicContainer className="flex h-full w-full items-center justify-between px-3.5 select-none">
      <div className="flex items-center gap-2">
        <span className="relative flex size-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full size-2 bg-emerald-500"></span>
        </span>
        <span className="text-xs font-semibold text-white tracking-tight">Available for Work</span>
      </div>
      <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 font-mono">
        <span>Prasanga</span>
        <span className="text-zinc-600">•</span>
        <span className="text-primary text-[10px]">Tap to expand</span>
      </div>
    </DynamicContainer>
  )

  // Medium Pill State (Architecture headline)
  const renderMediumState = () => (
    <DynamicContainer className="flex h-full w-full items-center justify-between px-4 select-none">
      <div className="flex items-center gap-2.5">
        <div className="size-6 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center text-primary shrink-0">
          <Terminal className="size-3.5" />
        </div>
        <div className="text-left">
          <p className="text-xs font-bold text-white leading-none">Full Stack Architect</p>
          <p className="text-[10px] text-zinc-400 font-mono mt-0.5">Go • Next.js 16 • DeepSeek AI</p>
        </div>
      </div>
      <Badge variant="secondary" className="text-[10px] bg-white/10 text-white border-white/10 px-2 py-0.5">
        Q2 Openings
      </Badge>
    </DynamicContainer>
  )

  // Large Expanded State (Interactive CTA banner)
  const renderLargeState = () => (
    <DynamicContainer className="flex flex-col justify-between h-full w-full p-4 select-none text-left">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" />
          <DynamicTitle className="text-sm font-bold text-white tracking-tight">
            Consulting &amp; Enterprise Architecture
          </DynamicTitle>
        </div>
        <span className="text-[10px] text-zinc-400 font-mono">Status: Ready</span>
      </div>

      <DynamicDescription className="text-xs text-zinc-300 leading-relaxed">
        Building high-concurrency Go services, Next.js web applications, and autonomous agent systems.
      </DynamicDescription>

      <div className="flex items-center gap-2 pt-2 border-t border-white/10">
        <Link
          href="/project"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <span>Start a Project</span>
          <ArrowUpRight className="size-3" />
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-zinc-300 hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
          onClick={(e) => e.stopPropagation()}
        >
          <span>Read Tech Blog</span>
        </Link>
      </div>
    </DynamicContainer>
  )

  return (
    <div
      onClick={cycleBlobStates}
      className="inline-flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98]"
      title="Click to toggle Dynamic Island view"
    >
      <DynamicIsland id="portfolio-island">
        {blobState.size === "compact" && renderCompactState()}
        {blobState.size === "medium" && renderMediumState()}
        {blobState.size === "large" && renderLargeState()}
      </DynamicIsland>
    </div>
  )
}

export function PortfolioDynamicIsland() {
  return (
    <DynamicIslandProvider initialSize="compact">
      <DynamicIslandAction />
    </DynamicIslandProvider>
  )
}
