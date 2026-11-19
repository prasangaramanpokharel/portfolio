import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface SkillCategory {
  title: string
  iconSrc: string
  iconClassName?: string
  description: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: "Core Languages",
    iconSrc: "/icon/language.png",
    description: "Type-safe, concurrent, and high-throughput systems programming",
    skills: ["Go", "TypeScript", "Python", "Rust", "SQL", "Motoko", "HTML5/CSS3"],
  },
  {
    title: "Frameworks & Runtimes",
    iconSrc: "/icon/framework.png",
    iconClassName: "dark:invert",
    description: "Modern production web and high-performance API frameworks",
    skills: ["Next.js (App Router)", "React 19", "FastAPI", "Gin Framework", "Django", "Tailwind CSS v4", "Node.js"],
  },
  {
    title: "AI & Distributed Systems",
    iconSrc: "/icon/ai.png",
    description: "Applied generative AI, persistent embeddings, and real-time streams",
    skills: ["RAG Pipelines", "LLM Orchestration", "Vector Databases", "OpenAI & Together AI", "WebSockets", "SSE", "Background Workers"],
  },
  {
    title: "Databases & Storage",
    iconSrc: "/icon/database.png",
    description: "Relational, in-memory, and serverless distributed data storage",
    skills: ["PostgreSQL", "Redis", "Upstash", "Supabase", "MySQL", "Prisma / Drizzle", "Object Storage"],
  },
  {
    title: "Blockchain & Web3",
    iconSrc: "/icon/blockchain.png",
    iconClassName: "dark:invert",
    description: "Decentralized applications and smart canister infrastructure",
    skills: ["Internet Computer (ICP)", "Motoko Canisters", "Internet Identity", "Solana RPCs", "Smart Contracts", "Web3 Wallets"],
  },
  {
    title: "Cloud & Developer Tooling",
    iconSrc: "/icon/cloud.png",
    description: "Deployment, automation, containerization, and workflows",
    skills: ["Linux / POSIX", "Docker", "Git / GitLab CI", "Google Cloud", "Stripe & PayPal", "eSewa & Khalti", "Vercel"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            Technical Stack
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Core Competencies & Tooling
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base text-balance">
            Every technology is selected for reliability, developer ergonomics, and high execution speed in production.
          </p>
        </div>

        {/* Categories Grid with Custom PNG Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            return (
              <Card
                key={category.title}
                className="flex flex-col justify-between border-border/60 bg-card/60 backdrop-blur-md hover:border-primary/40 transition-[colors,box-shadow] duration-300 hover:shadow-lg hover:shadow-primary/5 group"
              >
                <CardHeader className="space-y-2.5 pb-0">
                  {/* Inline PNG Icon & Title */}
                  <div className="flex items-center gap-3">
                    <div className="size-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform overflow-hidden p-1.5 shadow-xs">
                      <Image
                        src={category.iconSrc}
                        alt={category.title}
                        width={24}
                        height={24}
                        className={cn("size-5 object-contain", category.iconClassName)}
                      />
                    </div>
                    <CardTitle className="text-lg font-bold tracking-tight text-foreground">
                      {category.title}
                    </CardTitle>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {category.description}
                  </p>
                </CardHeader>
                <CardContent className="mt-auto pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-[13px] font-medium text-foreground/90 dark:text-zinc-200 px-3 py-1 bg-muted/60 dark:bg-muted/40 hover:bg-muted border border-border/50"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
