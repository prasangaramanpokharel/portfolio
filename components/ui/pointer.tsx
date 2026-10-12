"use client"

import * as React from "react"
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "motion/react"
import { cn } from "@/lib/utils"

export interface PointerProps extends HTMLMotionProps<"div"> {
  children?: React.ReactNode
  /** Enable buttery spring smoothing on cursor movement */
  spring?: boolean
}

/**
 * A custom pointer component that displays an animated cursor.
 * Mount inside any container to enable a fluid custom cursor when hovering.
 */
export function Pointer({
  className,
  style,
  children,
  spring = true,
  ...props
}: PointerProps): React.ReactNode {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 28, stiffness: 350, mass: 0.15 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const x = spring ? springX : mouseX
  const y = spring ? springY : mouseY

  const [isActive, setIsActive] = React.useState<boolean>(false)
  const containerRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    // Only enable on pointer devices that support hover
    if (typeof window === "undefined" || !window.matchMedia("(hover: hover)").matches) {
      return
    }

    const parentElement = containerRef.current?.parentElement ?? null
    if (!parentElement) return

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsActive(true)
    }

    const handleMouseEnter = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setIsActive(true)
    }

    const handleMouseLeave = () => {
      setIsActive(false)
    }

    parentElement.style.cursor = "none"
    parentElement.addEventListener("mousemove", handleMouseMove)
    parentElement.addEventListener("mouseenter", handleMouseEnter)
    parentElement.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      parentElement.style.cursor = ""
      parentElement.removeEventListener("mousemove", handleMouseMove)
      parentElement.removeEventListener("mouseenter", handleMouseEnter)
      parentElement.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [mouseX, mouseY])

  return (
    <>
      <div ref={containerRef} className="hidden" aria-hidden="true" />
      <AnimatePresence>
        {isActive && (
          <motion.div
            className={cn(
              "pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 select-none will-change-transform",
              className
            )}
            style={{
              top: y,
              left: x,
              ...style,
            }}
            initial={{
              scale: 0.5,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.5,
              opacity: 0,
            }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 400,
            }}
            {...props}
          >
            {children || (
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="1"
                viewBox="0 0 16 16"
                height="22"
                width="22"
                xmlns="http://www.w3.org/2000/svg"
                className="rotate-[-70deg] stroke-white text-black drop-shadow-md"
              >
                <path d="M14.082 2.182a.5.5 0 0 1 .103.557L8.528 15.467a.5.5 0 0 1-.917-.007L5.57 10.694.803 8.652a.5.5 0 0 1-.006-.916l12.728-5.657a.5.5 0 0 1 .556.103z" />
              </svg>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
