import { getIcpdb, icpdbQueryRows, type IcpdbRowEnvelope } from "./icpdb"

export type SectionId =
  | "hero"
  | "velocity"
  | "skills"
  | "pipeline"
  | "projects"
  | "packages"
  | "showcase"
  | "content"
  | "certifications"
  | "newsletter"

export interface SiteSectionRecord<T = Record<string, unknown>> {
  id: SectionId
  label: string
  badge: string
  title: string
  subtitle: string
  enabled: boolean
  data: T
  updated_at: string
}

export interface HeroSectionData {
  announcementBadge: string
  announcementText: string
  announcementHref: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  avatars: { id: number; name: string; designation: string; image: string }[]
  techStack: { name: string; version: string }[]
}

export interface ProjectsSectionData {
  items: {
    title: string
    category: string
    image: string
    description: string
    tags: string[]
    link?: string
    featured?: boolean
  }[]
}

export interface PackagesSectionData {
  items: {
    name: string
    ecosystem: string
    iconClass: string
    description: string
    tags: string[]
    url: string
  }[]
}

export interface ShowcaseSectionData {
  screenshots: string[]
}

export interface ContentSectionData {
  items: {
    id: string
    title: string
    description: string
    videoSrc: string
    tiktokUrl: string
    tags: string[]
    badge?: string
  }[]
}

export interface CertificationsSectionData {
  items: {
    title: string
    issuer: string
    badgeText?: string
    image: string
    description: string
    verifyUrl?: string
  }[]
}

export interface VelocitySectionData {
  items: { iconClass: string; label: string }[]
}

export interface NewsletterSectionData {
  digestLabel: string
  topics: string[]
}

