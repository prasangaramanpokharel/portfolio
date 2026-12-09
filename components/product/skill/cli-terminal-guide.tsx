"use client"

import * as React from "react"
import { TerminalGlassIcon as Terminal } from "@thesvg/ui-react/terminal"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const CLI_EXAMPLES = [
  {
    id: "add-single",
    label: "Add Skill",
    command: "npx skillfullstack add nextjs",
    description: "Auto-detects active agent (Claude/Cursor/Antigravity) and atomically copies the full skill tree.",
  },
  {
    id: "add-multi",
    label: "Add Multiple",
    command: "npx skillfullstack add astro cloudflare databaseArchitecture",
    description: "Install multiple production skills in a single command.",
  },
  {
    id: "target-agent",
    label: "Target Agent",
    command: "npx skillfullstack add shadcn-ui --agent=cursor",
    description: "Explicitly compile rules for Cursor (.cursor/rules/<skill>.mdc) or Claude Code.",
  },
  {
    id: "init",
    label: "Auto-Inspect",
    command: "npx skillfullstack init",
    description: "Scans your project dependencies and automatically recommends matching skills.",
  },
  {
    id: "search",
    label: "Search",
    command: 'npx skillfullstack search "redis"',
    description: "Query skills by framework, keyword, tool, or engineering taxonomy.",
  },
]

export function CliTerminalGuide() {
  const [selectedExample, setSelectedExample] = React.useState(CLI_EXAMPLES[0])
  const [copied, setCopied] = React.useState(false)

  const handleCopy = (cmd: string) => {
    navigator.clipboard.writeText(cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="cli-guide" className="py-16 md:py-24 border-b border-border/40 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-bold tracking-wider uppercase">
            <Terminal className="w-3.5 h-3.5" />
            <span>ZERO-DEPENDENCY CLI</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-mono">
            The <code className="text-primary font-semibold">skillfullstack</code> CLI Manual
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Run directly via <code className="font-mono text-foreground font-semibold">npx</code> without a permanent global installation. Auto-detects your workspace and generates native rulesets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Terminal Box */}
          <div className="lg:col-span-7 rounded-xl border border-border/80 bg-card overflow-hidden shadow-md">
            {/* Terminal Header */}
            <div className="bg-muted/60 px-4 py-3 flex items-center justify-between border-b border-border/50">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-muted-foreground font-mono text-[11px] ml-2">
                  bash — terminal
                </span>
              </div>
              <Badge variant="outline" className="text-[10px] font-mono h-4 border-border">
                npm: skillfullstack
              </Badge>
            </div>

            {/* Workflow Tabs */}
            <div className="flex items-center gap-1 p-2 bg-muted/20 border-b border-border/40 overflow-x-auto text-xs font-mono">
              {CLI_EXAMPLES.map((ex) => (
                <Button
                  key={ex.id}
                  variant={selectedExample.id === ex.id ? "secondary" : "ghost"}
                  size="xs"
                  onClick={() => setSelectedExample(ex)}
                  className="text-[11px] h-7 px-3 whitespace-nowrap"
                >
                  {ex.label}
                </Button>
              ))}
            </div>

            {/* Terminal Command Display */}
            <div className="p-5 font-mono text-xs sm:text-sm space-y-4 bg-muted/10">
              <div className="flex items-center justify-between gap-3 bg-background border border-border/70 p-3.5 rounded-lg">
                <div className="flex items-center gap-2 overflow-x-auto">
                  <span className="text-muted-foreground select-none">$</span>
                  <span className="text-foreground font-medium">{selectedExample.command}</span>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleCopy(selectedExample.command)}
                  className="h-8 px-2.5 text-xs text-muted-foreground hover:text-foreground shrink-0"
                >
                  {copied ? (
                    <span className="text-emerald-500 inline-flex items-center gap-1 font-semibold">
                      <Check className="w-3.5 h-3.5" /> Copied
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Copy className="w-3.5 h-3.5" /> Copy
                    </span>
                  )}
                </Button>
              </div>

              <div className="space-y-1 font-sans text-xs text-muted-foreground">
                <span className="font-semibold text-foreground text-[11px] uppercase tracking-wider block font-mono">
                  Description
                </span>
                <p className="leading-relaxed">{selectedExample.description}</p>
              </div>
            </div>
          </div>

          {/* CLI Flags Table */}
          <div className="lg:col-span-5 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
              CLI Options Table
            </span>

            <div className="overflow-x-auto rounded-xl border border-border/70 bg-card">
              <Table>
                <TableHeader>
                  <TableRow className="border-border/60 hover:bg-transparent">
                    <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">Option</TableHead>
                    <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">Flag</TableHead>
                    <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">Description</TableHead>
                    <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">Default</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="font-mono text-[11px]">
                  <TableRow>
                    <TableCell className="py-2.5 px-3 text-foreground font-bold">--agent</TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-a</TableCell>
                    <TableCell className="py-2.5 px-3 font-sans text-muted-foreground">
                      Target agent environment
                    </TableCell>
                    <TableCell className="py-2.5 px-3 text-primary">auto</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="py-2.5 px-3 text-foreground font-bold">--dir</TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-d</TableCell>
                    <TableCell className="py-2.5 px-3 font-sans text-muted-foreground">
                      Custom output directory
                    </TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">agent path</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="py-2.5 px-3 text-foreground font-bold">--taxonomy</TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-t</TableCell>
                    <TableCell className="py-2.5 px-3 font-sans text-muted-foreground">
                      Filter list by taxonomy
                    </TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">all</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="py-2.5 px-3 text-foreground font-bold">--json</TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-</TableCell>
                    <TableCell className="py-2.5 px-3 font-sans text-muted-foreground">
                      Machine-readable output
                    </TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">false</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="py-2.5 px-3 text-foreground font-bold">--help</TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-h</TableCell>
                    <TableCell className="py-2.5 px-3 font-sans text-muted-foreground">
                      CLI help manual
                    </TableCell>
                    <TableCell className="py-2.5 px-3 text-muted-foreground">-</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
