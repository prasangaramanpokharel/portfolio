"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ThreeDPhotoCarousel } from "@/components/ui/three-d-carousel"
import { Marquee3D } from "@/components/ui/marquee-3d"
import { MotionHighlight, MotionHighlightItem } from "@/components/ui/motion-highlight"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { LayersGlassIcon as Layers } from "@thesvg/ui-react/layers"
import type { SiteSectionRecord, ShowcaseSectionData } from "@/lib/site-content"

const showcaseScreenshots = [
  "/showcase/icppay/main.webp",
  "/showcase/nutrinexas/image.webp",
  "/showcase/perai/1.webp",
  "/showcase/Phonesium/1.webp",
  "/showcase/CompAi/1.webp",
  "/showcase/nepalcyberclub/Nepal Cyber CLub.webp",
  "/showcase/Resturant/6.webp",
  "/showcase/sukuna/1.webp",
  "/showcase/icfalcon/image.webp",
  "/showcase/perai/2.webp",
  "/showcase/Phonesium/2.webp",
  "/showcase/CompAi/metallica/1.webp",
  "/showcase/icppay/auth.webp",
  "/showcase/nutrinexas/image copy.webp",
  "/showcase/perai/3.webp",
  "/showcase/Resturant/7.webp",
]

export function ShowcaseSection({ section }: { section?: SiteSectionRecord<ShowcaseSectionData> }) {
  const [viewMode, setViewMode] = React.useState<"cylinder" | "marquee">("marquee")
  const screenshots = section?.data?.screenshots?.length ? section.data.screenshots : showcaseScreenshots
  const badge = section?.badge || "Screens & UI"
  const title = section?.title || "Production Showcase Gallery"
  const subtitle = section?.subtitle || "Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched. Browse interactively via the 3D cylinder or explore the infinite 3D perspective wall."

  return (
    <section id="showcase" className="py-20 md:py-28 border-t border-border/40 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              {badge}
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* View Mode Switcher with Motion Highlight */}
          <div className="flex items-center rounded-full border border-border/60 bg-muted/40 p-1 shadow-2xs self-start md:self-auto">
            <MotionHighlight
              value={viewMode}
              onValueChange={(val) => setViewMode(val as "cylinder" | "marquee")}
              highlightClassName="rounded-full bg-background shadow-xs border border-border/40"
              className="flex items-center gap-1"
            >
              <MotionHighlightItem value="cylinder" asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setViewMode("cylinder")}
                  className={`gap-1.5 rounded-full ${
                    viewMode === "cylinder" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sparkles className="size-3.5 text-primary" />
                  <span>3D Cylinder</span>
                </Button>
              </MotionHighlightItem>

              <MotionHighlightItem value="marquee" asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  onClick={() => setViewMode("marquee")}
                  className={`gap-1.5 rounded-full ${
                    viewMode === "marquee" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Layers className="size-3.5 text-primary" />
                  <span>3D Wall</span>
                </Button>
              </MotionHighlightItem>
            </MotionHighlight>
          </div>
        </div>

        {/* Dynamic Display Area */}
        {viewMode === "cylinder" ? (
          <div className="w-full max-w-6xl mx-auto transition-opacity duration-300">
            <ThreeDPhotoCarousel />
          </div>
        ) : (
          <div className="w-full max-w-6xl mx-auto h-[550px] sm:h-[620px] rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md overflow-hidden relative shadow-lg [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]">
            <Marquee3D
              images={screenshots}
              columns={4}
              duration={24}
              pauseOnHover={true}
              className="size-full"
            />
          </div>
        )}
      </div>
    </section>
  )
}