export const DEFAULT_SITE_SECTIONS: SiteSectionRecord[] = [
  {
    id: "hero",
    label: "Hero",
    badge: "Available for Work",
    title: "Architecting scalable software with clarity & speed",
    subtitle:
      "I build production-grade web systems, high-performance Go backends, Next.js frontends, real-time architectures, AI agent workflows, and decentralized protocols.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      announcementBadge: "Available for Work",
      announcementText: "Full Stack Developer • Go, Next.js & AI",
      announcementHref: "/blog",
      primaryCtaLabel: "Start a Project",
      primaryCtaHref: "/project",
      secondaryCtaLabel: "Explore Work",
      secondaryCtaHref: "#projects",
      avatars: [
        { id: 1, name: "Prasanga Pokharel", designation: "Lead Systems Architect & Full Stack", image: "https://cdn.icpay.cloud/cloud/aimes/pp.webp" },
        { id: 2, name: "Marcus Vance", designation: "Staff Distributed Systems Engineer", image: "https://cdn.icpay.cloud/cloud/aimes/images/avatars/avatar-1.webp" },
        { id: 3, name: "Elena Rostova", designation: "AI Platform & LLM Architect", image: "https://cdn.icpay.cloud/cloud/aimes/images/avatars/avatar-2.webp" },
        { id: 4, name: "Devon Chen", designation: "High-Throughput Go Backend Lead", image: "https://cdn.icpay.cloud/cloud/aimes/images/avatars/avatar-3.webp" },
        { id: 5, name: "Sophia Reynolds", designation: "Cloud & DevOps Infrastructure Lead", image: "https://cdn.icpay.cloud/cloud/aimes/images/avatars/avatar-4.webp" },
      ],
      techStack: [
        { name: "Next.js", version: "v16" },
        { name: "AI SDK", version: "v6" },
        { name: "Go", version: "v1.24" },
        { name: "Tailwind", version: "v4" },
      ],
    } satisfies HeroSectionData,
  },
  {
    id: "velocity",
    label: "Tech Marquee",
    badge: "Stack",
    title: "Core Technology Stack",
    subtitle: "Production languages, databases, and cloud tooling.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      items: [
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
      ],
    } satisfies VelocitySectionData,
  },
  {
    id: "skills",
    label: "Skills",
    badge: "Capabilities",
    title: "Engineering Capabilities",
    subtitle: "Backend systems, modern web frontends, AI pipelines, and Web3 canisters.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {},
  },
  {
    id: "pipeline",
    label: "Pipeline",
    badge: "Architecture",
    title: "System Delivery Pipeline",
    subtitle: "End-to-end architecture from design and API modeling to automated CI/CD.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {},
  },
  {
    id: "projects",
    label: "Projects",
    badge: "Portfolio",
    title: "Selected Work & Client Builds",
    subtitle: "A selection of web apps, platforms, and backend infrastructure built for production use.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      items: [
        {
          title: "Nutri Nexas",
          category: "E-Commerce",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/nutrinexas/image.webp",
          description:
            "Full stack modern e-commerce storefront with native eSewa & Khalti payment integration, automated invoice generation, and custom inventory management.",
          tags: ["Next.js", "eSewa & Khalti", "TypeScript", "Tailwind CSS"],
          link: "https://nutrinexas-next.vercel.app/",
          featured: true,
        },
        {
          title: "ICPay Wallet",
          category: "Web3 Wallet",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/icppay/main.webp",
          description:
            "Decentralized ICP wallet allowing users to transfer tokens using clean human-readable usernames instead of 64-character principals, authenticated via Internet Identity.",
          tags: ["Motoko", "Internet Computer", "Next.js", "Web3"],
          link: "https://icpay.app",
          featured: true,
        },
        {
          title: "Perai AI Platform",
          category: "AI Studio",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/perai/1.webp",
          description:
            "Multi-model AI fine-tuning suite bringing together switchable foundation models, persistent memory vectors, prompt pipelines, and generation analytics.",
          tags: ["AI Orchestration", "LLM", "Next.js", "FastAPI"],
          link: "https://cheapestsmm.space",
          featured: true,
        },
        {
          title: "Phonesium Network",
          category: "Crypto Terminal",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/Phonesium/1.webp",
          description:
            "Cryptocurrency trading and market analysis platform combining a Django service layer with a responsive Next.js frontend and real-time order books.",
          tags: ["Django", "Next.js", "Web3", "Python"],
          link: "https://phonesium.com",
          featured: true,
        },
        {
          title: "ICFalcon Framework",
          category: "Motoko Canister",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/icfalcon/image.webp",
          description:
            "Architectural Motoko framework for building production canisters on the Internet Computer with modular routing, state isolation, and clean design patterns.",
          tags: ["Motoko", "Internet Computer", "npm CLI"],
          link: "https://www.npmjs.com/package/create-icfalcon",
          featured: true,
        },
        {
          title: "Metallica Steel Industries",
          category: "Industrial Portal",
          image: "https://cdn.icpay.cloud/cloud/aimes/showcase/CompAi/metallica/1.webp",
          description:
            "Industrial product catalog and logistics lead portal for steel fabrication products serving all 77 districts of Nepal.",
          tags: ["Next.js", "Product Catalog", "SEO"],
          link: "https://metallicasteel.com.np/",
        },
      ],
    } satisfies ProjectsSectionData,
  },
  {
    id: "packages",
    label: "Packages",
    badge: "Open Source",
    title: "Published Packages & Developer Tools",
    subtitle: "Open-source libraries, CLIs, and SDKs shipped to npm and Packagist.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      items: [
        {
          name: "skillfullstack",
          ecosystem: "npm package",
          iconClass: "devicon-npm-original-wordmark colored text-xl",
          description:
            "Production AI Agent Skills Registry & CLI standard. Equips Claude Code, Cursor, and Antigravity with 31+ verified skills, 400+ offline docs, and native slash commands.",
          tags: ["AI Agent Skills", "CLI", "Next.js 16", "npm"],
          url: "/skillfullstack",
        },
        {
          name: "icpdb-sdk",
          ecosystem: "npm package",
          iconClass: "devicon-npm-original-wordmark colored text-xl",
          description:
            "Official TypeScript SDK for ICPDB — decentralized relational database on the Internet Computer with HTTP/2 gateway transport and L1 LRU+TTL cache.",
          tags: ["ICPDB", "Internet Computer", "TypeScript", "npm"],
          url: "https://www.npmjs.com/package/icpdb-sdk",
        },
        {
          name: "create-icfalcon",
          ecosystem: "npm package",
          iconClass: "devicon-npm-original-wordmark colored text-xl",
          description:
            "Scaffolding CLI tool to initialize enterprise Internet Computer canisters, modular Motoko architectures, and decentralized backends.",
          tags: ["Motoko", "CLI", "Internet Computer", "npm"],
          url: "https://www.npmjs.com/package/create-icfalcon",
        },
        {
          name: "icpay-bucket",
          ecosystem: "npm package",
          iconClass: "devicon-npm-original-wordmark colored text-xl",
          description:
            "Client library for managing decentralized file storage, bucket allocations, and blob uploads on the Internet Computer Protocol.",
          tags: ["Internet Computer", "Web3 Storage", "TypeScript"],
          url: "https://www.npmjs.com/package/icpay-bucket",
        },
        {
          name: "prasanga-init",
          ecosystem: "npm package",
          iconClass: "devicon-npm-original-wordmark colored text-xl",
          description:
            "Scaffolding CLI tool that bootstraps production-ready React Native components and clean folder architectures in a single command.",
          tags: ["React Native", "CLI", "Developer Tool"],
          url: "https://www.npmjs.com/package/prasanga-init",
        },
        {
          name: "Khalti PHP SDK",
          ecosystem: "Packagist",
          iconClass: "devicon-php-plain colored text-xl",
          description:
            "Modern, type-safe PHP SDK for integrating the Khalti Payment Gateway Web Checkout (KPG-2) API into PHP and Laravel platforms.",
          tags: ["PHP", "Payments", "Packagist"],
          url: "https://packagist.org/packages/prasangapokharel/khalti-php-sdk",
        },
      ],
    } satisfies PackagesSectionData,
  },
  {
    id: "showcase",
    label: "Showcase Gallery",
    badge: "Screens & UI",
    title: "Production Showcase Gallery",
    subtitle:
      "Real screenshots from live web platforms, crypto dApps, and AI dashboards built and launched. Browse interactively via the 3D cylinder or explore the infinite 3D perspective wall.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      screenshots: [
        "https://cdn.icpay.cloud/cloud/aimes/showcase/icppay/main.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/nutrinexas/image.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/perai/1.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/Phonesium/1.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/CompAi/1.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/nepalcyberclub/Nepal-Cyber-CLub.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/Resturant/6.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/sukuna/1.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/icfalcon/image.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/perai/2.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/Phonesium/2.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/CompAi/metallica/1.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/icppay/auth.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/nutrinexas/image-copy.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/perai/3.webp",
        "https://cdn.icpay.cloud/cloud/aimes/showcase/Resturant/7.webp",
      ],
    } satisfies ShowcaseSectionData,
  },
  {
    id: "content",
    label: "Content & Videos",
    badge: "Creator Studio",
    title: "Content Made & Short-Form Video",
    subtitle: "High-retention short-form video productions and tactical sports breakdowns.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      items: [
        {
          id: "golden-boot",
          title: "Golden Boot Final: Mbappé vs Messi",
          description:
            "High-stakes tactical tournament breakdown analyzing the golden boot race and historical FIFA World Cup final records.",
          videoSrc: "/videos/golden-boot.mp4",
          tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7664085962296773906",
          tags: ["#WorldCup2026", "#GoldenBoot", "#Mbappe", "#Messi"],
          badge: "Trending",
        },
        {
          id: "messi-vs-salah",
          title: "Messi vs Salah Knockout Clash",
          description:
            "Cinematic player-vs-player preview evaluating head-to-head attacking dynamics and quarterfinal qualification stakes.",
          videoSrc: "/videos/messi-vs-salah.mp4",
          tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7659761857665797394",
          tags: ["#ArgentinaVsEgypt", "#Messi", "#Salah", "#FIFA"],
          badge: "Fan Favorite",
        },
        {
          id: "norway-vs-england",
          title: "Haaland vs Kane: Norway vs England",
          description:
            "Historical World Cup fixture analysis examining Erling Haaland's scoring run against England's tournament roster.",
          videoSrc: "/videos/norway-vs-england.mp4",
          tiktokUrl: "https://www.tiktok.com/@prasangapokharel/video/7660885256697842951",
          tags: ["#Haaland", "#HarryKane", "#Norway", "#WorldCup"],
          badge: "Viral Pick",
        },
      ],
    } satisfies ContentSectionData,
  },
  {
    id: "certifications",
    label: "Certifications",
    badge: "Credentials",
    title: "Professional Certifications",
    subtitle:
      "Formal technical credentials from Google, Meta, and industry institutions. Click any certificate to inspect full resolution.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      items: [
        {
          title: "Google AI Essentials",
          issuer: "Google",
          badgeText: "Google AI",
          image: "https://cdn.icpay.cloud/cloud/aimes/certification/Google-Ai-Essentials-Certification.png",
          description:
            "Generative AI fundamentals, prompt engineering, productivity automation, and ethical AI deployment.",
          verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/E8UFBK3FZ4TX",
        },
        {
          title: "Meta Database Engineer",
          issuer: "Meta",
          badgeText: "Meta Professional",
          image: "https://cdn.icpay.cloud/cloud/aimes/certification/MetaCertifedDatabaseEngineer.png",
          description:
            "Relational database modeling, query optimization, MySQL administration, schema migration, and transaction control.",
          verifyUrl: "https://www.coursera.org/account/accomplishments/specialization/T7U86NRLPRL3",
        },
        {
          title: "ADP Certified Analyst",
          issuer: "ADP / Coursera",
          badgeText: "ADP Analytics",
          image: "https://cdn.icpay.cloud/cloud/aimes/certification/ADP-Certified-Analyst.png",
          description:
            "Statistical and quantitative business analytics, data-driven modeling, and corporate compensation metrics.",
          verifyUrl: "https://www.coursera.org/account/accomplishments/verify/HJTYNEV4YW4S",
        },
        {
          title: "Next.js Production Engineering",
          issuer: "Full Stack Academy",
          badgeText: "Next.js 16",
          image: "https://cdn.icpay.cloud/cloud/aimes/certification/nextjs-completion-Certificate.png",
          description:
            "Full stack production application architecture, Server Components, streaming, caching, and Vercel edge deployment.",
        },
      ],
    } satisfies CertificationsSectionData,
  },
  {
    id: "newsletter",
    label: "Newsletter",
    badge: "Engineering Dispatch",
    title: "Stay ahead of modern systems architecture",
    subtitle:
      "Weekly engineering notes on distributed Go services, ICP canisters, and AI agent workflows.",
    enabled: true,
    updated_at: "2026-12-10T00:00:00.000Z",
    data: {
      digestLabel: "Weekly Architectural Digest",
      topics: [
        "Go 1.24 Distributed Systems",
        "Zero-Downtime DB Migrations",
        "Autonomous AI Agents",
        "ICPDB On-Chain Caching",
        "Real-Time Protocols",
      ],
    } satisfies NewsletterSectionData,
  },
]

