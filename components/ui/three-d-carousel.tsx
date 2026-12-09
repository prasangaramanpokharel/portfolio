"use client"

import * as React from "react"
import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
  animate,
} from "motion/react"
import Image from "next/image"
import { ChevronLeftGlassIcon as ChevronLeft } from "@thesvg/ui-react/chevron-left"
import { ChevronRightGlassIcon as ChevronRight } from "@thesvg/ui-react/chevron-right"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { Maximize2GlassIcon as Maximize2 } from "@thesvg/ui-react/maximize-2"
import { XGlassIcon as X } from "@thesvg/ui-react/x"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

type UseMediaQueryOptions = {
  defaultValue?: boolean
  initializeWithValue?: boolean
}

const IS_SERVER = typeof window === "undefined"

export function useMediaQuery(
  query: string,
  {
    defaultValue = false,
    initializeWithValue = true,
  }: UseMediaQueryOptions = {}
): boolean {
  const getMatches = (q: string): boolean => {
    if (IS_SERVER) return defaultValue
    return window.matchMedia(q).matches
  }

  const [matches, setMatches] = useState<boolean>(() => {
    if (initializeWithValue) {
      return getMatches(query)
    }
    return defaultValue
  })

  const handleChange = () => {
    setMatches(getMatches(query))
  }

  useIsomorphicLayoutEffect(() => {
    const matchMedia = window.matchMedia(query)
    handleChange()

    matchMedia.addEventListener("change", handleChange)
    return () => {
      matchMedia.removeEventListener("change", handleChange)
    }
  }, [query])

  return matches
}

export interface ShowcaseItem {
  src: string
  title: string
  caption: string
  tag: string
  url?: string
}

export const defaultShowcaseCards: ShowcaseItem[] = [
  {
    src: "/showcase/icppay/auth.webp",
    title: "ICP Pay Wallet",
    caption: "Internet Identity Auth & Login",
    tag: "Motoko + Next.js",
    url: "https://icpay.app",
  },
  {
    src: "/showcase/icppay/main.webp",
    title: "ICP Pay Wallet",
    caption: "Wallet Dashboard & Balances",
    tag: "Web3 Infrastructure",
    url: "https://icpay.app",
  },
  {
    src: "/showcase/perai/1.webp",
    title: "Perai AI Platform",
    caption: "Multi-Model Studio",
    tag: "AI Fine-Tuning",
  },
  {
    src: "/showcase/perai/2.webp",
    title: "Perai AI Platform",
    caption: "Prompt Testing Playground",
    tag: "LLM Pipeline",
  },
  {
    src: "/showcase/perai/4.webp",
    title: "Perai AI Platform",
    caption: "Knowledge Vectors & RAG",
    tag: "Vector Search",
  },
  {
    src: "/showcase/icfalcon/image.webp",
    title: "ICFalcon Framework",
    caption: "Motoko Architecture & Tooling",
    tag: "Motoko Core",
    url: "https://github.com/icfalcon",
  },
  {
    src: "/showcase/icfalcon/packages/image.png",
    title: "ICFalcon Ecosystem",
    caption: "Package Manager & Registry",
    tag: "Smart Contracts",
    url: "https://github.com/icfalcon",
  },
  {
    src: "/showcase/nutrinexas/image.webp",
    title: "Nutri Nexas Store",
    caption: "High-Conversion Catalog",
    tag: "Next.js + E-Commerce",
    url: "https://nutrinexas-next.vercel.app/",
  },
  {
    src: "/showcase/nutrinexas/image copy.webp",
    title: "Nutri Nexas Store",
    caption: "Local eSewa & Khalti Checkout",
    tag: "Payments Gateway",
    url: "https://nutrinexas-next.vercel.app/",
  },
  {
    src: "/showcase/Phonesium/1.webp",
    title: "Phonesium Network",
    caption: "Crypto Trading Terminal",
    tag: "Trading System",
    url: "https://phonesium.com",
  },
  {
    src: "/showcase/Phonesium/2.webp",
    title: "Phonesium Network",
    caption: "Real-Time Order Book",
    tag: "Live Market Tickers",
    url: "https://phonesium.com",
  },
  {
    src: "/showcase/CompAi/1.webp",
    title: "CompAi Enterprise",
    caption: "Operations & Admin Dashboard",
    tag: "Enterprise Portal",
  },
  {
    src: "/showcase/CompAi/metallica/1.webp",
    title: "Metallica Steel",
    caption: "Industrial Distribution Catalog",
    tag: "Heavy Industry",
    url: "https://metallicasteel.com.np/",
  },
]

interface CarouselProps {
  items: ShowcaseItem[]
  handleClick: (item: ShowcaseItem, index: number) => void
  isCarouselActive: boolean
  rotation: ReturnType<typeof useMotionValue<number>>
}

