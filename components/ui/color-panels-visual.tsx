"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"

const ColorPanelsShader = dynamic(
  () => import("@paper-design/shaders-react").then((mod) => mod.ColorPanels),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full rounded-full bg-muted/20 animate-pulse border border-border/30" />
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
        "relative w-full h-[320px] sm:h-[380px] lg:h-[420px] xl:h-[460px] flex items-center justify-center",
        className
      )}
      data-slot="hero-colorpanels-visual"
    >
      {/* Soft ambient back-glow matching the shader palette */}
      <div className="absolute inset-0 -z-10 flex items-center justify-center pointer-events-none">
        <div className="w-3/4 h-3/4 rounded-full bg-gradient-to-tr from-[#ed40b3]/20 via-[#6ef7cc]/15 to-[#adfa1e]/20 blur-3xl opacity-70" />
      </div>

      <div
        className={cn(
          "relative w-full h-full flex items-center justify-center overflow-hidden rounded-full border border-border/40 bg-card/20 shadow-2xl backdrop-blur-xs",
          desktopClassName
        )}
        data-slot="hero-colorpanels-desktop"
      >
        <ColorPanelsShader
          width={1280}
          height={720}
          colors={["#ed40b3", "#6ef7cc", "#adfa1e", "#b054de"]}
          colorBack="#ffffff00"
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
        "pointer-events-none absolute inset-x-0 -bottom-16 -z-10 h-[280px] overflow-hidden lg:hidden opacity-40",
        className
      )}
      data-slot="hero-colorpanels-mobile"
    >
      <div className="from-background via-background/90 absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b to-transparent" />
      <ColorPanelsShader
        colors={["#ed40b3", "#6ef7cc", "#adfa1e", "#b054de"]}
        colorBack="#ffffff00"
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
