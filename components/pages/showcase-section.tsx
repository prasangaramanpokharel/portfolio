"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { ThreeDPhotoCarousel } from "@/components/ui/three-d-carousel"

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 md:py-28 border-t border-border/40 relative overflow-hidden bg-background">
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
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched. Drag or spin the 3D cylinder to browse projects, or click any preview to inspect in full resolution.
            </p>
          </div>
        </div>

        {/* 3D Photo Carousel Showcase (Seamless / Matching Background, No Card Container, No Outer Border) */}
        <div className="w-full max-w-6xl mx-auto">
          <ThreeDPhotoCarousel />
        </div>
      </div>
    </section>
  )
}
