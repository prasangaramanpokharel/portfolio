import { ExternalLink } from "lucide-react"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const packages = [
  {
    name: "create-icfalcon",
    ecosystem: "npm package",
    iconClass: "devicon-npm-original-wordmark colored text-xl",
    description: "Scaffolding CLI tool to initialize enterprise Internet Computer canisters, modular Motoko architectures, and decentralized backends.",
    tags: ["Motoko", "CLI", "Internet Computer", "npm"],
    url: "https://www.npmjs.com/package/create-icfalcon",
  },
  {
    name: "loopgoal",
    ecosystem: "npm package",
    iconClass: "devicon-npm-original-wordmark colored text-xl",
    description: "Autonomous development loop CLI protocol guiding agentic workflows through continuous, verifiable single-improvement iterations.",
    tags: ["AI Agent", "CLI", "Developer Tool", "npm"],
    url: "https://www.npmjs.com/package/loopgoal",
  },
  {
    name: "prasanga-init",
    ecosystem: "npm package",
    iconClass: "devicon-npm-original-wordmark colored text-xl",
    description: "Scaffolding CLI tool that bootstraps production-ready React Native components and clean folder architectures in a single command.",
    tags: ["React Native", "CLI", "Developer Tool"],
    url: "https://www.npmjs.com/package/prasanga-init",
  },
  {
    name: "icpay-bucket",
    ecosystem: "npm package",
    iconClass: "devicon-npm-original-wordmark colored text-xl",
    description: "Client library for managing decentralized file storage, bucket allocations, and blob uploads on the Internet Computer Protocol.",
    tags: ["Internet Computer", "Web3 Storage", "TypeScript"],
    url: "https://www.npmjs.com/package/icpay-bucket",
  },
  {
    name: "crypto-icons",
    ecosystem: "Open Source CDN",
    iconClass: "devicon-javascript-plain colored text-lg",
    description: "Lightweight, vector-perfect SVG icon set covering Bitcoin, Ethereum, and the complete catalog of Binance-traded crypto assets.",
    tags: ["SVG Icons", "CDN", "Cryptocurrency"],
    url: "https://gitlab.com/prasangapokharel/portfolio",
  },
  {
    name: "Khalti PHP SDK",
    ecosystem: "Packagist",
    iconClass: "devicon-php-plain colored text-xl",
    description: "Modern, type-safe PHP SDK for integrating the Khalti Payment Gateway Web Checkout (KPG-2) API into PHP and Laravel platforms.",
    tags: ["PHP", "Payments", "Packagist"],
    url: "https://packagist.org/packages/prasangapokharel/khalti-php-sdk",
  },
]

export function PackagesSection() {
  return (
    <section id="packages" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            Open Source
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Published Packages & Libraries
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            Tools, SDKs, and libraries published to npm, Packagist, and the open source community to accelerate developer productivity.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <Card
              key={pkg.name}
              className="flex flex-col justify-between border-border/60 bg-card/60 backdrop-blur-md hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5"
            >
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="size-9 rounded-xl bg-background/80 border border-border/60 shadow-xs flex items-center justify-center shrink-0">
                    <i className={pkg.iconClass} />
                  </div>
                  <Badge variant="secondary" className="text-[11px] font-mono">
                    {pkg.ecosystem}
                  </Badge>
                </div>
                <CardTitle className="text-lg font-bold font-mono text-foreground pt-1">
                  {pkg.name}
                </CardTitle>
                <CardDescription className="text-xs leading-relaxed text-muted-foreground">
                  {pkg.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0">
                <div className="flex flex-wrap gap-1.5">
                  {pkg.tags.map((tag) => (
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
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between text-xs text-muted-foreground hover:text-foreground hover:bg-accent/50"
                >
                  <a href={pkg.url} target="_blank" rel="noopener noreferrer">
                    <span>Inspect Package</span>
                    <ExternalLink className="w-3.5 h-3.5 text-primary" />
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
