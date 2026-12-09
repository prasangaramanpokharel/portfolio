"use client"

import * as React from "react"
import { CircleQuestionMarkGlassIcon as HelpCircle } from "@thesvg/ui-react/circle-question-mark"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { TerminalGlassIcon as Terminal } from "@thesvg/ui-react/terminal"
import { ShieldCheckGlassIcon as ShieldCheck } from "@thesvg/ui-react/shield-check"
import { ArrowUpRightGlassIcon as ArrowUpRight } from "@thesvg/ui-react/arrow-up-right"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

const FAQ_ITEMS = [
  {
    id: "faq-what-is-sfs",
    question: "What is SkillFullStack and how does it prevent AI agents from hallucinating?",
    answer: (
      <div className="space-y-2 text-muted-foreground leading-relaxed">
        <p>
          AI coding agents like Claude Code, Cursor, Windsurf, and Google Antigravity fail when
          they hit training data cutoffs or breaking framework changes (e.g. Next.js 16{" "}
          <code className="text-foreground">use cache</code>, Astro 5 Server Islands, or Tailwind v4).
        </p>
        <p>
          SkillFullStack solves this with the <strong className="text-foreground">Open Agent Skills Standard</strong>.
          Instead of just injecting a short prompt, each skill delivers an entire execution package:
          an execution directive (<code className="text-foreground">SKILL.md</code>), high-density architecture
          checklists (<code className="text-foreground">references/</code>), un-truncated official vendor docs (
          <code className="text-foreground">assets/</code>), and automated validation linters (<code className="text-foreground">scripts/</code>).
          Agents read exact vendor specs from local disk before writing code—achieving zero hallucination.
        </p>
      </div>
    ),
  },
  {
    id: "faq-offline-docs",
    question: "How does the Offline Documentation Protocol (assets/) work?",
    answer: (
      <div className="space-y-2 text-muted-foreground leading-relaxed">
        <p>
          Live web search tools for agents are fragile—they encounter Cloudflare bot verification gates,
          HTTP 404s, rate limits, and token truncation.
        </p>
        <p>
          The Offline Documentation Protocol mirrors full, un-truncated official documentation directly
          into your repository’s local agent directory (e.g. <code className="text-foreground">.agents/skills/nextjs/assets/</code>).
          Agents read documentation from your SSD with <strong className="text-foreground">0ms latency</strong>,
          zero network dependencies, and strict token efficiency.
        </p>
      </div>
    ),
  },
  {
    id: "faq-supported-agents",
    question: "Which AI coding agents and IDEs are natively supported?",
    answer: (
      <div className="space-y-3 text-muted-foreground leading-relaxed">
        <p>
          SkillFullStack conforms strictly to the multi-agent standard and automatically installs to
          the correct directory based on your environment:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-xs font-mono">
          <li>
            <strong className="text-foreground">Claude Code</strong>: Configures{" "}
            <code className="text-foreground">.claude/skills/</code> and registers{" "}
            <code className="text-foreground">.claude/commands/</code>
          </li>
          <li>
            <strong className="text-foreground">Cursor IDE</strong>: Configures{" "}
            <code className="text-foreground">.cursor/skills/</code> and generates{" "}
            <code className="text-foreground">.cursor/rules/*.mdc</code>
          </li>
          <li>
            <strong className="text-foreground">Google Antigravity</strong>: Installs into{" "}
            <code className="text-foreground">.gemini/antigravity/skills/</code>
          </li>
          <li>
            <strong className="text-foreground">OpenCode</strong>: Configures{" "}
            <code className="text-foreground">.opencode/skills/</code>
          </li>
          <li>
            <strong className="text-foreground">Windsurf &amp; GitHub Copilot</strong>: Discovers standard{" "}
            <code className="text-foreground">.agent/skills/</code> and workspace instruction files.
          </li>
        </ul>
      </div>
    ),
  },
  {
    id: "faq-slash-commands",
    question: "What are Native Slash Commands and how do agents execute them?",
    answer: (
      <div className="space-y-2 text-muted-foreground leading-relaxed">
        <p>
          Every skill registers native, auto-completing slash commands in your agent’s command palette.
          For instance, installing <code className="text-foreground">nextjs</code> unlocks{" "}
          <code className="text-foreground">/nextjs-audit</code>, <code className="text-foreground">/nextjs-cache</code>,
          and <code className="text-foreground">/nextjs-dal</code>.
        </p>
        <p>
          Installing <code className="text-foreground">shadcn-ui</code> registers{" "}
          <code className="text-foreground">/shadcn-add</code>, <code className="text-foreground">/shadcn-ai</code>,
          and <code className="text-foreground">/shadcn-theme</code>. You or your agent can trigger them at any time to
          execute structured, deterministic workflows.
        </p>
      </div>
    ),
  },
  {
    id: "faq-accounts-keys",
    question: "Does SkillFullStack require an account, API key, or telemetry?",
    answer: (
      <div className="space-y-2 text-muted-foreground leading-relaxed">
        <p>
          <strong className="text-foreground">No.</strong> SkillFullStack is 100% open source under the MIT License.
          There are no accounts, no subscriptions, no API keys, and no telemetry tracking.
        </p>
        <p>
          The CLI (<code className="text-foreground">skillfullstack</code> on npm) pulls directly from GitHub’s public
          CDN or your local package cache.
        </p>
      </div>
    ),
  },
  {
    id: "faq-cli-usage",
    question: "How do I install, batch-install, or update skills using the CLI?",
    answer: (
      <div className="space-y-2.5 text-muted-foreground leading-relaxed font-mono text-xs">
        <p className="font-sans text-sm">
          You can run the CLI directly via <code className="text-foreground">npx</code> without a global install:
        </p>
        <div className="p-3 rounded-lg border border-border/70 bg-card space-y-1.5">
          <div className="text-foreground"># Add a single skill (auto-detects agent)</div>
          <div className="text-primary">$ npx skillfullstack add nextjs</div>
          <div className="text-foreground pt-1"># Add multiple skills simultaneously</div>
          <div className="text-primary">$ npx skillfullstack add astro cloudflare databaseArchitecture</div>
          <div className="text-foreground pt-1"># Auto-inspect your repo and suggest matching skills</div>
          <div className="text-primary">$ npx skillfullstack init</div>
          <div className="text-foreground pt-1"># Update existing skills to latest release</div>
          <div className="text-primary">$ npx skillfullstack@latest add &lt;skill-name&gt;</div>
        </div>
      </div>
    ),
  },
  {
    id: "faq-contributing",
    question: "How are skills verified and can I contribute a new skill?",
    answer: (
      <div className="space-y-2 text-muted-foreground leading-relaxed">
        <p>
          Every skill in the official registry must pass a strict 100-point validation suite (
          <code className="text-foreground">python3 scripts/validateSkills.py --strict</code>) ensuring 100% frontmatter
          schema conformity, zero broken links, mandatory anti-pattern rubrics, and clean evaluation suites.
        </p>
        <p>
          To contribute, fork the monorepo at{" "}
          <a
            href="https://github.com/prasangaramanpokharel/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline inline-flex items-center gap-1 font-mono text-xs"
          >
            github.com/prasangaramanpokharel/skills
            <ArrowUpRight className="w-3 h-3" />
          </a>
          , scaffold your skill with <code className="text-foreground">python3 scripts/scaffoldSkill.py</code>, and open a PR!
        </p>
      </div>
    ),
  },
]

export function FaqAccordionSection() {
  return (
    <section id="faq" className="py-14 md:py-20 border-t border-border/50 bg-background/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-mono font-medium">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>ARCHITECTURE &amp; PROTOCOL FAQ</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>

          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about SkillFullStack, zero-hallucination agent skills,
            offline documentation protocols, and multi-agent standards.
          </p>
        </div>

        {/* Shadcn Accordion Component */}
        <div className="rounded-2xl border border-border/70 bg-card p-4 sm:p-8 shadow-sm">
          <Accordion defaultValue={["faq-what-is-sfs"]} className="w-full">
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-b border-border/50 last:border-b-0 py-1"
              >
                <AccordionTrigger className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors text-left py-4 hover:no-underline">
                  <span className="pr-4">{item.question}</span>
                </AccordionTrigger>
                <AccordionContent className="pt-1 pb-4 text-xs sm:text-sm">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Bottom CTA / Verification Badge */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-border/60 bg-muted/20 font-mono text-xs">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Strict Verification: All 31 Skills Audited with 100/100 Quality Score</span>
          </div>

          <a
            href="https://github.com/prasangaramanpokharel/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"
          >
            <span>Read Complete Documentation</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
