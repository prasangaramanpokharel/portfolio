"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

export interface AnnouncementProps extends React.ComponentProps<"div"> {
  asChild?: boolean
}

export function Announcement({ className, asChild = false, children, ...props }: AnnouncementProps) {
  if (asChild && React.isValidElement(children)) {
    const child = children as React.ReactElement<{ className?: string }>
    return React.cloneElement(child, {
      className: cn(
        "group/announcement inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 p-1 pr-3 text-xs text-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-secondary/90 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
        child.props?.className
      ),
      ...props,
    })
  }

  return (
    <div
      role="status"
      data-slot="announcement"
      className={cn(
        "group/announcement inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/60 p-1 pr-3 text-xs text-foreground transition-colors duration-200 hover:border-primary/40 hover:bg-secondary/90 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function AnnouncementTitle({ className, children, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="announcement-title"
      className={cn("truncate font-medium text-foreground/90 group-hover/announcement:text-foreground transition-colors", className)}
      {...props}
    >
      {children}
    </span>
  )
}