function mapRawToSection(raw: Record<string, unknown>): SiteSectionRecord {
  const id = String(raw.id) as SectionId
  const fallback = DEFAULT_SITE_SECTIONS.find((s) => s.id === id)
  let parsedData: Record<string, unknown> = fallback?.data || {}
  if (raw.data_json) {
    try {
      const parsed =
        typeof raw.data_json === "string" ? JSON.parse(raw.data_json) : raw.data_json
      if (parsed && typeof parsed === "object") {
        parsedData = parsed as Record<string, unknown>
      }
    } catch {
      parsedData = fallback?.data || {}
    }
  }

  return {
    id,
    label: String(raw.label || fallback?.label || id),
    badge: String(raw.badge ?? fallback?.badge ?? ""),
    title: String(raw.title ?? fallback?.title ?? ""),
    subtitle: String(raw.subtitle ?? fallback?.subtitle ?? ""),
    enabled: raw.enabled !== undefined ? Boolean(raw.enabled) : true,
    data: parsedData,
    updated_at: String(raw.updated_at || new Date().toISOString()),
  }
}

export async function getAllSiteSections(): Promise<SiteSectionRecord[]> {
  try {
    const rows = await icpdbQueryRows("site_sections", { limit: 50 })
    if (rows.length > 0) {
      const byId = new Map(rows.map((r) => [String(r.id), mapRawToSection(r)]))
      return DEFAULT_SITE_SECTIONS.map((def) => byId.get(def.id) || def)
    }
  } catch (err) {
    console.warn("[site-content] getAllSiteSections fallback:", err)
  }
  return DEFAULT_SITE_SECTIONS
}

