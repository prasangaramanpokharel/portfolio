import Link from "next/link"
import { ArrowUpRight, ExternalLink, Sparkles } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface Project {
  title: string
  description: string
  tags: string[]
  link?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: "Nutri Nexas",
    description: "Full stack modern e-commerce storefront with native eSewa & Khalti payment integration, automated invoice generation, and custom inventory management.",
    tags: ["Next.js", "eSewa & Khalti", "TypeScript", "Tailwind CSS"],
    link: "https://nutrinexas-next.vercel.app/",
    featured: true,
  },
  {
    title: "ICPay",
    description: "Decentralized ICP wallet allowing users to transfer tokens using clean human-readable usernames instead of 64-character principals, authenticated via Internet Identity.",
    tags: ["Motoko", "Internet Computer", "Next.js", "Web3"],
    link: "https://ic-pay.vercel.app/",
    featured: true,
  },
  {
    title: "OpenSmm",
    description: "High-volume social media marketing platform backed by a concurrent Go REST API, PostgreSQL database, and responsive Next.js dashboard.",
    tags: ["Go", "Next.js", "PostgreSQL", "REST APIs"],
    link: "https://cheapestsmm.space",
    featured: true,
  },
  {
    title: "Phonesium Network",
    description: "Cryptocurrency trading and market analysis platform combining a Django service layer with a responsive Next.js frontend.",
    tags: ["Django", "Next.js", "Web3", "Python"],
    link: "https://phonesium.com",
    featured: true,
  },
  {
    title: "ICFalcon Framework",
    description: "Architectural Motoko framework for building production canisters on the Internet Computer with modular routing, state isolation, and clean design patterns.",
    tags: ["Motoko", "Internet Computer", "Clean Architecture"],
    link: "https://github.com/icfalcon",
    featured: true,
  },
  {
    title: "OpenTV Streaming",
    description: "Next.js streaming platform serving on-demand media and real-time live TV broadcasts across devices with low latency.",
    tags: ["Next.js", "Video Streaming", "Tailwind CSS"],
    link: "https://opentv.today",
  },
  {
    title: "Metallica Steel Industries",
    description: "Industrial product catalog and logistics lead portal for steel fabrication products serving all 77 districts of Nepal.",
    tags: ["Next.js", "Product Catalog", "SEO"],
    link: "https://metallicasteel.com.np/",
  },
  {
    title: "Routine of Sunsari",
    description: "Regional news and digital community platform built with Next.js delivering fast load times and optimized editorial workflows.",
    tags: ["Next.js", "React", "Full Stack"],
    link: "https://www.routineofsunsari.com/",
  },
  {
    title: "EduPartnerHub",
    description: "Modern student counseling and educational discovery portal built for seamless course matching and institution profiles.",
    tags: ["Next.js", "TypeScript", "UI/UX"],
    link: "https://www.edupartnerhub.com.np/",
  },
  {
    title: "Sukuna Secondary School",
    description: "Government secondary school institutional website with notice boards, staff directory, and student resources.",
    tags: ["Laravel", "Tailwind CSS", "CMS"],
    link: "https://sukunaschool.edu.np/",
  },
  {
    title: "Nepal Cyber Club",
    description: "Cybersecurity community platform featuring event registration, security research papers, and technical blogs.",
    tags: ["Community", "Frontend", "Security"],
    link: "https://www.nepalcyberclub.com",
  },
  {
    title: "Durga Structural",
    description: "Corporate site presenting structural engineering, civil drawings, and architectural consultancy services.",
    tags: ["Laravel", "Tailwind CSS", "Corporate"],
    link: "https://durgastructural.com.np/",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3 max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
              Portfolio
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Selected Work & Client Builds
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              A selection of web apps, platforms, and backend infrastructure built for production use.
            </p>
          </div>
          <Button asChild variant="outline" size="sm" className="self-start md:self-auto border-border/60">
            <Link href="/project">
              Have a project in mind? Let&apos;s talk
              <ArrowUpRight className="w-4 h-4 ml-1 text-primary" />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.title}
              className={`flex flex-col justify-between border-border/60 bg-card/60 backdrop-blur-md transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5 ${
                project.featured ? "ring-1 ring-primary/20" : ""
              }`}
            >
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg font-bold text-foreground">
                    {project.title}
                  </CardTitle>
                  {project.featured && (
                    <Badge variant="secondary" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                      Featured
                    </Badge>
                  )}
                </div>
                <CardDescription className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-[11px] font-normal border-border/50 bg-background/50"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="pt-2 border-t border-border/30">
                {project.link ? (
                  <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="w-full justify-between text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50"
                  >
                    <a href={project.link} target="_blank" rel="noopener noreferrer">
                      <span>Live Preview</span>
                      <ExternalLink className="w-3.5 h-3.5 text-primary" />
                    </a>
                  </Button>
                ) : (
                  <span className="text-xs text-muted-foreground/60 italic">Private client deployment</span>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
