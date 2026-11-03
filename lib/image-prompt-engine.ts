import fs from "fs"
import path from "path"

/**
 * Editorial Image Prompt Engineering Engine
 * 
 * Generates formal, consistent, high-end editorial tech cover prompts.
 * Automatically identifies company/framework brands (Binance, Next.js, Go, Kubernetes, etc.),
 * integrates their official emblem and corporate color palette, and enforces a clean, uncluttered layout.
 * When no brand is present, dynamically derives a sophisticated architectural motif from category & keywords.
 */

export interface BrandConfig {
  name: string
  emblem: string
  colors: string
  accent: string
}

export const BRAND_DIRECTORY: Record<string, BrandConfig> = {
  binance: {
    name: "Binance",
    emblem: "official Binance geometric diamond emblem",
    colors: "Binance gold (#F3BA2F) and charcoal obsidian (#0B0E11)",
    accent: "golden amber data streams",
  },
  nextjs: {
    name: "Next.js",
    emblem: "official Next.js minimalist monochrome triangle (▲) emblem",
    colors: "crisp stark white and deep carbon black with subtle platinum highlights",
    accent: "monochrome specular glass glow",
  },
  next: {
    name: "Next.js",
    emblem: "official Next.js minimalist monochrome triangle (▲) emblem",
    colors: "crisp stark white and deep carbon black",
    accent: "monochrome specular glass",
  },
  go: {
    name: "Go (Golang)",
    emblem: "official Go programming language geometric logo and clean gopher silhouette",
    colors: "Go cyan blue (#00ADD8) and deep slate grey",
    accent: "cyan laser channels and high-speed data packets",
  },
  golang: {
    name: "Go (Golang)",
    emblem: "official Go programming language geometric logo and clean gopher silhouette",
    colors: "Go cyan blue (#00ADD8) and deep slate grey",
    accent: "cyan laser channels and high-speed data packets",
  },
  kubernetes: {
    name: "Kubernetes",
    emblem: "official Kubernetes heptagon helm wheel emblem",
    colors: "Kubernetes royal blue (#326CE5) and midnight obsidian",
    accent: "blue container orchestration mesh",
  },
  k8s: {
    name: "Kubernetes",
    emblem: "official Kubernetes heptagon helm wheel emblem",
    colors: "Kubernetes royal blue (#326CE5) and midnight obsidian",
    accent: "blue container orchestration mesh",
  },
  deepseek: {
    name: "DeepSeek",
    emblem: "official DeepSeek geometric AI emblem",
    colors: "DeepSeek cobalt blue and electric cyan",
    accent: "neural network synaptic pathways",
  },
  postgres: {
    name: "PostgreSQL",
    emblem: "official PostgreSQL geometric elephant emblem",
    colors: "Postgres blue (#336791) and brushed titanium",
    accent: "structured relational grid lines",
  },
  postgresql: {
    name: "PostgreSQL",
    emblem: "official PostgreSQL geometric elephant emblem",
    colors: "Postgres blue (#336791) and brushed titanium",
    accent: "structured relational grid lines",
  },
  docker: {
    name: "Docker",
    emblem: "official Docker container whale emblem",
    colors: "Docker marine cyan (#2496ED) and deep dark ocean blue",
    accent: "stacked microservice container blocks",
  },
  rust: {
    name: "Rust",
    emblem: "official Rust gear and cogwheel emblem",
    colors: "Rust burnt amber (#DEA584) and dark graphite",
    accent: "precision mechanical memory channels",
  },
  react: {
    name: "React",
    emblem: "official React atomic orbital ring emblem",
    colors: "React neon cyan (#61DAFB) and deep dark charcoal",
    accent: "virtual DOM tree nodes glowing",
  },
  cloudflare: {
    name: "Cloudflare",
    emblem: "official Cloudflare geometric cloud emblem",
    colors: "Cloudflare vibrant orange (#F38020) and obsidian",
    accent: "global edge routing fibers",
  },
  aws: {
    name: "Amazon Web Services",
    emblem: "official AWS cloud infrastructure emblem",
    colors: "AWS orange (#FF9900) and deep squid ink navy (#232F3E)",
    accent: "cloud server backbone conduits",
  },
  apple: {
    name: "Apple",
    emblem: "official Apple minimalist monochrome emblem",
    colors: "matte space black, silver brushed aluminum and subtle specular glass",
    accent: "refined metallic edge reflections",
  },
  istio: {
    name: "Istio",
    emblem: "official Istio sailboat sail logo",
    colors: "Istio nautical blue (#466BB0) and dark slate",
    accent: "service mesh sidecar routing beams",
  },
  python: {
    name: "Python",
    emblem: "official Python interlocking dual-snake emblem",
    colors: "Python steel blue (#3776AB) and warm solar yellow (#FFD438)",
    accent: "clean algorithmic syntax conduits",
  },
  typescript: {
    name: "TypeScript",
    emblem: "official TypeScript minimalist square TS emblem",
    colors: "TypeScript royal blue (#3178C6) and crisp stark white",
    accent: "type system compiler verification grid",
  },
  ethereum: {
    name: "Ethereum",
    emblem: "official Ethereum geometric octahedron crystal emblem",
    colors: "Ethereum amethyst blue (#627EEA) and platinum silver",
    accent: "decentralized smart contract state tree",
  },
  eth: {
    name: "Ethereum",
    emblem: "official Ethereum geometric octahedron crystal emblem",
    colors: "Ethereum amethyst blue (#627EEA) and platinum silver",
    accent: "decentralized smart contract state tree",
  },
  solana: {
    name: "Solana",
    emblem: "official Solana tri-layer speed prism emblem",
    colors: "Solana electric mint (#14F195) and neon purple (#9945FF)",
    accent: "Proof-of-History nanosecond time synchronization rays",
  },
  kafka: {
    name: "Apache Kafka",
    emblem: "official Apache Kafka circular distributed broker emblem",
    colors: "Kafka carbon obsidian and pure white",
    accent: "high-throughput real-time event partition streams",
  },
  redis: {
    name: "Redis",
    emblem: "official Redis layered red cube cache emblem",
    colors: "Redis crimson scarlet (#DC382D) and deep charcoal",
    accent: "in-memory lightning key-value bus",
  },
  linux: {
    name: "Linux",
    emblem: "official Linux minimalist geometric Tux silhouette",
    colors: "deep matte slate and golden amber",
    accent: "kernel space syscall memory channels",
  },
  openai: {
    name: "OpenAI",
    emblem: "official OpenAI rotational spiral vortex emblem",
    colors: "stark white, polished titanium, and matte obsidian",
    accent: "probabilistic AI reasoning lattice",
  },
  anthropic: {
    name: "Anthropic",
    emblem: "official Anthropic minimalist geometric double-A monogram emblem",
    colors: "terracotta peach (#D97757) and warm desert sandstone",
    accent: "constitutional AI alignment vectors",
  },
  nvidia: {
    name: "NVIDIA",
    emblem: "official NVIDIA green eye coil emblem",
    colors: "NVIDIA electric green (#76B900) and brushed dark graphite",
    accent: "parallel Tensor core GPU compute grids",
  },
  google: {
    name: "Google Cloud",
    emblem: "official Google Cloud geometric hexagon cloud emblem",
    colors: "Google royal blue (#4285F4) and pure platinum",
    accent: "global fiber backbone interconnection mesh",
  },
}

