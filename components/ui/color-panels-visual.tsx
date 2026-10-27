"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"

const ColorPanelsShader = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.ColorPanels),
  {
    ssr: false,
    loading: () => (
      <div className="w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] xl:w-[440px] xl:h-[440px] aspect-square rounded-full bg-muted/20 animate-pulse border border-border/30" />
    ),
  }
)

export interface ColorPanelsVisualProps {
  className?: string
  desktopClassName?: string
}

export function ColorPanelsVisual({
  className,
  desktopClassName,
}: ColorPanelsVisualProps) {
  return (
    <div
      className={cn(
        "relative flex items-center justify-center py-4",
        className
      )}
      data-slot="hero-colorpanels-visual"
    >
      {/* Soft ambient back-glow matching the shader circle */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
        <div className="w-[300px] sm:w-[380px] lg:w-[440px] xl:w-[460px] aspect-square rounded-full bg-gradient-to-tr from-[#ed40b3]/25 via-[#6ef7cc]/15 to-[#adfa1e]/20 blur-3xl opacity-75" />
      </div>

      {/* True Circular Lens Container matching image 1 */}
      <div
        className={cn(
          "relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] lg:w-[420px] lg:h-[420px] xl:w-[440px] xl:h-[440px] aspect-square flex items-center justify-center overflow-hidden rounded-full border border-border/60 bg-black/90 shadow-2xl backdrop-blur-sm ring-1 ring-white/10",
          desktopClassName
        )}
        data-slot="hero-colorpanels-desktop"
      >
        <ColorPanelsShader
          width={1000}
          height={1000}
          colors={["#ed40b3", "#6ef7cc", "#adfa1e", "#b054de"]}
          colorBack="#00000000"
          density={5.03}
          angle1={0.68}
          angle2={0.28}
          length={1.13}
          edges={true}
          blur={0.25}
          fadeIn={0.85}
          fadeOut={0.3}
          gradient={0.56}
          speed={4}
          scale={0.96}
          rotation={180}
        />
      </div>
    </div>
  )
}

export function ColorPanelsMobileVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 -bottom-16 -z-10 h-[280px] overflow-hidden lg:hidden opacity-30",
        className
      )}
      data-slot="hero-colorpanels-mobile"
    >
      <div className="from-background via-background/90 absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b to-transparent" />
      <ColorPanelsShader
        width={800}
        height={800}
        colors={["#ed40b3", "#6ef7cc", "#adfa1e", "#b054de"]}
        colorBack="#00000000"
        density={5.03}
        angle1={0.68}
        angle2={0.28}
        length={1.13}
        edges={true}
        blur={0.25}
        fadeIn={0.85}
        fadeOut={0.3}
        gradient={0.56}
        speed={4}
        scale={0.96}
        rotation={180}
      />
    </div>
  )
}
