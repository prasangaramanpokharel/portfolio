import { type ComponentPropsWithoutRef } from "react"
import { cn } from "@/lib/utils"

export interface AnimatedGradientTextProps extends ComponentPropsWithoutRef<"span"> {
  speed?: number
  colorFrom?: string
  colorTo?: string
}

export function AnimatedGradientText({
  children,
  className,
  speed = 1,
  colorFrom,
  colorTo,
  style,
  ...props
}: AnimatedGradientTextProps) {
  return (
    <span
      style={
        {
          "--bg-size": `${speed * 300}%`,
          ...(colorFrom ? { "--color-from": colorFrom } : {}),
          ...(colorTo ? { "--color-to": colorTo } : {}),
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "animate-gradient inline bg-gradient-to-r from-amber-700 via-purple-700 to-amber-700 dark:from-[#ffaa40] dark:via-[#b875ff] dark:to-[#ffaa40] bg-[length:var(--bg-size)_100%] bg-clip-text text-transparent font-medium",
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
