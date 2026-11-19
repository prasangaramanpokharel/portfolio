"use client"

import * as React from "react"
import Link from "next/link"
import {
  Terminal,
  Copy,
  Check,
  ExternalLink,
  ShieldCheck,
  Zap,
  Cpu,
  Sparkles,
  Layers,
  BookOpen,
  Search,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  FileCode2,
  ChevronDown,
  ChevronRight,
  Laptop,
  Bot,
  Filter,
  Code2,
  Server,
  Cloud,
  GitBranch,
  TestTube2,
  BrainCircuit,
  Lock,
  Boxes,
  Database,
  ArrowUpRight,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

// Complete Skills Catalog Data
interface SkillItem {
  id: string
  name: string
  version: string
  category: "frontend" | "backend" | "devopsCloud" | "github" | "git" | "testing" | "aiData"
  categoryLabel: string
  slashCommands: string[]
  scope: string
  offlineDocsCount?: number
  docBadge?: string
}

const skillsCatalog: SkillItem[] = [
  // 1. Frontend
  {
    id: "nextjs",
    name: "nextjs",
    version: "16.x",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    slashCommands: [
      "/nextjs-audit",
      "/nextjs-cache",
      "/nextjs-dal",
      "/nextjs-taint",
      "/nextjs-headers",
      "/nextjs-deploy",
    ],
    scope:
      "App Router, Server Components, Data Access Layer (DAL), React Taint APIs, CSP headers, Next 16 use cache.",
    offlineDocsCount: 116,
    docBadge: "116+ Bundled Docs",
  },
  {
    id: "astro",
    name: "astro",
    version: "5.x",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    slashCommands: [
      "/astro-island",
      "/astro-server-island",
      "/astro-action",
      "/astro-content",
      "/astro-deploy",
    ],
    scope:
      "Islands architecture, Server Islands, Content Collections, type-safe Actions, zero-JS baseline.",
    offlineDocsCount: 61,
    docBadge: "61+ Bundled Docs",
  },
  {
    id: "shadcn-ui",
    name: "shadcn-ui",
    version: "v4",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    slashCommands: ["/shadcn-init", "/shadcn-add", "/shadcn-block", "/shadcn-v4-migrate"],
    scope:
      "Tailwind CSS v4 CSS-first theming, Radix primitives, composite blocks, strict CVA component composition.",
    offlineDocsCount: 120,
    docBadge: "120+ Component Specs",
  },
  {
    id: "generativeUi",
    name: "generativeUi",
    version: "v4",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    slashCommands: ["/gen-ui-stream", "/gen-ui-tools"],
    scope:
      "Vercel AI SDK streaming, React server actions, multi-step interactive generative widgets and diagrams.",
    docBadge: "Generative UI Spec",
  },
  {
    id: "tsxReactStandard",
    name: "tsxReactStandard",
    version: "React 19 / TS 5+",
    category: "frontend",
    categoryLabel: "Frontend Engineering",
    slashCommands: ["/tsx-discriminated-unions", "/tsx-boundary"],
    scope:
      "Strict TypeScript 5+, discriminated unions, error boundaries, zero any policy, React 19 compiler hooks.",
    docBadge: "Zero 'any' Standard",
  },

  // 2. Backend & Systems
  {
    id: "databaseArchitecture",
    name: "databaseArchitecture",
    version: "2026.x",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: [
      "/db-architecture",
      "/db-design",
      "/db-normalize",
      "/db-scale",
      "/db-audit",
      "/db-rls",
      "/db-migrate",
    ],
    scope:
      "3NF/BCNF normalization, multi-tenant Row Level Security (RLS), GiST temporal exclusion, composite FKs, index pruning.",
    docBadge: "Enterprise RLS & BCNF",
  },
  {
    id: "apiEngineering",
    name: "apiEngineering",
    version: "latest",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: [
      "/api-engineering",
      "/api-design",
      "/api-crud",
      "/api-audit",
      "/api-security",
      "/api-rfc9457",
    ],
    scope:
      "Contract-first OpenAPI 3.2.1, RFC 9457 error details, cursor pagination, idempotent mutations.",
    docBadge: "OpenAPI 3.2.1 & RFC 9457",
  },
  {
    id: "golangStandard",
    name: "golangStandard",
    version: "1.23+",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: ["/go-standard-audit", "/go-domain-scaffold", "/go-errgroup-pattern"],
    scope:
      "Go 1.23+, log/slog structured logging, errgroup concurrency, clean domain-driven architecture.",
    docBadge: "Go Clean Architecture",
  },
  {
    id: "pythonStandard",
    name: "pythonStandard",
    version: "3.12+",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: ["/py-uv-scaffold", "/py-ruff-audit", "/py-pydantic-v2"],
    scope:
      "Astral uv toolchain, Ruff linter/formatter, Pydantic v2 strict models, modern async generators.",
    docBadge: "Astral uv & Ruff",
  },
  {
    id: "upstash",
    name: "upstash",
    version: "2026.x",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: ["/upstash-redis", "/upstash-ratelimit", "/upstash-workflow"],
    scope:
      "Serverless Redis, dynamic token bucket ratelimiting, durable step-function workflows.",
    docBadge: "Serverless Redis Spec",
  },
  {
    id: "durableBackgroundJobs",
    name: "durableBackgroundJobs",
    version: "3.x",
    category: "backend",
    categoryLabel: "Backend & Systems",
    slashCommands: ["/job-workflow", "/job-idempotency", "/job-failure-audit"],
    scope:
      "Inngest & Trigger.dev v3 zero-timeout serverless step functions, concurrency keys, backoff retry.",
    docBadge: "Zero-Timeout Jobs",
  },

  // 3. DevOps & Cloud Platform
  {
    id: "cloudflare",
    name: "cloudflare",
    version: "latest",
    category: "devopsCloud",
    categoryLabel: "DevOps & Cloud Platform",
    slashCommands: [
      "/cf-architect",
      "/cf-worker",
      "/cf-database",
      "/cf-storage",
      "/cf-security",
      "/cf-ai",
      "/cf-troubleshoot",
    ],
    scope:
      "Workers, D1, R2, KV, Durable Objects, Queues, Workflows, WAF, Tunnels, Hyperdrive. Bundles 26 reference guides.",
    offlineDocsCount: 29,
    docBadge: "26 Architecture Guides",
  },
  {
    id: "cicdPipeline",
    name: "cicdPipeline",
    version: "latest",
    category: "devopsCloud",
    categoryLabel: "DevOps & Cloud Platform",
    slashCommands: ["/cicd-pipeline", "/dockerfile-audit", "/deploy-strategy", "/dora-metrics"],
    scope:
      "Multi-stage Docker hardening, non-root containers, blue-green & canary deployments, DORA metrics.",
    docBadge: "Hardened OCI & DORA",
  },

  // 4. GitHub Engineering Toolkit
  {
    id: "githubSetup",
    name: "githubSetup",
    version: "latest",
    category: "github",
    categoryLabel: "GitHub Toolkit",
    slashCommands: ["/github-setup", "/github-repository", "/github-ruleset"],
    scope:
      "Repository baseline configuration, branch protection, modern rulesets, tag enforcement, issue forms.",
    docBadge: "Modern Rulesets Spec",
  },
  {
    id: "githubAction",
    name: "githubAction",
    version: "latest",
    category: "github",
    categoryLabel: "GitHub Toolkit",
    slashCommands: ["/github-action", "/github-ci", "/github-cd"],
    scope:
      "Production CI/CD workflows, matrix builds, commit SHA action pinning, concurrency cancelation, least-privilege tokens.",
    docBadge: "SHA Action Pinning",
  },
  {
    id: "githubSecurity",
    name: "githubSecurity",
    version: "latest",
    category: "github",
    categoryLabel: "GitHub Toolkit",
    slashCommands: ["/github-security", "/github-codeql", "/github-dependabot", "/github-secrets"],
    scope:
      "CodeQL analysis matrices, Dependabot grouped version updates, secret scanning push protection, security advisories.",
    docBadge: "CodeQL & Secret Push",
  },
  {
    id: "githubQuality",
    name: "githubQuality",
    version: "latest",
    category: "github",
    categoryLabel: "GitHub Toolkit",
    slashCommands: ["/github-quality", "/github-pr", "/github-codeowners"],
    scope:
      "Pull request templates, CODEOWNERS branch routing, automated lint/test review gates, semantic commit linting.",
    docBadge: "CODEOWNERS Routing",
  },
  {
    id: "githubTeam",
    name: "githubTeam",
    version: "latest",
    category: "github",
    categoryLabel: "GitHub Toolkit",
    slashCommands: ["/github-team", "/github-team-onboarding", "/github-team-roles"],
    scope:
      "Organization hierarchy, role-based repository permissions, automated review distribution, onboarding checklists.",
    docBadge: "Enterprise Org RBAC",
  },

  // 5. Git Version Control & CLI
  {
    id: "gitWorkflow",
    name: "gitWorkflow",
    version: "latest",
    category: "git",
    categoryLabel: "Git & Version Control",
    slashCommands: ["/git-workflow", "/git-rebase", "/git-bisect", "/git-conflict"],
    scope:
      "Git DAG object model, interactive rebasing, bisect bug triage, reflog recovery, advanced gh CLI workflows.",
    docBadge: "Git DAG & Bisect",
  },

  // 6. Testing & Quality Assurance
  {
    id: "testDrivenDevelopment",
    name: "testDrivenDevelopment",
    version: "latest",
    category: "testing",
    categoryLabel: "Testing & Quality Assurance",
    slashCommands: ["/tdd-cycle", "/test-pyramid", "/test-doubles", "/test-boundary"],
    scope:
      "Red-Green-Refactor cycles, test pyramid design (unit/integration/E2E), test doubles (mocks/stubs/fakes), boundary analysis.",
    docBadge: "Strict TDD Pyramid",
  },
  {
    id: "llmSecurityRedteaming",
    name: "llmSecurityRedteaming",
    version: "OWASP 2025",
    category: "testing",
    categoryLabel: "Testing & Quality Assurance",
    slashCommands: ["/redteam-audit", "/prompt-injection-test"],
    scope:
      "OWASP Top 10 for LLMs, prompt injection defense, indirect injection, automated jailbreak fuzzing, token exfiltration.",
    docBadge: "OWASP LLM 2025",
  },
  {
    id: "promptEvalTesting",
    name: "promptEvalTesting",
    version: "latest",
    category: "testing",
    categoryLabel: "Testing & Quality Assurance",
    slashCommands: ["/prompt-eval", "/promptfoo-matrix"],
    scope:
      "Promptfoo and DeepEval regression test matrices, LLM-as-a-judge automated benchmarking, CI assertion assertions.",
    docBadge: "Promptfoo & DeepEval",
  },

  // 7. AI, Data & Architecture
  {
    id: "mcpServerDevelopment",
    name: "mcpServerDevelopment",
    version: "Spec 1.0",
    category: "aiData",
    categoryLabel: "AI, Data & Architecture",
    slashCommands: ["/mcp-server", "/mcp-tool", "/mcp-resource"],
    scope:
      "Model Context Protocol servers in TypeScript and Python (FastMCP), stdio/SSE transports, tool schema contracts.",
    docBadge: "MCP Spec 1.0",
  },
  {
    id: "ragPipelineProduction",
    name: "ragPipelineProduction",
    version: "latest",
    category: "aiData",
    categoryLabel: "AI, Data & Architecture",
    slashCommands: ["/rag-pipeline", "/rag-hybrid-search", "/rag-eval"],
    scope:
      "Hybrid BM25 + dense vector search, Reciprocal Rank Fusion (RRF), Cohere reranking, context-aware semantic chunking.",
    docBadge: "Hybrid BM25 + Vector",
  },
  {
    id: "requirementsEngineering",
    name: "requirementsEngineering",
    version: "latest",
    category: "aiData",
    categoryLabel: "AI, Data & Architecture",
    slashCommands: ["/story-format", "/moscow-prioritize", "/attack-tree", "/bdd-scenario"],
    scope:
      "INVEST user stories, Given-When-Then BDD acceptance criteria, MoSCoW scoping, security attack trees.",
    docBadge: "INVEST & BDD Spec",
  },
]

const categoriesList = [
  { id: "all", label: "All Skills (25)", icon: Boxes },
  { id: "frontend", label: "Frontend", icon: Code2 },
  { id: "backend", label: "Backend", icon: Server },
  { id: "devopsCloud", label: "Cloud & DevOps", icon: Cloud },
  { id: "github", label: "GitHub Toolkit", icon: GitBranch },
  { id: "git", label: "Git CLI", icon: Terminal },
  { id: "testing", label: "Testing & QA", icon: TestTube2 },
  { id: "aiData", label: "AI & MCP", icon: BrainCircuit },
]

export default function SkillFullStackPage() {
  const [copiedCmd, setCopiedCmd] = React.useState<string | null>(null)
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all")
  const [searchQuery, setSearchQuery] = React.useState<string>("")
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedCmd(text)
    setTimeout(() => {
      setCopiedCmd((prev) => (prev === text ? null : prev))
    }, 2000)
  }

  const filteredSkills = React.useMemo(() => {
    return skillsCatalog.filter((skill) => {
      const matchesCategory =
        selectedCategory === "all" || skill.category === selectedCategory
      const query = searchQuery.toLowerCase().trim()
      if (!query) return matchesCategory

      const matchesSearch =
        skill.name.toLowerCase().includes(query) ||
        skill.scope.toLowerCase().includes(query) ||
        skill.slashCommands.some((cmd) => cmd.toLowerCase().includes(query)) ||
        skill.categoryLabel.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-primary/20">
      {/* 1. Sub-nav Breadcrumb & Live Stats Bar */}
      <div className="border-b border-border/40 bg-muted/30 backdrop-blur-sm sticky top-[57px] z-40 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-semibold text-foreground">SkillFullStack</span>
            <span className="text-muted-foreground">•</span>
            <Badge variant="outline" className="text-[10px] py-0 px-1.5 h-4 font-mono font-medium border-emerald-500/30 text-emerald-600 dark:text-emerald-400">
              v1.0.4 on npm
            </Badge>
            <span className="hidden md:inline text-muted-foreground">
              Official Open Standard Registry for AI Coding Agents
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#skills-catalog"
              className="text-muted-foreground hover:text-foreground transition-colors hidden sm:inline"
            >
              Skills Catalog (25)
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a
              href="#cli-guide"
              className="text-muted-foreground hover:text-foreground transition-colors hidden sm:inline"
            >
              CLI Guide
            </a>
            <span className="hidden sm:inline text-border">|</span>
            <a
              href="https://www.npmjs.com/package/skillfullstack"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
            >
              <i className="devicon-npm-original-wordmark colored text-lg leading-none" />
              <span>npm</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>
            <a
              href="https://github.com/prasangaramanpokharel/skills"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary transition-colors"
            >
              <i className="devicon-github-original text-sm leading-none" />
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-muted-foreground" />
            </a>
          </div>
        </div>
      </div>

      {/* 2. Hero Section */}
      <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden border-b border-border/40">
        {/* Subtle radial ambient glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-primary/5 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-8 text-center">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Production-Grade AI Agent Skills Standard</span>
            <span className="text-muted-foreground">•</span>
            <span className="font-mono text-foreground font-semibold">v1.0.4</span>
          </div>

          {/* H1 Headline */}
          <div className="max-w-4xl mx-auto space-y-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.12]">
              Supercharge Your AI Coding Agents With{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-500 to-sky-500 bg-clip-text text-transparent">
                Zero-Hallucination
              </span>{" "}
              Engineering Skills.
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Stop wrestling with outdated LLM training data, deprecated API arguments, and broken code generation.
              <strong className="text-foreground font-medium"> SkillFullStack</strong> equips{" "}
              <strong className="text-foreground font-medium">Claude Code, Cursor, Google Antigravity, Windsurf, and Copilot</strong>{" "}
              with 25+ verified engineering skills, 400+ bundled official documentation assets, native slash commands, and battle-tested production rules.
            </p>
          </div>

          {/* Interactive Install Box */}
          <div className="max-w-xl mx-auto">
            <div className="relative group rounded-xl border border-border/70 bg-card p-2 shadow-lg shadow-black/5 dark:shadow-black/20">
              <div className="flex items-center justify-between gap-3 bg-muted/60 rounded-lg px-4 py-3 font-mono text-xs sm:text-sm text-foreground overflow-x-auto">
                <div className="flex items-center gap-2.5">
                  <span className="text-muted-foreground select-none">$</span>
                  <span className="font-semibold text-primary">npx</span>
                  <span>skillfullstack add nextjs</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopy("npx skillfullstack add nextjs")}
                  className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground shrink-0"
                >
                  {copiedCmd === "npx skillfullstack add nextjs" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </span>
                  )}
                </Button>
              </div>

              <div className="mt-2.5 px-2 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Auto-detects Claude, Cursor, Antigravity, or Windsurf</span>
                <span className="font-mono">Zero clone required</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="default" className="gap-2 shadow-sm">
              <a href="#skills-catalog">
                <Boxes className="w-4 h-4" />
                Explore 25 Skills Catalog
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="gap-2">
              <a
                href="https://www.npmjs.com/package/skillfullstack"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="devicon-npm-original-wordmark colored text-2xl leading-none" />
                <span>npm Package</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </Button>

            <Button asChild variant="outline" size="default" className="gap-2">
              <a
                href="https://github.com/prasangaramanpokharel/skills"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="devicon-github-original text-lg leading-none" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted-foreground" />
              </a>
            </Button>
          </div>

          {/* Trust & Proof Banner */}
          <div className="pt-8 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
            <div className="p-3.5 rounded-lg border border-border/40 bg-card/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Zero Deprecations</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-normal">
                Bundled official Next.js 16, Astro 5, and shadcn/ui v4 documentation.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border border-border/40 bg-card/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>100/100 Quality Score</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-normal">
                Statically audited with automated AST and link integrity checks.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border border-border/40 bg-card/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Boxes className="w-4 h-4 text-sky-500" />
                <span>Multi-Agent Universal</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-normal">
                One command configures Claude slash commands, Cursor .mdc rules, and workspaces.
              </p>
            </div>

            <div className="p-3.5 rounded-lg border border-border/40 bg-card/60 space-y-1">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Terminal className="w-4 h-4 text-indigo-500" />
                <span>Zero-Config CLI</span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-normal">
                Powered by npm (<code className="font-mono text-foreground font-semibold">npx skillfullstack</code>). Zero friction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Problem: Why Coding Agents Hallucinate */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <Badge variant="outline" className="text-red-500 border-red-500/30 uppercase tracking-wider text-[11px]">
              The Core Problem
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Why State-of-the-Art AI Coding Agents Still Hallucinate
            </h2>
            <p className="text-sm text-muted-foreground">
              Even frontier models (Claude 3.7, GPT-4o, Gemini 2.0 Pro) fail in production software engineering due to three architectural blind spots:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/60 bg-card/80">
              <CardHeader className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-semibold">1. Training Cutoffs & API Drift</CardTitle>
                <CardDescription className="text-xs">
                  Frameworks evolve far faster than model weights are retrained.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                <p>
                  Models output obsolete Next.js 13 <code className="text-foreground font-mono">revalidate</code> patterns instead of Next.js 16 <code className="text-foreground font-mono">&quot;use cache&quot;</code>, deprecated Tailwind v3 config files instead of Tailwind v4 CSS theme directives, or outdated Cloudflare Service Worker syntax instead of ES modules.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/80">
              <CardHeader className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                  <Cpu className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-semibold">2. Context Window Starvation</CardTitle>
                <CardDescription className="text-xs">
                  Pasting entire web docs degrades reasoning quality and spikes API bills.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                <p>
                  Dumping a 10,000-line documentation website into prompt context burns millions of tokens, slows response latency, and causes the agent to lose focus on subtle architectural requirements.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card/80">
              <CardHeader className="space-y-2">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-500">
                  <Lock className="w-5 h-5" />
                </div>
                <CardTitle className="text-base font-semibold">3. Lack of Architectural Guardrails</CardTitle>
                <CardDescription className="text-xs">
                  LLMs default to naive, fragile &quot;happy path&quot; code snippets.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground leading-relaxed space-y-2">
                <p>
                  Models omit multi-tenant Row Level Security (RLS), miss composite foreign keys, leak server secrets across client boundaries via missing Taint APIs, and omit idempotency keys on payment transactions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. The Solution: SkillFullStack Engine Architecture */}
      <section className="py-16 md:py-24 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Engine Architecture
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              The SkillFullStack Agent Skills Engine
            </h2>
            <p className="text-sm text-muted-foreground">
              Conforming to the open Agent Skills standard (<code className="font-mono text-foreground font-semibold">SKILL.md</code>), SkillFullStack delivers deterministic, offline ground truth directly into your agent&apos;s workspace.
            </p>
          </div>

          {/* Architecture Topology Visualizer */}
          <div className="max-w-3xl mx-auto rounded-xl border border-border/70 bg-card p-6 font-mono text-xs shadow-md space-y-6">
            <div className="border border-border/60 rounded-lg p-4 bg-muted/30 text-center">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground block mb-1">
                Your Workspace
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2 text-foreground font-medium">
                <span className="px-2.5 py-1 rounded bg-background border border-border">.claude/skills/</span>
                <span className="text-muted-foreground">•</span>
                <span className="px-2.5 py-1 rounded bg-background border border-border">.cursor/rules/</span>
                <span className="text-muted-foreground">•</span>
                <span className="px-2.5 py-1 rounded bg-background border border-border">.agent/skills/</span>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 text-primary">
              <span className="text-xs font-sans font-semibold">▲ npx skillfullstack add &lt;skill&gt;</span>
              <div className="w-0.5 h-6 bg-primary/40" />
            </div>

            <div className="border border-primary/30 bg-primary/5 rounded-lg p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-primary text-xs uppercase tracking-wider">
                  skillfullstack CLI (npm)
                </span>
                <Badge variant="outline" className="text-[10px] h-5 border-primary/30">
                  Zero Config
                </Badge>
              </div>
              <ul className="text-muted-foreground text-xs space-y-1 list-disc list-inside">
                <li>Auto-detects active agent environment (Claude Code, Cursor, Antigravity, Windsurf)</li>
                <li>Atomically copies complete skill tree (no broken links)</li>
                <li>Registers native slash commands and auto-completing rulesets</li>
              </ul>
            </div>

            <div className="flex flex-col items-center justify-center gap-1 text-primary">
              <div className="w-0.5 h-6 bg-primary/40" />
            </div>

            <div className="border border-border/60 rounded-lg p-4 bg-muted/30 space-y-3">
              <span className="font-semibold text-foreground text-xs uppercase tracking-wider block">
                SkillFullStack Production Repository
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-muted-foreground">
                <div className="p-2 rounded bg-background border border-border/40">
                  <span className="font-semibold text-foreground">SKILL.md</span>: High-density prompt &amp; slash commands
                </div>
                <div className="p-2 rounded bg-background border border-border/40">
                  <span className="font-semibold text-foreground">references/</span>: Deep architecture &amp; security specs
                </div>
                <div className="p-2 rounded bg-background border border-border/40">
                  <span className="font-semibold text-foreground">assets/</span>: 400+ offline official vendor docs
                </div>
                <div className="p-2 rounded bg-background border border-border/40">
                  <span className="font-semibold text-foreground">scripts/ &amp; evals/</span>: Deterministic linters &amp; test suites
                </div>
              </div>
            </div>
          </div>

          {/* Three Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="p-6 rounded-xl border border-border/60 bg-card space-y-3">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-foreground">1. Offline Vendor Documentation</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Full, un-truncated official markdown docs mirrored directly from vendor endpoints (Next.js, Astro, Cloudflare, shadcn/ui). Agents read local disk files with zero 404s and 0ms latency.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border/60 bg-card space-y-3">
              <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-500">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-foreground">2. High-Density References</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Production-hardened design patterns, database normalization rules, OWASP mitigations, distributed queue topologies, and idempotency keys to enforce bulletproof architecture.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-border/60 bg-card space-y-3">
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                <TestTube2 className="w-4 h-4" />
              </div>
              <h3 className="text-base font-semibold text-foreground">3. Deterministic Validation Scripts</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Python and bash scripts bundled with each skill allowing your agent to lint, audit, and benchmark its own output before opening a pull request.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Complete Skills Catalog (25 Skills) */}
      <section id="skills-catalog" className="py-16 md:py-24 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
                Production Catalog
              </Badge>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
                25 Verified Production Skills
              </h2>
              <p className="text-sm text-muted-foreground max-w-xl">
                Filter by engineering domain or search by framework, tool, or slash command:
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search skills, commands, tech..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 text-xs h-9 bg-card"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-border/40 pb-4">
            {categoriesList.map((cat) => {
              const Icon = cat.icon
              const isSelected = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                    isSelected
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              )
            })}
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <Card
                key={skill.id}
                className="group border-border/60 hover:border-primary/40 transition-all duration-200 bg-card flex flex-col justify-between"
              >
                <CardHeader className="space-y-3 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-base font-bold text-foreground">
                        {skill.name}
                      </span>
                      <Badge variant="outline" className="text-[10px] font-mono h-4 px-1.5 py-0 border-border">
                        {skill.version}
                      </Badge>
                    </div>

                    {skill.docBadge && (
                      <Badge variant="secondary" className="text-[10px] h-5 font-medium">
                        {skill.docBadge}
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                    {skill.scope}
                  </p>
                </CardHeader>

                <CardContent className="space-y-4 pt-0">
                  {/* Slash Commands Badges */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider block">
                      Slash Commands
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {skill.slashCommands.slice(0, 4).map((cmd) => (
                        <button
                          key={cmd}
                          onClick={() => handleCopy(cmd)}
                          title="Click to copy command"
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-muted hover:bg-muted/80 text-foreground transition-colors border border-border/40 inline-flex items-center gap-1"
                        >
                          <span>{cmd}</span>
                          {copiedCmd === cmd ? (
                            <Check className="w-2.5 h-2.5 text-emerald-500" />
                          ) : null}
                        </button>
                      ))}
                      {skill.slashCommands.length > 4 && (
                        <span className="text-[10px] font-mono text-muted-foreground self-center px-1">
                          +{skill.slashCommands.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Copy Install Command */}
                  <div className="pt-2 border-t border-border/40 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground truncate">
                      npx skillfullstack add {skill.name}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleCopy(`npx skillfullstack add ${skill.name}`)}
                      className="h-7 px-2 text-xs shrink-0"
                    >
                      {copiedCmd === `npx skillfullstack add ${skill.name}` ? (
                        <span className="text-emerald-500 inline-flex items-center gap-1">
                          <Check className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1">
                          <Copy className="w-3 h-3" /> Copy
                        </span>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredSkills.length === 0 && (
            <div className="text-center py-12 border border-dashed rounded-xl space-y-2">
              <p className="text-sm font-medium text-foreground">No skills match &quot;{searchQuery}&quot;</p>
              <p className="text-xs text-muted-foreground">Try searching for keywords like nextjs, redis, or cloudflare.</p>
              <Button size="sm" variant="outline" onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}>
                Reset Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* 6. Multi-Agent Native Compatibility Matrix */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Universal Standards
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Multi-Agent Native Compatibility Matrix
            </h2>
            <p className="text-sm text-muted-foreground">
              Install once. SkillFullStack automatically maps commands and rules into your agent&apos;s native format:
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60 bg-card shadow-sm">
            <table className="w-full text-xs text-left">
              <thead className="bg-muted/50 border-b border-border/60 text-muted-foreground font-semibold">
                <tr>
                  <th className="py-3 px-4">Environment</th>
                  <th className="py-3 px-4">Target Skill Directory</th>
                  <th className="py-3 px-4">Slash Commands / Rules Format</th>
                  <th className="py-3 px-4 text-center">Auto-Detected</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40 font-mono">
                <tr>
                  <td className="py-3.5 px-4 font-sans font-semibold text-foreground flex items-center gap-2">
                    <Laptop className="w-4 h-4 text-primary" /> Claude Code
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">.claude/skills/&lt;skill&gt;/</td>
                  <td className="py-3.5 px-4 text-foreground font-medium">.claude/commands/&lt;skill&gt;.md</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Yes
                    </Badge>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-sans font-semibold text-foreground flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-indigo-500" /> Cursor IDE
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">.cursor/skills/&lt;skill&gt;/</td>
                  <td className="py-3.5 px-4 text-foreground font-medium">.cursor/rules/&lt;skill&gt;.mdc</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Yes
                    </Badge>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-sans font-semibold text-foreground flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-500" /> Google Antigravity
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">.agent/skills/&lt;skill&gt;/</td>
                  <td className="py-3.5 px-4 text-foreground font-medium">~/.gemini/antigravity/skills/</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Yes
                    </Badge>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-sans font-semibold text-foreground flex items-center gap-2">
                    <Bot className="w-4 h-4 text-amber-500" /> Windsurf (Codeium)
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">.windsurf/skills/&lt;skill&gt;/</td>
                  <td className="py-3.5 px-4 text-foreground font-medium">.windsurf/rules/&lt;skill&gt;.md</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Yes
                    </Badge>
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-sans font-semibold text-foreground flex items-center gap-2">
                    <i className="devicon-github-original text-sm" /> GitHub Copilot
                  </td>
                  <td className="py-3.5 px-4 text-muted-foreground">.github/skills/&lt;skill&gt;/</td>
                  <td className="py-3.5 px-4 text-foreground font-medium">Workspace instructions</td>
                  <td className="py-3.5 px-4 text-center">
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Yes
                    </Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. CLI Guide & Commands */}
      <section id="cli-guide" className="py-16 md:py-24 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Zero-Dependency CLI
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              The <code className="font-mono text-primary">skillfullstack</code> CLI Guide
            </h2>
            <p className="text-sm text-muted-foreground">
              Run directly with <code className="font-mono text-foreground font-semibold">npx</code> without a permanent global install:
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Terminal Command Examples */}
            <div className="rounded-xl border border-border/70 bg-card p-4 sm:p-6 font-mono text-xs shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-border/40 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  <span className="text-muted-foreground text-[11px] ml-1">Terminal</span>
                </div>
                <span className="text-[10px] text-muted-foreground">bash</span>
              </div>

              <div className="space-y-4 text-muted-foreground">
                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground/70 font-sans block">
                    # 1. Add single or multiple skills:
                  </span>
                  <div className="text-foreground flex items-center justify-between">
                    <span>npx skillfullstack add nextjs astro</span>
                    <button
                      onClick={() => handleCopy("npx skillfullstack add nextjs astro")}
                      className="text-muted-foreground hover:text-foreground text-[10px]"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground/70 font-sans block">
                    # 2. Inspect your repository and auto-suggest skills:
                  </span>
                  <div className="text-foreground flex items-center justify-between">
                    <span>npx skillfullstack init</span>
                    <button
                      onClick={() => handleCopy("npx skillfullstack init")}
                      className="text-muted-foreground hover:text-foreground text-[10px]"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground/70 font-sans block">
                    # 3. Explicitly target a specific agent:
                  </span>
                  <div className="text-foreground flex items-center justify-between">
                    <span>npx skillfullstack add shadcn-ui --agent=cursor</span>
                    <button
                      onClick={() => handleCopy("npx skillfullstack add shadcn-ui --agent=cursor")}
                      className="text-muted-foreground hover:text-foreground text-[10px]"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground/70 font-sans block">
                    # 4. Search catalog by capability:
                  </span>
                  <div className="text-foreground flex items-center justify-between">
                    <span>npx skillfullstack search &quot;redis&quot;</span>
                    <button
                      onClick={() => handleCopy('npx skillfullstack search "redis"')}
                      className="text-muted-foreground hover:text-foreground text-[10px]"
                    >
                      Copy
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[11px] text-muted-foreground/70 font-sans block">
                    # 5. Inspect full metadata &amp; slash commands:
                  </span>
                  <div className="text-foreground flex items-center justify-between">
                    <span>npx skillfullstack info cloudflare</span>
                    <button
                      onClick={() => handleCopy("npx skillfullstack info cloudflare")}
                      className="text-muted-foreground hover:text-foreground text-[10px]"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* CLI Options Table */}
            <div className="space-y-4">
              <h3 className="text-base font-semibold text-foreground">CLI Options Reference</h3>
              <div className="overflow-x-auto rounded-xl border border-border/60 bg-card">
                <table className="w-full text-xs text-left">
                  <thead className="bg-muted/50 border-b border-border/60 text-muted-foreground font-semibold">
                    <tr>
                      <th className="py-2.5 px-3">Option</th>
                      <th className="py-2.5 px-3">Flag</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3">Default</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40 font-mono text-[11px]">
                    <tr>
                      <td className="py-2.5 px-3 text-foreground font-semibold">--agent</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-a</td>
                      <td className="py-2.5 px-3 font-sans text-muted-foreground">Target agent (claude, cursor, antigravity, windsurf, copilot)</td>
                      <td className="py-2.5 px-3 text-primary">Auto-detected</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 text-foreground font-semibold">--dir</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-d</td>
                      <td className="py-2.5 px-3 font-sans text-muted-foreground">Custom destination directory</td>
                      <td className="py-2.5 px-3 text-muted-foreground">Standard agent path</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 text-foreground font-semibold">--taxonomy</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-t</td>
                      <td className="py-2.5 px-3 font-sans text-muted-foreground">Filter list by category (frontend, backend, etc.)</td>
                      <td className="py-2.5 px-3 text-muted-foreground">All</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 text-foreground font-semibold">--json</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-</td>
                      <td className="py-2.5 px-3 font-sans text-muted-foreground">Output catalog in machine-readable JSON format</td>
                      <td className="py-2.5 px-3 text-muted-foreground">false</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 text-foreground font-semibold">--help</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-h</td>
                      <td className="py-2.5 px-3 font-sans text-muted-foreground">Display interactive CLI help manual</td>
                      <td className="py-2.5 px-3 text-muted-foreground">-</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Comparison Table: Generic LLM vs SkillFullStack */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-muted/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Head-to-Head Comparison
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Generic LLM Coding vs. SkillFullStack Powered Agent
            </h2>
            <p className="text-sm text-muted-foreground">
              See the measurable difference between standard prompting and grounded offline skill execution:
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border/60 bg-card shadow-sm">
            <table className="w-full text-xs text-left">
              <thead className="bg-muted/50 border-b border-border/60 text-muted-foreground font-semibold">
                <tr>
                  <th className="py-3 px-4 w-1/4">Capability</th>
                  <th className="py-3 px-4 w-1/3 text-muted-foreground">Generic AI Coding Agent</th>
                  <th className="py-3 px-4 text-foreground font-bold bg-primary/5">
                    Agent Powered by SkillFullStack
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/40">
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Documentation Access</td>
                  <td className="py-3 px-4 text-muted-foreground">Outdated training weights (2023-2024)</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ Bundled official vendor markdown docs (2025-2026)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Next.js 16 &quot;use cache&quot;</td>
                  <td className="py-3 px-4 text-muted-foreground">Frequently hallucinates Next 13 revalidate</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ Writes exact Next 16 cache life and tag directives
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Database Schema Design</td>
                  <td className="py-3 px-4 text-muted-foreground">Flawed foreign keys; unindexed queries</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ 3NF/BCNF schemas, composite FKs, RLS, GiST constraints
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">API Architecture</td>
                  <td className="py-3 px-4 text-muted-foreground">Inconsistent JSON error structures</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ OpenAPI 3.2.1 contract-first with RFC 9457 errors
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Cloudflare Workers</td>
                  <td className="py-3 px-4 text-muted-foreground">Legacy Service Worker syntax</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ Modern ES Modules with hyperdrive, D1, and R2 bindings
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Security Auditing</td>
                  <td className="py-3 px-4 text-muted-foreground">Misses prompt injection and taint leaks</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ Enforces server-only boundaries, Taint APIs, and CSP
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-foreground">Slash Commands</td>
                  <td className="py-3 px-4 text-muted-foreground">None; manual prompt engineering required</td>
                  <td className="py-3 px-4 text-emerald-600 dark:text-emerald-400 font-medium bg-primary/5">
                    ✓ Over 80+ auto-completing domain slash commands
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. 60-Second Developer Quickstart */}
      <section id="quickstart" className="py-16 md:py-24 border-b border-border/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Fast Onboarding
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Developer Quickstart in 60 Seconds
            </h2>
            <p className="text-sm text-muted-foreground">
              Three simple steps to zero-hallucination agent engineering:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-border/60 bg-card">
              <CardHeader className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                  1
                </div>
                <CardTitle className="text-base font-semibold">Install with npx</CardTitle>
                <CardDescription className="text-xs">
                  Run the CLI in your existing repository:
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="p-2.5 rounded bg-muted/60 font-mono text-[11px] text-foreground flex items-center justify-between">
                  <span>npx skillfullstack add nextjs</span>
                  <button onClick={() => handleCopy("npx skillfullstack add nextjs")} className="text-muted-foreground hover:text-foreground">
                    <Copy className="w-3 h-3" />
                  </button>
                </div>
                <p className="text-muted-foreground text-[11px]">
                  Copies the full skill tree into your agent&apos;s rules directory.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card">
              <CardHeader className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                  2
                </div>
                <CardTitle className="text-base font-semibold">Open Your Agent</CardTitle>
                <CardDescription className="text-xs">
                  Claude Code, Cursor, Antigravity, or Windsurf.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="p-2.5 rounded bg-muted/60 font-mono text-[11px] text-foreground">
                  $ claude # or cursor .
                </div>
                <p className="text-muted-foreground text-[11px]">
                  Your agent automatically discovers the registered slash commands and local vendor documentation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/60 bg-card">
              <CardHeader className="space-y-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                  3
                </div>
                <CardTitle className="text-base font-semibold">Trigger Slash Command</CardTitle>
                <CardDescription className="text-xs">
                  Execute engineering tasks with exact precision.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                <div className="p-2.5 rounded bg-muted/60 font-mono text-[11px] text-foreground space-y-1">
                  <span className="text-primary font-bold">/nextjs-audit</span>
                  <p className="text-muted-foreground text-[10px] line-clamp-2">
                    Review /app structure for DAL, Taint APIs &amp; Next 16 caching.
                  </p>
                </div>
                <p className="text-muted-foreground text-[11px]">
                  The agent consults offline docs and enforces strict production standards.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions (FAQ) */}
      <section className="py-16 md:py-24 border-b border-border/40 bg-muted/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <Badge variant="outline" className="text-primary border-primary/30 uppercase tracking-wider text-[11px]">
              Got Questions?
            </Badge>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the open Agent Skills standard?",
                a: "The Agent Skills standard (SKILL.md) is an open specification for packaging domain knowledge, instructions, checklists, and commands for AI coding assistants. SkillFullStack extends this standard by bundling offline documentation assets (assets/), diagnostic scripts (scripts/), and evaluation suites (evals/).",
              },
              {
                q: "Does SkillFullStack require an account or API key?",
                a: "No! SkillFullStack is 100% open-source and free. The CLI (skillfullstack on npm) downloads files directly from the public GitHub repository or installs from the bundled npm package with zero friction.",
              },
              {
                q: "Can I install multiple skills at once?",
                a: "Yes. Simply specify multiple skill names separated by spaces, e.g.: npx skillfullstack add astro cloudflare databaseArchitecture",
              },
              {
                q: "How do I update installed skills to the newest version?",
                a: "Simply re-run the add command with @latest: npx skillfullstack@latest add nextjs",
              },
              {
                q: "Can I contribute new skills to the SkillFullStack repository?",
                a: "Yes! SkillFullStack provides an automated skill scaffolding script and a strict 100-point validation suite: python3 scripts/scaffoldSkill.py --name mySkill --taxonomy backend, followed by python3 scripts/validateSkills.py --strict.",
              },
            ].map((faq, idx) => {
              const isOpen = activeFaq === idx
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-border/60 bg-card overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-foreground hover:text-primary transition-colors"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4 shrink-0 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="w-4 h-4 shrink-0 text-muted-foreground" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs text-muted-foreground leading-relaxed border-t border-border/30 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* 11. Final Call-to-Action Banner */}
      <section className="py-20 md:py-28 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative">
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground">
            Eliminate AI Hallucinations in Your Codebase Today.
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Equip your agent with verified 2026 engineering standards, offline documentation, and strict architectural guardrails.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="gap-2 font-mono text-xs sm:text-sm px-6 h-11 shadow-md"
              onClick={() => handleCopy("npx skillfullstack add nextjs")}
            >
              <Terminal className="w-4 h-4" />
              <span>npx skillfullstack add nextjs</span>
              {copiedCmd === "npx skillfullstack add nextjs" ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-primary-foreground/70" />
              )}
            </Button>

            <Button asChild variant="outline" size="lg" className="h-11 px-5 gap-2">
              <a
                href="https://www.npmjs.com/package/skillfullstack"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="devicon-npm-original-wordmark colored text-3xl leading-none" />
                <span>View on npm</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </a>
            </Button>

            <Button asChild variant="outline" size="lg" className="h-11 px-5 gap-2">
              <a
                href="https://github.com/prasangaramanpokharel/skills"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="devicon-github-original text-xl leading-none" />
                <span>Star on GitHub</span>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground" />
              </a>
            </Button>
          </div>

          <div className="pt-6 text-xs text-muted-foreground flex items-center justify-center gap-2">
            <span>Created by Prasanga Raman Pokharel</span>
            <span>•</span>
            <Link href="/" className="hover:text-foreground underline underline-offset-2">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
