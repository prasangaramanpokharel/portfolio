"use client"

import * as React from "react"
import { PlayGlassIcon as Play } from "@thesvg/ui-react/play"
import { PauseGlassIcon as Pause } from "@thesvg/ui-react/pause"
import { RotateCcwGlassIcon as RotateCcw } from "@thesvg/ui-react/rotate-ccw"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

declare global {
  interface Window {
    LiniqoLive?: {
      api: string
      def: (slug: string, d: unknown) => void
      load: (slug: string, src?: unknown) => Promise<unknown>
      mount: (
        el: HTMLElement,
        d: unknown,
        options?: {
          accent?: string
          line?: string
          bg?: string
          theme?: string
          scroll?: string
          intensity?: number
          onRead?: (text: string) => void
        }
      ) => {
        set: (val: number) => void
        paint: (opts: Record<string, unknown>) => void
        play: (on: boolean) => boolean
        scroll: (p: number) => void
        isScroll: boolean
        destroy: () => void
      }
      at: (range: unknown, i: number) => unknown
      scan: (root?: HTMLElement | Document) => void
      base: string
    }
  }
}

// Global script loader so embed.js is only loaded once
let embedPromise: Promise<void> | null = null
function loadLiniqoEmbed(): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve()
  if (window.LiniqoLive) return Promise.resolve()
  if (!embedPromise) {
    embedPromise = new Promise<void>((resolve, reject) => {
      const existing = document.querySelector('script[src*="liniqo.com/live/embed.js"]')
      if (existing) {
        if (window.LiniqoLive) return resolve()
        existing.addEventListener("load", () => resolve())
        existing.addEventListener("error", reject)
        return
      }
      const s = document.createElement("script")
      s.src = "https://liniqo.com/live/embed.js"
      s.async = true
      s.onload = () => resolve()
      s.onerror = (err) => {
        embedPromise = null
        reject(err)
      }
      document.head.appendChild(s)
    })
  }
  return embedPromise
}

export interface LiniqoLiveFigureProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The id of the free live or scroll figure, e.g. "code-to-deploy-scroll", "exploded-stack-scroll", "laptop-open-scroll", "rocket-launch-scroll", "ai-chip", "agent-planner-steps" */
  slug: string
  /** Accent colour, e.g. "#3a57ff" or any CSS color */
  accent?: string
  /** Line colour override */
  line?: string
  /** Background color override (default transparent) */
  bg?: string
  /** Theme palette: "auto" | "light" | "dark" */
  theme?: "auto" | "light" | "dark"
  /** Whether to show interactive play / scrub controls */
  interactiveControls?: boolean
  /** Whether to automatically start sweep animation when in view */
  autoPlay?: boolean
  /** Custom label for accessibility */
  label?: string
}

export function LiniqoLiveFigure({
  slug,
  accent = "#3a57ff",
  line,
  bg = "transparent",
  theme = "auto",
  interactiveControls = false,
  autoPlay = false,
  label,
  className,
  ...rest
}: LiniqoLiveFigureProps) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const handleRef = React.useRef<{
    set: (val: number) => void
    paint: (opts: Record<string, unknown>) => void
    play: (on: boolean) => boolean
    scroll: (p: number) => void
    isScroll: boolean
    destroy: () => void
  } | null>(null)
  const [isPlaying, setIsPlaying] = React.useState(autoPlay)
  const [readout, setReadout] = React.useState<string>("rest")
  const [progress, setProgress] = React.useState<number>(0.5)
  const [isLoaded, setIsLoaded] = React.useState(false)

  React.useEffect(() => {
    let unmounted = false

    async function initFigure() {
      try {
        await loadLiniqoEmbed()
        if (unmounted || !containerRef.current || !window.LiniqoLive) return

        const figData = await window.LiniqoLive.load(slug)
        if (unmounted || !containerRef.current) return

        // Clean up previous instance
        if (handleRef.current) {
          handleRef.current.destroy()
          handleRef.current = null
        }

        const handle = window.LiniqoLive.mount(containerRef.current, figData, {
          accent,
          line,
          bg,
          theme,
          intensity: progress,
          onRead: (t) => {
            if (!unmounted) setReadout(t)
          },
        })

        handleRef.current = handle
        setIsLoaded(true)

        if (autoPlay && handle) {
          handle.play(true)
          setIsPlaying(true)
        }
      } catch (err) {
        console.warn("[LiniqoLiveFigure] mount failed:", slug, err)
      }
    }

    initFigure()

    return () => {
      unmounted = true
      if (handleRef.current) {
        handleRef.current.destroy()
        handleRef.current = null
      }
    }
  }, [slug, accent, line, bg, theme, autoPlay, progress])

  const togglePlay = () => {
    if (!handleRef.current) return
    const nextState = !isPlaying
    handleRef.current.play(nextState)
    setIsPlaying(nextState)
  }

  const resetFigure = () => {
    setProgress(0)
    if (handleRef.current) {
      if (isPlaying) {
        handleRef.current.play(false)
        setIsPlaying(false)
      }
      if (handleRef.current.isScroll) {
        handleRef.current.scroll(0)
      } else {
        handleRef.current.set(0)
      }
    }
  }

  return (
    <div className={cn("relative flex flex-col items-center group/liniqo", className)} {...rest}>
      {/* Figure Canvas Container */}
      <div
        ref={containerRef}
        role="img"
        aria-label={label || slug}
        className={cn(
          "w-full aspect-[400/320] flex items-center justify-center overflow-hidden transition-opacity duration-300",
          !isLoaded && "opacity-0"
        )}
      />

      {/* Floating State Badge */}
      {readout && readout !== "rest" && (
        <div className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-mono bg-background/80 border border-border/60 text-muted-foreground backdrop-blur-xs shadow-xs pointer-events-none">
          {readout}
        </div>
      )}

      {/* Optional Interactive Controls bar */}
      {interactiveControls && isLoaded && (
        <div className="w-full max-w-sm mt-3 px-3 py-2 rounded-xl border border-border/60 bg-card/60 backdrop-blur-md shadow-xs flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={togglePlay}
            className="text-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label={isPlaying ? "Pause animation" : "Play animation"}
          >
            {isPlaying ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={resetFigure}
            className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            aria-label="Reset figure"
          >
            <RotateCcw className="size-3" />
          </Button>

          <div className="flex-1 px-1 flex items-center">
            <Slider
              min={0}
              max={1}
              step={0.01}
              value={progress}
              onValueChange={(val) => {
                const num = Array.isArray(val) ? val[0] : (val as number)
                setProgress(num)
                if (handleRef.current) {
                  if (isPlaying) {
                    handleRef.current.play(false)
                    setIsPlaying(false)
                  }
                  if (handleRef.current.isScroll) {
                    handleRef.current.scroll(num)
                  } else {
                    handleRef.current.set(num)
                  }
                }
              }}
              className="w-full cursor-pointer"
              aria-label="Scrub figure animation"
            />
          </div>

          <span className="text-[10px] font-mono text-muted-foreground w-8 text-right select-none">
            {Math.round(progress * 100)}%
          </span>
        </div>
      )}
    </div>
  )
}