/**
 * Detects if a title or category contains a known technology brand.
 */
export function detectBrand(title: string, category: string = ""): BrandConfig | null {
  const combined = `${title} ${category}`.toLowerCase()

  for (const [key, config] of Object.entries(BRAND_DIRECTORY)) {
    const regex = new RegExp(`\\b${key}\\b`, "i")
    if (regex.test(combined)) {
      return config
    }
  }

  return null
}

/**
 * Dynamically synthesizes a sophisticated topic-specific architectural element
 * when no corporate brand is identified.
 */
function deriveTopicArchitecture(params: {
  title: string
  category: string
  keywords: string
}): { description: string; colors: string; accent: string } {
  const text = `${params.title} ${params.category} ${params.keywords}`.toLowerCase()

  if (text.match(/\b(ai|llms?|gpt|transformers?|agents?|models?|neural|embeddings?|rag|deep learning)\b/i)) {
    return {
      description: "deep multi-head attention transformer architecture, neural weight tensors, and vectorized latent space manifolds",
      colors: "electric cobalt blue (#2B6CB0), violet (#7C3AED), and dark carbon obsidian",
      accent: "luminous neural weight synaptic pathways",
    }
  }

  if (text.match(/\b(hack|security|cyber|exploit|breach|vulnerability|crypto|blockchain|zero-knowledge|snark|zero-trust)\b/i)) {
    return {
      description: "multi-chain cryptographic hashing blocks, zero-knowledge verification circuits, and hardened defensive perimeter shields",
      colors: "crimson amber (#E53E3E), burnished gold, and deep charcoal obsidian",
      accent: "pulsing cryptographic hash stream conduits",
    }
  }

  if (text.match(/\b(database|postgres|postgresql|sql|nosql|storage|acid|cache|distributed log|wal|raft|consensus|sharding)\b/i)) {
    return {
      description: "distributed B-Tree storage indices, write-ahead log (WAL) data pipelines, and ACID transaction consensus rings",
      colors: "sapphire blue (#2B6CB0), brushed titanium, and midnight charcoal",
      accent: "structured relational grid lines and commit log streams",
    }
  }

  if (text.match(/\b(cloud|k8s|kubernetes|devops|docker|infra|terraform|ci\/cd|pipeline|deploy)\b/i)) {
    return {
      description: "modular infrastructure-as-code cluster topology, automated CI/CD pipeline conduits, and containerized node rings",
      colors: "cobalt blue (#3182CE), steel grey, and deep space black",
      accent: "service mesh interconnect beams",
    }
  }

  if (text.match(/\b(web|frontend|react|next|ui|performance|latency|dom|css|browser)\b/i)) {
    return {
      description: "progressive hydration render trees, streaming DOM payload pipelines, and sub-second telemetry gauges",
      colors: "emerald mint (#10B981), stark white, and matte obsidian",
      accent: "high-refresh reactive render signals",
    }
  }

  // General high-concurrency / distributed systems default
  return {
    description: "high-throughput distributed microservice architecture, event-driven message bus, and microsecond latency routing channels",
    colors: "electric cyan (#00B4D8), dark graphite, and deep obsidian",
    accent: "precision telemetry status indicators and data packet streams",
  }
}