export async function getSiteSection(id: SectionId): Promise<SiteSectionRecord> {
  const fallback = DEFAULT_SITE_SECTIONS.find((s) => s.id === id) || DEFAULT_SITE_SECTIONS[0]
  try {
    const db = getIcpdb()
    const res = await db.getRowByPkSWR("site_sections", id)
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    return mapRawToSection(raw)
  } catch {
    return fallback
  }
}

export async function saveSiteSection(
  id: SectionId,
  payload: Partial<Omit<SiteSectionRecord, "id" | "updated_at">>
): Promise<SiteSectionRecord> {
  const current = await getSiteSection(id)
  const next: SiteSectionRecord = {
    id,
    label: payload.label ?? current.label,
    badge: payload.badge ?? current.badge,
    title: payload.title ?? current.title,
    subtitle: payload.subtitle ?? current.subtitle,
    enabled: payload.enabled !== undefined ? Boolean(payload.enabled) : current.enabled,
    data: payload.data ?? current.data,
    updated_at: new Date().toISOString(),
  }

  const db = getIcpdb()
  await db.putRowByPk("site_sections", id, {
    id,
    label: next.label,
    badge: next.badge,
    title: next.title,
    subtitle: next.subtitle,
    enabled: next.enabled,
    data_json: JSON.stringify(next.data),
    updated_at: next.updated_at,
  })

  return next
}