const Carousel = memo(
  ({ items, handleClick, isCarouselActive, rotation }: CarouselProps) => {
    const isScreenSizeSm = useMediaQuery("(max-width: 640px)")
    const cylinderWidth = isScreenSizeSm ? 1300 : 2300
    const faceCount = items.length
    const faceWidth = cylinderWidth / faceCount
    const radius = cylinderWidth / (2 * Math.PI)
    const transform = useTransform(
      rotation,
      (value) => `rotate3d(0, 1, 0, ${value}deg)`
    )

    return (
      <div
        className="flex h-full items-center justify-center select-none"
        style={{
          perspective: "1000px",
          transformStyle: "preserve-3d",
          willChange: "transform",
        }}
      >
        <motion.div
          drag={isCarouselActive ? "x" : false}
          className="relative flex h-full origin-center cursor-grab justify-center active:cursor-grabbing"
          style={{
            transform,
            width: cylinderWidth,
            transformStyle: "preserve-3d",
          }}
          onDrag={(_, info) => {
            if (isCarouselActive) {
              rotation.set(rotation.get() + info.delta.x * 0.25)
            }
          }}
          onDragEnd={(_, info) => {
            if (isCarouselActive) {
              animate(rotation, rotation.get() + info.velocity.x * 0.08, {
                type: "spring",
                stiffness: 80,
                damping: 25,
                mass: 0.2,
              })
            }
          }}
        >
          {items.map((item, i) => (
            <motion.div
              key={`card-${item.src}-${i}`}
              className="absolute flex h-full origin-center items-center justify-center p-2"
              style={{
                width: `${faceWidth}px`,
                transform: `rotateY(${
                  i * (360 / faceCount)
                }deg) translateZ(${radius}px)`,
              }}
              onClick={() => handleClick(item, i)}
            >
              <div className="group/item relative w-full aspect-[16/10] overflow-hidden rounded-xl border border-border/80 bg-card/90 shadow-2xl backdrop-blur-md transition-[transform,colors,box-shadow] duration-300 hover:border-primary/80 hover:shadow-primary/20 hover:scale-105 cursor-pointer">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover object-top select-none pointer-events-none"
                />

                {/* Gradient overlay with caption */}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-2 text-left pointer-events-none">
                  <p className="text-[11px] font-bold text-white truncate leading-tight">
                    {item.title}
                  </p>
                  <p className="text-[9px] text-white/70 truncate">
                    {item.caption}
                  </p>
                </div>

                {/* Hover inspection badge */}
                <div className="absolute top-2 right-2 opacity-0 group-hover/item:opacity-100 transition-opacity duration-200">
                  <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-black/75 text-white text-[10px] backdrop-blur-sm border border-white/20">
                    <Maximize2 className="size-2.5 text-primary" />
                    <span>Zoom</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    )
  }
)

Carousel.displayName = "Carousel"

export interface ThreeDPhotoCarouselProps {
  cards?: (string | ShowcaseItem)[]
}

export function ThreeDPhotoCarousel({ cards }: ThreeDPhotoCarouselProps) {
  const [activeItem, setActiveItem] = useState<ShowcaseItem | null>(null)
  const [isCarouselActive, setIsCarouselActive] = useState(true)
  const rotation = useMotionValue(0)

  // Normalize cards input
  const items: ShowcaseItem[] = useMemo(() => {
    if (!cards || cards.length === 0) return defaultShowcaseCards
    return cards.map((c, idx) => {
      if (typeof c === "string") {
        return {
          src: c,
          title: `Showcase ${idx + 1}`,
          caption: "Project Screenshot",
          tag: "Preview",
        }
      }
      return c
    })
  }, [cards])

  const stepAngle = 360 / items.length

  const handleClick = (item: ShowcaseItem) => {
    setActiveItem(item)
    setIsCarouselActive(false)
  }

  const handleClose = () => {
    setActiveItem(null)
    setIsCarouselActive(true)
  }

  const handleRotateLeft = () => {
    animate(rotation, rotation.get() + stepAngle, {
      type: "spring",
      stiffness: 100,
      damping: 20,
    })
  }

  const handleRotateRight = () => {
    animate(rotation, rotation.get() - stepAngle, {
      type: "spring",
      stiffness: 100,
      damping: 20,
    })
  }

  return (
    <div className="relative w-full">
      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[90vh] flex flex-col bg-background/95 border border-border/80 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-border/60 bg-muted/30">
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <h4 className="text-sm sm:text-base font-bold text-foreground">
                      {activeItem.title}
                    </h4>
                    <Badge
                      variant="outline"
                      className="text-[10px] text-primary border-primary/30"
                    >
                      {activeItem.tag}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {activeItem.url && (
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="h-8 text-xs border-border/60 hover:border-primary/50"
                    >
                      <a
                        href={activeItem.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5"
                      >
                        <span>Visit Site</span>
                        <ExternalLink className="size-3 text-primary" />
                      </a>
                    </Button>
                  )}
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    onClick={handleClose}
                    className="rounded-full size-8"
                    title="Close Preview"
                  >
                    <X className="size-4" />
                  </Button>
                </div>
              </div>

              {/* Image Viewport */}
              <div className="relative w-full h-[55vh] sm:h-[65vh] bg-black/90 flex items-center justify-center p-2 sm:p-4 overflow-hidden">
                <Image
                  src={activeItem.src}
                  alt={activeItem.caption}
                  fill
                  unoptimized
                  className="object-contain p-2 sm:p-4 shadow-2xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Cylinder Viewport */}
      <div className="relative h-[480px] sm:h-[520px] w-full overflow-hidden">
        <Carousel
          items={items}
          handleClick={handleClick}
          isCarouselActive={isCarouselActive}
          rotation={rotation}
        />
      </div>

      {/* Interactive Controls & Hint */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 px-2">
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
          <span className="size-2 rounded-full bg-primary animate-pulse" />
          <span>Drag cylinder horizontally to spin • Click any screen to zoom</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRotateLeft}
            className="h-8 px-2.5 text-xs border-border/60 hover:bg-muted"
            title="Rotate Left"
          >
            <ChevronLeft className="size-3.5 mr-1" />
            <span>Prev</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRotateRight}
            className="h-8 px-2.5 text-xs border-border/60 hover:bg-muted"
            title="Rotate Right"
          >
            <span>Next</span>
            <ChevronRight className="size-3.5 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  )
}

export default ThreeDPhotoCarousel