/**
 * Loads the master prompt template from disk if available, with in-memory fallback.
 */
function loadTemplate(): string {
  const candidates = [
    path.join(process.cwd(), "public", "prompt", "image", "default.md"),
    path.join(process.cwd(), "public", "promt", "image", "default.md"),
    path.join(process.cwd(), "public", "promt", "image", "deafult.md"),
  ]

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(/*turbopackIgnore: true*/ candidate)) {
        const content = fs.readFileSync(/*turbopackIgnore: true*/ candidate, "utf-8")
        const match = content.match(/## Master Editorial Prompt Template([\s\S]*)$/i)
        if (match && match[1].trim()) {
          return match[1].trim()
        }
      }
    } catch {
      // Ignore and fallback
    }
  }

  return `A formal high-end editorial technology journal cover illustration: "{{CLEAN_SUBJECT}}". {{BRAND_OR_TOPIC_CLAUSE}} Clean minimalist 3D isometric architectural design, dark matte obsidian background with generous structured negative space, elegant typography hierarchy, subtle specular frosted glass reflections, and clean engineering UI elements. High-end Bloomberg Technology and Wired editorial magazine style, pristine studio softbox rim lighting, matte materials, ultra-sharp precision, zero clutter, no distorted text, no random noisy artifacts, 16:9 widescreen format.`
}

/**
 * Builds a standardized, formal editorial prompt formula.
 * Dynamically adapts to company/framework brands or derives architectural motifs,
 * keeping the exact same high-end editorial layout and composition standard.
 */
export function buildFormalEditorialPrompt(params: {
  title: string
  category?: string
  keywords?: string
}): string {
  const { title, category = "Software Engineering", keywords = "" } = params
  const brand = detectBrand(title, category)

  // 1. Clean Title for visual focus (remove clickbait words, extract main topic)
  const cleanSubject = title
    .replace(/^Biggest Hack in the World:\s*/i, "")
    .replace(/^Mastering\s+/i, "")
    .replace(/\s*Masterclass\s*$/i, "")
    .replace(/\s*Guide\s*$/i, "")
    .slice(0, 80)
    .trim()

  // 2. Build Brand or Dynamic Topic Clause
  let brandOrTopicClause: string
  if (brand) {
    brandOrTopicClause = `featuring the ${brand.emblem} prominently rendered in ${brand.colors}, alongside ${brand.accent}.`
  } else {
    const topic = deriveTopicArchitecture({ title, category, keywords })
    brandOrTopicClause = `featuring a modern high-tech architectural motif of ${topic.description} rendered in ${topic.colors}, alongside ${topic.accent}.`
  }

  // 3. Assemble using Master Template
  const template = loadTemplate()
  const prompt = template
    .replace("{{CLEAN_SUBJECT}}", cleanSubject)
    .replace("{{BRAND_OR_TOPIC_CLAUSE}}", brandOrTopicClause)

  return prompt.replace(/\s+/g, " ").trim()
}
