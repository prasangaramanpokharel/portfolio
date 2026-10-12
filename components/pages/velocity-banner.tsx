"use client"

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity"

interface MarqueeItem {
  iconClass: string
  label: string
}

const techItems: MarqueeItem[] = [
  { iconClass: "devicon-go-plain colored", label: "Go Systems" },
  { iconClass: "devicon-nextjs-plain text-foreground", label: "Next.js 16" },
  { iconClass: "devicon-typescript-plain colored", label: "TypeScript" },
  { iconClass: "devicon-postgresql-plain colored", label: "PostgreSQL" },
  { iconClass: "devicon-docker-plain colored", label: "Docker" },
  { iconClass: "devicon-python-plain colored", label: "Python & FastAPI" },
  { iconClass: "devicon-redis-plain colored", label: "Redis" },
  { iconClass: "devicon-react-original colored", label: "React 19" },
  { iconClass: "devicon-tailwindcss-original colored", label: "Tailwind CSS" },
  { iconClass: "devicon-gitlab-plain colored", label: "GitLab CI/CD" },
  { iconClass: "devicon-linux-plain text-foreground", label: "Linux" },
  { iconClass: "devicon-graphql-plain colored", label: "GraphQL" },
  { iconClass: "devicon-nodejs-plain colored", label: "Node.js" },
]

export function VelocityBanner() {
  return (
    <div className="py-4 sm:py-4.5 overflow-hidden border-y border-border/40 bg-muted/15 backdrop-blur-xs select-none">
      <ScrollVelocityContainer>
        <ScrollVelocityRow baseVelocity={2.0} direction={1}>
          <div className="flex items-center gap-4 mx-2">
            {techItems.map((item, idx) => (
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
