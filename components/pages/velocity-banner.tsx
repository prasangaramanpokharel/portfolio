"use client"

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity"
import type { SiteSectionRecord, VelocitySectionData } from "@/lib/site-content"

interface MarqueeItem {
  iconClass: string
  label: string
}

// Exactly aligned with verified skills in Prasanga's official resume PDF:
// Languages & Backend: Go, Python, TypeScript, Rust, FastAPI, Next.js
// Data & Cloud: PostgreSQL, MySQL, Redis, Supabase, Tailwind CSS, GitLab CI
const techItems: MarqueeItem[] = [
  { iconClass: "devicon-go-plain colored", label: "Go (Golang)" },
  { iconClass: "devicon-nextjs-plain text-zinc-950 dark:text-white", label: "Next.js" },
  { iconClass: "devicon-python-plain colored", label: "Python" },
  { iconClass: "devicon-fastapi-plain colored", label: "FastAPI" },
  { iconClass: "devicon-typescript-plain colored", label: "TypeScript" },
  { iconClass: "devicon-postgresql-plain colored", label: "PostgreSQL" },
  { iconClass: "devicon-mysql-plain colored dark:text-sky-300", label: "MySQL" },
  { iconClass: "devicon-redis-plain colored", label: "Redis" },
  { iconClass: "devicon-supabase-plain colored", label: "Supabase" },
  { iconClass: "devicon-rust-plain text-zinc-900 dark:text-zinc-100", label: "Rust" },
  { iconClass: "devicon-tailwindcss-original colored", label: "Tailwind CSS" },
  { iconClass: "devicon-gitlab-plain colored", label: "GitLab CI" },
]

export function VelocityBanner({ section }: { section?: SiteSectionRecord<VelocitySectionData> }) {
  const items = section?.data?.items?.length ? section.data.items : techItems
  return (
    <div className="py-4 sm:py-4.5 overflow-hidden border-y border-border/40 bg-muted/15 backdrop-blur-xs select-none">
      <ScrollVelocityContainer>
        <ScrollVelocityRow baseVelocity={2.0} direction={1}>
          <div className="flex items-center gap-4 mx-2">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border/60 bg-card/60 backdrop-blur-md shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className="size-6 sm:size-6.5 rounded-full bg-background/80 border border-border/50 shadow-xs flex items-center justify-center shrink-0">
                  <i className={`${item.iconClass} text-sm sm:text-base`} />
                </div>
                <span className="text-xs sm:text-sm font-semibold tracking-tight text-foreground whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </div>
  )
}
