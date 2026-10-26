"use client"

import * as React from "react"
import { Badge } from "@/components/ui/badge"
import { ThreeDPhotoCarousel } from "@/components/ui/three-d-carousel"
import { Marquee3D } from "@/components/ui/marquee-3d"
import { MotionHighlight, MotionHighlightItem } from "@/components/ui/motion-highlight"
import { Sparkles, Layers } from "lucide-react"

const showcaseScreenshots = [
  "/showcase/icppay/main.png",
  "/showcase/nutrinexas/image.png",
  "/showcase/perai/1.png",
  "/showcase/Phonesium/1.png",
  "/showcase/CompAi/1.png",
  "/showcase/nepalcyberclub/Nepal Cyber CLub.png",
  "/showcase/Resturant/6.png",
  "/showcase/sukuna/1.png",
  "/showcase/icfalcon/image.png",
  "/showcase/perai/2.png",
  "/showcase/Phonesium/2.png",
  "/showcase/CompAi/metallica/1.png",
  "/showcase/icppay/auth.png",
  "/showcase/nutrinexas/image copy.png",
  "/showcase/perai/3.png",
  "/showcase/Resturant/7.png",
]

export function ShowcaseSection() {
  const [viewMode, setViewMode] = React.useState<"cylinder" | "marquee">("cylinder")

  return (
    <section id="showcase" className="py-20 md:py-28 border-t border-border/40 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Screens &amp; UI
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Production Showcase Gallery
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched. Browse interactively via the 3D cylinder or explore the infinite 3D perspective wall.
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
                <button
                  type="button"
                  onClick={() => setViewMode("cylinder")}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    viewMode === "cylinder" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sparkles className="size-3.5 text-primary" />
                  <span>3D Cylinder</span>
                </button>
              </MotionHighlightItem>

              <MotionHighlightItem value="marquee" asChild>
                <button
                  type="button"
                  onClick={() => setViewMode("marquee")}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer ${
                    viewMode === "marquee" ? "text-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Layers className="size-3.5 text-primary" />
                  <span>3D Wall</span>
                </button>
              </MotionHighlightItem>
            </MotionHighlight>
          </div>
        </div>

        {/* Dynamic Display Area */}
        {viewMode === "cylinder" ? (
          <div className="w-full max-w-6xl mx-auto transition-all duration-300">
            <ThreeDPhotoCarousel />
          </div>
        ) : (
          <div className="w-full max-w-6xl mx-auto h-[550px] sm:h-[620px] rounded-3xl border border-border/50 bg-card/30 backdrop-blur-md overflow-hidden relative shadow-lg [mask-image:radial-gradient(ellipse_at_center,black_70%,transparent_100%)]">
            <Marquee3D
              images={showcaseScreenshots}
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
