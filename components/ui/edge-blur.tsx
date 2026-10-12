"use client"

import { cn } from "@/lib/utils"

interface EdgeBlurProps {
  position?: "top" | "bottom"
  height?: number
  className?: string
  fixed?: boolean
}

export function EdgeBlur({
  position = "bottom",
  height = 80,
  className,
  fixed = true,
}: EdgeBlurProps) {
  const blurLayers = [1, 2, 3, 6, 12]
  const isTop = position === "top"

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none inset-x-0 isolate z-40 select-none",
        fixed ? "fixed" : "absolute",
        isTop ? "top-0" : "bottom-0",
        className
      )}
      style={{ height }}
    >
      {blurLayers.map((blur) => (
        <div
          key={blur}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${blur}px)`,
            WebkitBackdropFilter: `blur(${blur}px)`,
            maskImage: `linear-gradient(to ${isTop ? "bottom" : "top"}, black, transparent)`,
            WebkitMaskImage: `linear-gradient(to ${isTop ? "bottom" : "top"}, black, transparent)`,
          }}
        />
      ))}
    </div>
  )
}

// Convenience exports for specific positions
export function TopBlur({
  height = 80,
  className,
  fixed = true,
}: {
  height?: number
  className?: string
  fixed?: boolean
}) {
  return <EdgeBlur position="top" height={height} className={className} fixed={fixed} />
}

export function BottomBlur({
  height = 80,
  className,
  fixed = true,
}: {
  height?: number
  className?: string
  fixed?: boolean
}) {
  return <EdgeBlur position="bottom" height={height} className={className} fixed={fixed} />
}

