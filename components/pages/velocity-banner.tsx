"use client"

import { ScrollVelocityContainer, ScrollVelocityRow } from "@/components/ui/scroll-based-velocity"

interface MarqueeItem {
  iconClass: string
  label: string
  category?: string
}

const row1Items: MarqueeItem[] = [
  { iconClass: "devicon-go-plain", label: "Go Systems", category: "Backend" },
  { iconClass: "devicon-nextjs-plain", label: "Next.js 16", category: "Frontend" },
  { iconClass: "devicon-typescript-plain", label: "TypeScript", category: "Language" },
  { iconClass: "devicon-postgresql-plain", label: "PostgreSQL", category: "Database" },
  { iconClass: "devicon-docker-plain", label: "Docker", category: "DevOps" },
  { iconClass: "devicon-python-plain", label: "Python & FastAPI", category: "AI & APIs" },
  { iconClass: "devicon-redis-plain", label: "Redis Caching", category: "Store" },
  { iconClass: "devicon-linux-plain", label: "Linux Servers", category: "Infra" },
  { iconClass: "devicon-graphql-plain", label: "GraphQL", category: "API" },
]

const row2Items: MarqueeItem[] = [
  { iconClass: "devicon-react-original", label: "React 19", category: "UI" },
  { iconClass: "devicon-tailwindcss-original", label: "Tailwind CSS v4", category: "Design" },
  { iconClass: "devicon-gitlab-plain", label: "GitLab CI/CD", category: "VCS" },
  { iconClass: "devicon-nodejs-plain", label: "Node.js", category: "Runtime" },
  { iconClass: "devicon-nginx-original", label: "Nginx Gateway", category: "Proxy" },
  { iconClass: "devicon-bash-plain", label: "Shell Scripts", category: "Automation" },
  { iconClass: "devicon-mongodb-plain", label: "MongoDB", category: "NoSQL" },
  { iconClass: "devicon-git-plain", label: "Git Architecture", category: "Version" },
]

export function VelocityBanner() {
  return (
    <div className="py-6 overflow-hidden border-y border-border/40 bg-muted/20 backdrop-blur-xs select-none space-y-3">
      <ScrollVelocityContainer>
        {/* Row 1 */}
        <ScrollVelocityRow baseVelocity={2.2} direction={1}>
          <div className="flex items-center gap-4 mx-2">
            {row1Items.map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border/60 bg-card/70 backdrop-blur-md shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className="size-6 sm:size-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <i className={`${item.iconClass} text-sm sm:text-base text-primary`} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs sm:text-sm font-semibold tracking-tight text-foreground whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollVelocityRow>

        {/* Row 2 */}
        <ScrollVelocityRow baseVelocity={2.2} direction={-1}>
          <div className="flex items-center gap-4 mx-2">
            {row2Items.map((item, idx) => (
              <div
                key={idx}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border/60 bg-card/70 backdrop-blur-md shadow-xs hover:border-primary/40 transition-colors"
              >
                <div className="size-6 sm:size-7 rounded-full bg-secondary/80 border border-border/50 flex items-center justify-center shrink-0">
                  <i className={`${item.iconClass} text-sm sm:text-base text-foreground/80`} />
                </div>
                <div className="flex flex-col text-left">
                  <span className="text-xs sm:text-sm font-semibold tracking-tight text-muted-foreground hover:text-foreground whitespace-nowrap transition-colors">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollVelocityRow>
      </ScrollVelocityContainer>
    </div>
  )
}
