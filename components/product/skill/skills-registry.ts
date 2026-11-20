// Canonical skills registry loaded from https://raw.githubusercontent.com/prasangaramanpokharel/skills/refs/heads/main/.skillsRegistry/catalog.json

export interface CatalogSkill {
  name: string
  taxonomy: string
  path: string
  description: string
  version: string
  docs: string
  verified_date: string
  commands: string[]
  slashCommands: string[]
  downloads: string
  sparkline: number[]
}

export const GITHUB_CATALOG_URL =
  "https://raw.githubusercontent.com/prasangaramanpokharel/skills/refs/heads/main/.skillsRegistry/catalog.json"

export function getSkillCommands(skill: { name: string; commands?: string[]; slashCommands?: string[] }): string[] {
  if (skill.commands && skill.commands.length > 0) return skill.commands
  if (skill.slashCommands && skill.slashCommands.length > 0) return skill.slashCommands

  // Dynamically generate default commands if missing for any skill
  const kebab = skill.name
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase()

  return [
    `/${kebab}`,
    `/${kebab}-setup`,
    `/${kebab}-audit`,
  ]
}

export const RAW_CATALOG_DATA: CatalogSkill[] = [
  {
    "name": "shadcn-ui",
    "taxonomy": "frontend",
    "path": "skills/frontend/shadcn-ui",
    "description": "High-density guide and automation for shadcn/ui v4. Supports adding atomic primitives, complex blocks, direct component MDX retrieval, and CVA composition. Use when building or styling UI with React, Next.js, and Tailwind CSS.",
    "version": "v4",
    "docs": "https://ui.shadcn.com/docs",
    "verified_date": "2026-11-15",
    "commands": [
      "/shadcn-add",
      "/shadcn-ai",
      "/shadcn-theme",
      "/shadcn-diff"
    ],
    "slashCommands": [
      "/shadcn-add",
      "/shadcn-ai",
      "/shadcn-theme",
      "/shadcn-diff"
    ],
    "downloads": "2.4M",
    "sparkline": [
      40,
      55,
      70,
      85,
      92,
      100
    ]
  },
  {
    "name": "upstash",
    "taxonomy": "backend",
    "path": "skills/backend/upstash",
    "description": "Production serverless Redis, Vector, QStash messaging, durable Workflows, and Ratelimit. Use when implementing serverless caching, rate limiting LLM APIs, queuing asynchronous background tasks, or building durable step-function workflows.",
    "version": "2026.x",
    "docs": "https://upstash.com/docs",
    "verified_date": "2026-11-15",
    "commands": [
      "/upstash-redis",
      "/upstash-ratelimit",
      "/upstash-workflow"
    ],
    "slashCommands": [
      "/upstash-redis",
      "/upstash-ratelimit",
      "/upstash-workflow"
    ],
    "downloads": "1.1M",
    "sparkline": [
      30,
      45,
      60,
      75,
      88,
      95
    ]
  },
  {
    "name": "mcpServerDevelopment",
    "taxonomy": "dataAi",
    "path": "skills/dataAi/mcpServerDevelopment",
    "description": "Build Model Context Protocol (MCP) servers exposing tools, resources, and prompt templates to AI agents. Use when connecting Claude, Cursor, or custom agents to databases, APIs, and local services via stdio or SSE.",
    "version": "1.x",
    "docs": "https://modelcontextprotocol.io",
    "verified_date": "2026-11-15",
    "commands": [
      "/mcp-server",
      "/mcp-tool",
      "/mcp-resource"
    ],
    "slashCommands": [
      "/mcp-server",
      "/mcp-tool",
      "/mcp-resource"
    ],
    "downloads": "1.8M",
    "sparkline": [
      20,
      40,
      65,
      80,
      95,
      110
    ]
  },
  {
    "name": "ragPipelineProduction",
    "taxonomy": "dataAi",
    "path": "skills/dataAi/ragPipelineProduction",
    "description": "Production-grade RAG pipeline implementing BM25 and dense vector hybrid search, Reciprocal Rank Fusion (RRF), cross-encoder reranking (Cohere/BGE), and semantic caching. Use when building reliable, hallucination-resistant retrieval systems.",
    "version": "2.x",
    "docs": "https://docs.cohere.com/docs/reranking",
    "verified_date": "2026-11-15",
    "commands": [
      "/rag-pipeline",
      "/rag-hybrid",
      "/rag-rerank"
    ],
    "slashCommands": [
      "/rag-pipeline",
      "/rag-hybrid",
      "/rag-rerank"
    ],
    "downloads": "950K",
    "sparkline": [
      35,
      50,
      60,
      72,
      85,
      90
    ]
  },
  {
    "name": "generativeUi",
    "taxonomy": "frontend",
    "path": "skills/frontend/generativeUi",
    "description": "Stream interactive React components from LLMs using Vercel AI SDK, tool invocations, and createDataStreamResponse. Use when replacing text-only chat with dynamic charts, cards, confirmation forms, and interactive UI widgets.",
    "version": "v4",
    "docs": "https://sdk.vercel.ai/docs",
    "verified_date": "2026-11-15",
    "commands": [
      "/genui-stream",
      "/genui-tool"
    ],
    "slashCommands": [
      "/genui-stream",
      "/genui-tool"
    ],
    "downloads": "1.3M",
    "sparkline": [
      45,
      60,
      70,
      80,
      90,
      105
    ]
  },
  {
    "name": "durableBackgroundJobs",
    "taxonomy": "backend",
    "path": "skills/backend/durableBackgroundJobs",
    "description": "Durable background execution, long-running agent workflows, and zero-timeout event orchestration with Inngest, Trigger.dev v3, and Upstash Workflow. Use when running multi-step AI tasks, retries, and sleep delays in serverless environments.",
    "version": "3.x",
    "docs": "https://www.inngest.com/docs",
    "verified_date": "2026-11-15",
    "commands": [
      "/jobs-workflow",
      "/jobs-step",
      "/jobs-cron"
    ],
    "slashCommands": [
      "/jobs-workflow",
      "/jobs-step",
      "/jobs-cron"
    ],
    "downloads": "820K",
    "sparkline": [
      25,
      40,
      55,
      68,
      78,
      85
    ]
  },
  {
    "name": "llmSecurityRedteaming",
    "taxonomy": "securityQa",
    "path": "skills/securityQa/llmSecurityRedteaming",
    "description": "Defend and red-team LLM applications against OWASP Top 10 vulnerabilities, direct/indirect prompt injection, excessive agency (LLM03), PII leakage, and data exfiltration. Use when hardening agentic tool calling and user prompts in production.",
    "version": "2026.x",
    "docs": "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
    "verified_date": "2026-11-15",
    "commands": [
      "/llm-redteam",
      "/llm-jailbreak"
    ],
    "slashCommands": [
      "/llm-redteam",
      "/llm-jailbreak"
    ],
    "downloads": "1.2M",
    "sparkline": [
      30,
      48,
      62,
      85,
      95,
      115
    ]
  },
  {
    "name": "promptEvalTesting",
    "taxonomy": "foundation",
    "path": "skills/foundation/promptEvalTesting",
    "description": "CI/CD prompt regression testing, evaluation harnesses, and LLM-as-a-judge metrics with Promptfoo and DeepEval. Use when testing prompt changes, preventing regressions, and asserting accuracy before merging.",
    "version": "latest",
    "docs": "https://www.promptfoo.dev/docs",
    "verified_date": "2026-11-15",
    "commands": [
      "/prompt-eval",
      "/prompt-judge"
    ],
    "slashCommands": [
      "/prompt-eval",
      "/prompt-judge"
    ],
    "downloads": "740K",
    "sparkline": [
      20,
      35,
      50,
      65,
      75,
      82
    ]
  },
  {
    "name": "golangStandard",
    "taxonomy": "backend",
    "path": "skills/backend/golangStandard",
    "description": "Production-grade Go engineering standards. Implements log/slog structured logging, context propagation, explicit error wrapping with %w, errgroup structured concurrency, and clean internal domain layouts.",
    "version": "1.23+",
    "docs": "https://go.dev/doc/",
    "verified_date": "2026-11-16",
    "commands": [
      "/go-standard",
      "/go-slog",
      "/go-concurrency"
    ],
    "slashCommands": [
      "/go-standard",
      "/go-slog",
      "/go-concurrency"
    ],
    "downloads": "1.5M",
    "sparkline": [
      50,
      65,
      75,
      88,
      98,
      110
    ]
  },
  {
    "name": "pythonStandard",
    "taxonomy": "backend",
    "path": "skills/backend/pythonStandard",
    "description": "Modern production Python engineering standards with Astral uv toolchain, Ruff linter/formatter, Pydantic v2 core models, strict mypy type checking, and asyncio.TaskGroup structured concurrency.",
    "version": "3.12+",
    "docs": "https://docs.astral.sh/uv/",
    "verified_date": "2026-11-16",
    "commands": [
      "/python-standard",
      "/python-uv",
      "/python-typing"
    ],
    "slashCommands": [
      "/python-standard",
      "/python-uv",
      "/python-typing"
    ],
    "downloads": "1.7M",
    "sparkline": [
      55,
      70,
      80,
      92,
      105,
      120
    ]
  },
  {
    "name": "tsxReactStandard",
    "taxonomy": "frontend",
    "path": "skills/frontend/tsxReactStandard",
    "description": "Modern TypeScript and React 19 production engineering standards. Implements strict discriminated unions for state, native ref props (no forwardRef), Server Actions, strict tsconfig rules, and discards React.FC and TS enums.",
    "version": "React 19 / TS 5+",
    "docs": "https://react.dev/",
    "verified_date": "2026-11-16",
    "commands": [
      "/react-standard",
      "/react-action"
    ],
    "slashCommands": [
      "/react-standard",
      "/react-action"
    ],
    "downloads": "2.1M",
    "sparkline": [
      60,
      75,
      90,
      105,
      118,
      130
    ]
  },
  {
    "name": "nextjs",
    "taxonomy": "frontend",
    "path": "skills/frontend/nextjs",
    "description": "Production Next.js App Router engineering and readiness checklist. Covers Server Components vs Client boundaries, Data Access Layer (DAL), taint APIs, CSP security headers, metadata SEO, OpenTelemetry, bundle optimization, and standalone Docker deployment.",
    "version": "16.x",
    "docs": "https://nextjs.org/docs/app",
    "verified_date": "2026-11-17",
    "commands": [
      "/nextjs-production",
      "/nextjs-rsc",
      "/nextjs-dal",
      "/nextjs-security",
      "/nextjs-metadata",
      "/nextjs-features"
    ],
    "slashCommands": [
      "/nextjs-production",
      "/nextjs-rsc",
      "/nextjs-dal",
      "/nextjs-security",
      "/nextjs-metadata",
      "/nextjs-features"
    ],
    "downloads": "3.2M",
    "sparkline": [
      70,
      95,
      120,
      145,
      160,
      180
    ]
  },
  {
    "name": "githubAction",
    "taxonomy": "github",
    "path": "skills/github/githubAction",
    "description": "Design and implement production GitHub Actions CI/CD workflows. Supports matrix builds, concurrency cancelation, dependency caching, least-privilege permissions, and commit SHA action pinning. Commands: /github-action, /github-ci, /github-cd.",
    "version": "v2",
    "docs": "https://docs.github.com/en/actions",
    "verified_date": "2026-11-16",
    "commands": [
      "/github-action",
      "/github-ci",
      "/github-cd"
    ],
    "slashCommands": [
      "/github-action",
      "/github-ci",
      "/github-cd"
    ],
    "downloads": "1.9M",
    "sparkline": [
      40,
      60,
      75,
      90,
      102,
      115
    ]
  },
  {
    "name": "githubSetup",
    "taxonomy": "github",
    "path": "skills/github/githubSetup",
    "description": "Audit, initialize, and configure GitHub repositories, modern rulesets, branch protections, and organization foundations. Commands: /github-setup, /github-repository, /github-ruleset.",
    "version": "v2",
    "docs": "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets",
    "verified_date": "2026-11-16",
    "commands": [
      "/github-setup",
      "/github-repository",
      "/github-ruleset"
    ],
    "slashCommands": [
      "/github-setup",
      "/github-repository",
      "/github-ruleset"
    ],
    "downloads": "1.1M",
    "sparkline": [
      30,
      45,
      58,
      70,
      82,
      94
    ]
  },
  {
    "name": "githubSecurity",
    "taxonomy": "github",
    "path": "skills/github/githubSecurity",
    "description": "Secure repositories and software supply chains. Automates Dependabot grouping, CodeQL static analysis matrix, secret scanning push protection, and security advisories. Commands: /github-security, /github-codeql, /github-dependabot, /github-secrets.",
    "version": "v2",
    "docs": "https://docs.github.com/en/code-security",
    "verified_date": "2026-11-16",
    "commands": [
      "/github-security",
      "/github-codeql",
      "/github-dependabot",
      "/github-secrets"
    ],
    "slashCommands": [
      "/github-security",
      "/github-codeql",
      "/github-dependabot",
      "/github-secrets"
    ],
    "downloads": "1.4M",
    "sparkline": [
      35,
      52,
      68,
      85,
      98,
      112
    ]
  },
  {
    "name": "githubQuality",
    "taxonomy": "github",
    "path": "skills/github/githubQuality",
    "description": "Enforce engineering quality, pull request standards, structured code reviews, and CODEOWNERS rules. Commands: /github-quality, /github-pr, /github-codeowners.",
    "version": "v2",
    "docs": "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners",
    "verified_date": "2026-11-16",
    "commands": [
      "/github-quality",
      "/github-pr",
      "/github-codeowners"
    ],
    "slashCommands": [
      "/github-quality",
      "/github-pr",
      "/github-codeowners"
    ],
    "downloads": "1.0M",
    "sparkline": [
      25,
      38,
      52,
      65,
      78,
      88
    ]
  },
  {
    "name": "githubTeam",
    "taxonomy": "github",
    "path": "skills/github/githubTeam",
    "description": "Design and manage professional engineering team structures, permission hierarchies, onboarding checklists, and automated code review routing. Commands: /github-team, /github-team-onboarding, /github-team-roles.",
    "version": "v2",
    "docs": "https://docs.github.com/en/organizations/organizing-members-into-teams/about-teams",
    "verified_date": "2026-11-16",
    "commands": [
      "/github-team",
      "/github-team-onboarding",
      "/github-team-roles"
    ],
    "slashCommands": [
      "/github-team",
      "/github-team-onboarding",
      "/github-team-roles"
    ],
    "downloads": "880K",
    "sparkline": [
      20,
      32,
      45,
      58,
      70,
      80
    ]
  },
  {
    "name": "gitWorkflow",
    "taxonomy": "gitVersionControl",
    "path": "skills/gitVersionControl/gitWorkflow",
    "description": "Universal Git workflows, DAG manipulation, branching strategies, interactive rebasing, bisect, and conflict resolution",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/git-workflow",
      "/git-rebase",
      "/git-bisect",
      "/git-conflict"
    ],
    "slashCommands": [
      "/git-workflow",
      "/git-rebase",
      "/git-bisect",
      "/git-conflict"
    ],
    "downloads": "2.3M",
    "sparkline": [
      65,
      80,
      95,
      112,
      125,
      140
    ]
  },
  {
    "name": "testDrivenDevelopment",
    "taxonomy": "testing",
    "path": "skills/testing/testDrivenDevelopment",
    "description": "Production Test-Driven Development, test pyramid design, test doubles (mocks/stubs/fakes), and boundary value analysis",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/tdd-cycle",
      "/test-pyramid",
      "/test-doubles",
      "/test-boundary"
    ],
    "slashCommands": [
      "/tdd-cycle",
      "/test-pyramid",
      "/test-doubles",
      "/test-boundary"
    ],
    "downloads": "1.6M",
    "sparkline": [
      40,
      55,
      72,
      88,
      102,
      116
    ]
  },
  {
    "name": "requirementsEngineering",
    "taxonomy": "softwareDevelopment",
    "path": "skills/softwareDevelopment/requirementsEngineering",
    "description": "User story derivation (INVEST), BDD acceptance criteria (Given/When/Then), MoSCoW prioritization, and attack trees",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/story-format",
      "/moscow-prioritize",
      "/attack-tree",
      "/kano-analysis"
    ],
    "slashCommands": [
      "/story-format",
      "/moscow-prioritize",
      "/attack-tree",
      "/kano-analysis"
    ],
    "downloads": "920K",
    "sparkline": [
      22,
      34,
      48,
      62,
      75,
      85
    ]
  },
  {
    "name": "cicdPipeline",
    "taxonomy": "cicdDevops",
    "path": "skills/cicdDevops/cicdPipeline",
    "description": "Production CI/CD pipelines, containerization, build/test matrices, and zero-downtime deployment strategies",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/cicd-pipeline",
      "/dockerfile-audit",
      "/deploy-strategy",
      "/dora-metrics"
    ],
    "slashCommands": [
      "/cicd-pipeline",
      "/dockerfile-audit",
      "/deploy-strategy",
      "/dora-metrics"
    ],
    "downloads": "1.3M",
    "sparkline": [
      35,
      50,
      65,
      80,
      92,
      104
    ]
  },
  {
    "name": "apiEngineering",
    "taxonomy": "backend",
    "path": "skills/backend/apiEngineering",
    "description": "Enterprise API engineering framework covering contract-first OpenAPI 3.2.1, RFC 9457 errors, IETF Idempotency-Key, OWASP API Top 10, and breaking-change detection",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/api-engineering",
      "/api-design",
      "/api-crud",
      "/api-audit",
      "/api-security",
      "/api-breaking"
    ],
    "slashCommands": [
      "/api-engineering",
      "/api-design",
      "/api-crud",
      "/api-audit",
      "/api-security",
      "/api-breaking"
    ],
    "downloads": "1.4M",
    "sparkline": [
      38,
      54,
      70,
      85,
      98,
      110
    ]
  },
  {
    "name": "databaseArchitecture",
    "taxonomy": "backend",
    "path": "skills/backend/databaseArchitecture",
    "description": "Universal database architecture system: relational normalization, NoSQL/OLAP selection, sharding, ACID concurrency, and zero-downtime schema migrations",
    "version": "latest",
    "docs": "",
    "verified_date": "2026-11-16",
    "commands": [
      "/db-architecture",
      "/db-design",
      "/db-normalize",
      "/db-select",
      "/db-scale",
      "/db-audit",
      "/db-migration"
    ],
    "slashCommands": [
      "/db-architecture",
      "/db-design",
      "/db-normalize",
      "/db-select",
      "/db-scale",
      "/db-audit",
      "/db-migration"
    ],
    "downloads": "2.0M",
    "sparkline": [
      55,
      72,
      88,
      105,
      120,
      135
    ]
  },
  {
    "name": "astro",
    "taxonomy": "frontend",
    "path": "skills/frontend/astro",
    "description": "High-performance Astro 5.x engineering guide. Covers Islands architecture, Server Islands, Content Collections, Astro Actions, View Transitions, SSR/Hybrid routing, and Zero-JS baseline.",
    "version": "5.x",
    "docs": "https://docs.astro.build",
    "verified_date": "2026-11-17",
    "commands": [
      "/astro-production",
      "/astro-island",
      "/astro-server-island",
      "/astro-content",
      "/astro-action"
    ],
    "slashCommands": [
      "/astro-production",
      "/astro-island",
      "/astro-server-island",
      "/astro-content",
      "/astro-action"
    ],
    "downloads": "1.2M",
    "sparkline": [
      30,
      48,
      65,
      82,
      95,
      108
    ]
  },
  {
    "name": "cloudflare",
    "taxonomy": "devopsCloud",
    "path": "skills/devopsCloud/cloudflare",
    "description": "Master Cloudflare engineering guide. Architect, scaffold, implement, deploy, and troubleshoot applications across the entire Cloudflare ecosystem (Workers, Static Assets, D1, R2, KV, Durable Objects, Queues, Workflows, Hyperdrive, Vectorize, WAF, Tunnels, Workers AI, and Agents SDK). Supports both Wrangler CLI and cf CLI.",
    "version": "2026.x",
    "docs": "https://developers.cloudflare.com",
    "verified_date": "2026-11-17",
    "commands": [
      "/cf-architect",
      "/cf-worker",
      "/cf-database",
      "/cf-storage",
      "/cf-security",
      "/cf-ai",
      "/cf-troubleshoot"
    ],
    "slashCommands": [
      "/cf-architect",
      "/cf-worker",
      "/cf-database",
      "/cf-storage",
      "/cf-security",
      "/cf-ai",
      "/cf-troubleshoot"
    ],
    "downloads": "2.8M",
    "sparkline": [
      60,
      85,
      110,
      135,
      155,
      175
    ]
  },
  {
    "name": "openai",
    "taxonomy": "dataAi",
    "path": "skills/dataAi/openai",
    "description": "Production OpenAI engineering master guide. Implements the modern Responses API (/v1/responses), Decisions API, stateful conversations, background mode, built-in tools (web search, file search, computer use, MCP), streaming/WebSockets, mid-turn steering, multi-agent patterns, evals, fine-tuning (DPO, supervised), and Amazon Bedrock/Google Cloud deployments.",
    "version": "2026.x",
    "docs": "https://developers.openai.com/api/docs",
    "verified_date": "2026-11-19",
    "commands": [
      "/openai-responses",
      "/openai-tools",
      "/openai-state",
      "/openai-evals",
      "/openai-finetuning",
      "/openai-cloud"
    ],
    "slashCommands": [
      "/openai-responses",
      "/openai-tools",
      "/openai-state",
      "/openai-evals",
      "/openai-finetuning",
      "/openai-cloud"
    ],
    "downloads": "1.5M",
    "sparkline": [
      35,
      55,
      80,
      105,
      125,
      145
    ]
  },
  {
    "name": "internetComputer",
    "taxonomy": "devopsCloud",
    "path": "skills/devopsCloud/internetComputer",
    "description": "Master Internet Computer Protocol (ICP) engineering guide. Architect, develop, and deploy secure WebAssembly canisters in Motoko and Rust (ic-cdk), define type-safe Candid (.did) interfaces, manage orthogonal persistence and stable memory, conduct PocketIC deterministic testing, cycles management, Internet Identity, and Chain Fusion (ckBTC/EVM).",
    "version": "2026.x",
    "docs": "https://docs.internetcomputer.org",
    "verified_date": "2026-11-19",
    "commands": [
      "/icp-canister",
      "/icp-motoko",
      "/icp-rust",
      "/icp-deploy",
      "/icp-security",
      "/icp-storage",
      "/icp-chain-fusion",
      "/icp-test"
    ],
    "slashCommands": [
      "/icp-canister",
      "/icp-motoko",
      "/icp-rust",
      "/icp-deploy",
      "/icp-security",
      "/icp-storage",
      "/icp-chain-fusion",
      "/icp-test"
    ],
    "downloads": "690K",
    "sparkline": [
      15,
      28,
      42,
      58,
      72,
      80
    ]
  },
  {
    "name": "neon",
    "taxonomy": "backend",
    "path": "skills/backend/neon",
    "description": "Master Neon serverless Postgres engineering guide. Implements Lakebase Postgres, instant database branching, scale-to-zero, autoscaling, connection pooling via @neondatabase/serverless, Managed Better Auth, Neon Realtime reactive sync, neon.ts backend declaration, and framework integrations (Next.js, Astro, Node, Bun, Django).",
    "version": "2026.x",
    "docs": "https://neon.com/docs",
    "verified_date": "2026-11-19",
    "commands": [
      "/neon-branch",
      "/neon-connect",
      "/neon-auth",
      "/neon-realtime",
      "/neon-scale",
      "/neon-cli"
    ],
    "slashCommands": [
      "/neon-branch",
      "/neon-connect",
      "/neon-auth",
      "/neon-realtime",
      "/neon-scale",
      "/neon-cli"
    ],
    "downloads": "850K",
    "sparkline": [
      25,
      42,
      60,
      78,
      92,
      100
    ]
  },
  {
    "name": "vulnerabilityScanner",
    "taxonomy": "securityQa",
    "path": "skills/securityQa/vulnerabilityScanner",
    "description": "Ultra-powerful polyglot vulnerability scanner & static application security testing (SAST) skill. Detects memory corruption (Use-After-Free, buffer overflows, integer overflows, dangling pointers) across C/C++, Rust, and Go, plus application injection flaws (CWE Top 25, SQLi, RCE, SSRF, Deserialization, XSS) across Python, TypeScript, and Java. Features an autonomous multi-pass scan loop (/vuln-loop) and generates standardized defensive dossiers at reports/{vulnerability-name}/hereabout.md with line-level code traces, CVSS v4.0 scores, CWE/CVE mappings, dataflow analysis, and copy-paste secure remediations.",
    "version": "2026.x",
    "docs": "https://cwe.mitre.org/top25",
    "verified_date": "2026-11-19",
    "commands": [
      "/vuln-scan",
      "/vuln-loop",
      "/vuln-memory",
      "/vuln-cwe",
      "/vuln-report",
      "/vuln-remediate",
      "/vuln-audit"
    ],
    "slashCommands": [
      "/vuln-scan",
      "/vuln-loop",
      "/vuln-memory",
      "/vuln-cwe",
      "/vuln-report",
      "/vuln-remediate",
      "/vuln-audit"
    ],
    "downloads": "910K",
    "sparkline": [
      20,
      35,
      55,
      75,
      90,
      105
    ]
  },
  {
    "name": "compliance",
    "taxonomy": "foundation",
    "path": "skills/foundation/compliance",
    "description": "Universal AI Compliance Engineer skill. Dynamically ingests any target skill from the catalog (e.g. nextjs, astro, apiEngineering, cloudflare, internetComputer, vulnerabilityScanner) or prompts developer input, deconstructs its rules, anti-patterns, and directives into an atomic compliance matrix, and audits the codebase file-by-file and function-by-function. Enforces a zero-stopping continuous verification loop that does not terminate until 100% compliance is reached. Dynamically adapts to execution environments by orchestrating multi-agent swarms in Google Antigravity or running deterministic verification loops in Claude Code, Cursor, and Windsurf, producing certified reports at compliance-report.md.",
    "version": "2026.x",
    "docs": "https://iso25000.com/index.php/en/iso-25000-standards/iso-25010",
    "verified_date": "2026-11-19",
    "commands": [
      "/compliance-audit",
      "/compliance-fix",
      "/compliance-loop",
      "/compliance-matrix",
      "/compliance-swarm",
      "/compliance-verify"
    ],
    "slashCommands": [
      "/compliance-audit",
      "/compliance-fix",
      "/compliance-loop",
      "/compliance-matrix",
      "/compliance-swarm",
      "/compliance-verify"
    ],
    "downloads": "650K",
    "sparkline": [
      18,
      30,
      45,
      62,
      78,
      88
    ]
  },
  {
    "name": "webEngineering",
    "taxonomy": "frontend",
    "path": "skills/frontend/webEngineering",
    "description": "Complete web engineering and pre-flight production checklist skill. Covers exhaustive launch readiness (Legal, GDPR cookie consent, security headers, observability), modern technical SEO and AI agent discovery (llms.txt, AI crawler robots.txt, JSON-LD, Open Graph), Core Web Vitals optimization (LCP <= 2.5s, INP <= 200ms, CLS <= 0.1, caching hierarchies), automated testing (WCAG 2.2 AA accessibility, Playwright E2E), and production API latency/contract standards (RFC 9457 Problem Details, p95/p99 latency budgets, idempotency keys).",
    "version": "2026.x",
    "docs": "https://web.dev",
    "verified_date": "2026-11-19",
    "commands": [
      "/web-checklist",
      "/web-seo",
      "/web-performance",
      "/web-testing",
      "/web-api",
      "/web-audit"
    ],
    "slashCommands": [
      "/web-checklist",
      "/web-seo",
      "/web-performance",
      "/web-testing",
      "/web-api",
      "/web-audit"
    ],
    "downloads": "620K",
    "sparkline": [
      15,
      28,
      40,
      55,
      68,
      78
    ]
  }
]

export const TAXONOMY_LABELS: Record<string, string> = {
  all: "All Skills (" + RAW_CATALOG_DATA.length + ")",
  frontend: "Frontend",
  backend: "Backend & Systems",
  devopsCloud: "Cloud & DevOps",
  github: "GitHub Toolkit",
  gitVersionControl: "Git & CLI",
  testing: "Testing & QA",
  securityQa: "Security",
  dataAi: "AI & Data",
  foundation: "Foundation",
  softwareDevelopment: "Requirements",
  cicdDevops: "CI/CD",
}
