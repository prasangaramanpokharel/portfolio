import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { Badge } from "@/components/ui/badge"
import {
  CutoutCard,
  CutoutCardAction,
  CutoutCardContent,
  CutoutCardFooter,
  CutoutCardPin,
  CutoutCorner,
  cutoutCardSurfaceClassName,
} from "@/components/ui/cutout-card"
import type { SiteSectionRecord, PackagesSectionData } from "@/lib/site-content"

const packages = [
  {
    name: "skillfullstack",
    ecosystem: "npm package",
    iconClass: "devicon-npm-original-wordmark colored text-xl",
    description: "Production AI Agent Skills Registry & CLI standard. Equips Claude Code, Cursor, and Antigravity with 25+ verified skills, 400+ offline docs, and native slash commands.",
    tags: ["AI Agent Skills", "CLI", "Next.js 16", "npm"],
    url: "/skillfullstack",
  },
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

export function PackagesSection({ section }: { section?: SiteSectionRecord<PackagesSectionData> }) {
  const items = section?.data?.items?.length ? section.data.items : packages
  const badge = section?.badge || "Open Source"
  const title = section?.title || "Published Packages & Libraries"
  const subtitle = section?.subtitle || "Tools, SDKs, and libraries published to npm, Packagist, and the open source community to accelerate developer productivity."

  return (
    <section id="packages" className="py-20 md:py-28 border-t border-border/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-xs">
            {badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            {title}
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Packages Grid using CutoutCard */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((pkg) => (
            <div key={pkg.name} className="relative flex flex-col h-full">
              <CutoutCard
                className={`${cutoutCardSurfaceClassName} flex flex-col justify-between h-full p-6 relative border-border/60 bg-card/60 backdrop-blur-md hover:border-primary/40`}
              >
                {/* Top-Right Cutout Pin with corner masks */}
                <CutoutCardPin className="bg-secondary text-secondary-foreground shadow-foreground/10 ring-border/30 top-0 right-0 rounded-bl-[16px] px-3.5 py-1 text-[11px] font-mono shadow-xs ring-1 z-10">
                  {pkg.ecosystem}
                  <CutoutCorner className="text-secondary absolute top-0 -left-[23px] -rotate-90" size={24} />
                  <CutoutCorner className="text-secondary absolute right-0 -bottom-[23px] -rotate-90" size={24} />
                </CutoutCardPin>

                {/* Card Content */}
                <CutoutCardContent className="p-0 flex flex-col flex-1 justify-between">
                  <div>
                    {/* Ecosystem Icon */}
                    <div className="size-10 rounded-2xl bg-background/80 border border-border/60 shadow-xs flex items-center justify-center shrink-0 mb-4">
                      <i className={pkg.iconClass} />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold font-mono tracking-tight text-foreground mb-2 group-hover/cutout:text-primary transition-colors">
                      {pkg.name}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground mb-4 line-clamp-3">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2 mb-4">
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
                </CutoutCardContent>

                {/* Footer Bar */}
                <CutoutCardFooter className="p-0 pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground mt-auto">
                  <span className="text-[11px] text-muted-foreground/80 font-mono">
                    Open Source
                  </span>

                  <a
                    href={pkg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-primary hover:underline text-xs font-semibold"
                  >
                    <span>Inspect Package</span>
                    <ExternalLink className="size-3.5" />
                  </a>
                </CutoutCardFooter>

                {/* Interactive Smooth Spring Cutout Action on Hover */}
                <CutoutCardAction className="right-4 bottom-3 z-20">
                  <a
                    href={pkg.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-primary text-primary-foreground rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-md transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] flex items-center gap-1.5 hover:opacity-95"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="size-3" />
                  </a>
                </CutoutCardAction>
              </CutoutCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