export async function subscribeNewsletter(email: string): Promise<{ subscribed: boolean; email: string }> {
  const normalized = email.trim().toLowerCase()
  const db = getIcpdb()
  await db.upsertRow("newsletter_subscribers", {
    email: normalized,
    subscribed_at: new Date().toISOString(),
  })
  return { subscribed: true, email: normalized }
}

export async function bulkToggleSiteSections(enabled: boolean): Promise<SiteSectionRecord[]> {
  const db = getIcpdb()
  const now = new Date().toISOString()
  await Promise.all(
    DEFAULT_SITE_SECTIONS.map((s) =>
      db.patchRowByPk("site_sections", s.id, {
        enabled,
        updated_at: now,
      })
    )
  )
  return getAllSiteSections()
}

export async function bulkResetSiteSections(): Promise<SiteSectionRecord[]> {
  const db = getIcpdb()
  const now = new Date().toISOString()
  const rows = DEFAULT_SITE_SECTIONS.map((s) => ({
    id: s.id,
    label: s.label,
    badge: s.badge,
    title: s.title,
    subtitle: s.subtitle,
    enabled: s.enabled,
    data_json: JSON.stringify(s.data),
    updated_at: now,
  }))
  await Promise.all(rows.map((row) => db.upsertRow("site_sections", row)))
  return DEFAULT_SITE_SECTIONS.map((s) => ({ ...s, updated_at: now }))
}
