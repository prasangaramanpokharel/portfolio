import { Code, Layers, Cpu, Database, Cloud, Sparkles, Terminal } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillIconMap: Record<string, string> = {
  Go: "devicon-go-plain",
  TypeScript: "devicon-typescript-plain",
  Python: "devicon-python-plain",
  Rust: "devicon-rust-plain",
  "HTML5/CSS3": "devicon-html5-plain",
  "Next.js (App Router)": "devicon-nextjs-plain",
  "React 19": "devicon-react-original",
  FastAPI: "devicon-fastapi-plain",
  Django: "devicon-django-plain",
  "Tailwind CSS v4": "devicon-tailwindcss-original",
  "Node.js": "devicon-nodejs-plain",
  PostgreSQL: "devicon-postgresql-plain",
  Redis: "devicon-redis-plain",
  MySQL: "devicon-mysql-plain",
  "Linux / POSIX": "devicon-linux-plain",
  Docker: "devicon-docker-plain",
  "Git / GitLab CI": "devicon-gitlab-plain",
  "Google Cloud": "devicon-googlecloud-plain",
}

const skillCategories = [
  {
    title: "Core Languages",
    icon: Code,
    description: "Type-safe, concurrent, and high-throughput systems programming",
    skills: ["Go", "TypeScript", "Python", "Rust", "SQL (PostgreSQL/MySQL)", "Motoko", "HTML5/CSS3"],
  },
  {
    title: "Frameworks & Runtimes",
    icon: Layers,
    description: "Modern production web and API frameworks",
    skills: ["Next.js (App Router)", "React 19", "FastAPI", "Gin (Go)", "Django", "Tailwind CSS v4", "Node.js"],
  },
  {
    title: "AI & Distributed Systems",
    icon: Sparkles,
    description: "Applied generative AI, embeddings, and real-time streams",
    skills: ["RAG Pipelines", "LLM Orchestration", "Vector Databases", "OpenAI & Together AI", "WebSockets", "SSE", "Background Workers"],
  },
  {
    title: "Databases & Storage",
    icon: Database,
    description: "Relational, in-memory, and serverless data storage",
    skills: ["PostgreSQL", "Redis", "Upstash", "Supabase", "MySQL", "Prisma / Drizzle", "Object Storage"],
  },
  {
    title: "Blockchain & Web3",
    icon: Cpu,
    description: "Decentralized applications and smart canister infrastructure",
    skills: ["Internet Computer (ICP)", "Motoko Canisters", "Internet Identity", "Solana RPCs", "Smart Contracts", "Web3 Wallets"],
  },
  {
    title: "Cloud & Developer Tooling",
    icon: Terminal,
    description: "Deployment, automation, containerization, and workflows",
    skills: ["Linux / POSIX", "Docker", "Git / GitLab CI", "Google Cloud", "Stripe & PayPal", "eSewa & Khalti", "Vercel"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            Technical Stack
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Core Competencies & Tooling
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Every technology is selected for reliability, developer ergonomics, and high execution speed in production.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => {
            const Icon = category.icon
            return (
              <Card
                key={category.title}
                className="group border-border/60 bg-card/60 backdrop-blur-md hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                <CardHeader className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <CardTitle className="text-lg font-bold">{category.title}</CardTitle>
                  <CardDescription className="text-xs leading-relaxed">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => {
                      const devicon = skillIconMap[skill]
                      return (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs font-normal bg-accent/60 hover:bg-accent border border-border/40 inline-flex items-center"
                        >
                          {devicon && <i className={`${devicon} mr-1.5 text-xs text-primary shrink-0`} />}
                          <span>{skill}</span>
                        </Badge>
                      )
                    })}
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
