"use client"

import * as React from "react"
import Image from "next/image"
import { GlobeGlassIcon as Globe } from "@thesvg/ui-react/globe"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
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

export function RawEndpointsGuide() {
  const [copied, setCopied] = React.useState<string | null>(null)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(text)
    setTimeout(() => setCopied(null), 2000)
  }

  const catalogEndpoint =
    "https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/.skillsRegistry/catalog.json"
  const cdnEndpoint =
    "https://cdn.jsdelivr.net/npm/skillfullstack/.skillsRegistry/catalog.json"

  return (
    <section className="py-12 md:py-16 border-t border-border/40 bg-card/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2 font-mono text-xs text-primary font-bold uppercase tracking-wider">
            <Globe className="w-3.5 h-3.5" />
            <span>RAW GITHUB SHOWCASE API &amp; ENDPOINTS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground font-mono">
            Programmatic Catalog Endpoints
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl">
            Use these public, high-availability endpoints to programmatically fetch, inspect, and integrate skills into your agents or developer tools:
          </p>
        </div>

        {/* Primary Endpoints Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
          <div className="p-4 rounded-xl border border-border/70 bg-card space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground">Primary JSON Catalog</span>
              <Badge variant="outline" className="text-[10px] h-4 text-emerald-500 border-emerald-500/30">
                Raw GitHub
              </Badge>
            </div>
            <div className="p-2.5 rounded bg-muted/60 text-muted-foreground flex items-center justify-between gap-2 overflow-x-auto text-[11px]">
              <span className="truncate">{catalogEndpoint}</span>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleCopy(catalogEndpoint)}
                className="text-foreground hover:text-primary shrink-0"
              >
                {copied === catalogEndpoint ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </Button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-card space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-bold text-foreground">Edge CDN Endpoint</span>
              <Badge variant="outline" className="text-[10px] h-4 text-sky-500 border-sky-500/30">
                jsdelivr CDN
              </Badge>
            </div>
            <div className="p-2.5 rounded bg-muted/60 text-muted-foreground flex items-center justify-between gap-2 overflow-x-auto text-[11px]">
              <span className="truncate">{cdnEndpoint}</span>
              <Button
                variant="ghost"
                size="icon-xs"
                onClick={() => handleCopy(cdnEndpoint)}
                className="text-foreground hover:text-primary shrink-0"
              >
                {copied === cdnEndpoint ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* URL Pattern Table */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground block">
            Raw Skill Resource URL Patterns
          </span>

          <div className="overflow-x-auto rounded-xl border border-border/70 bg-card">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">Resource Type</TableHead>
                  <TableHead className="py-2.5 px-3 text-muted-foreground font-mono text-[11px]">URL Pattern</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="font-mono text-[11px]">
                <TableRow>
                  <TableCell className="py-2.5 px-3 font-semibold text-foreground">Skill Definition (SKILL.md)</TableCell>
                  <TableCell className="py-2.5 px-3 text-muted-foreground">
                    https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/&#36;&#123;skill.path&#125;/SKILL.md
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-2.5 px-3 font-semibold text-foreground">Offline Assets Index (README.md)</TableCell>
                  <TableCell className="py-2.5 px-3 text-muted-foreground">
                    https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/&#36;&#123;skill.path&#125;/assets/README.md
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-2.5 px-3 font-semibold text-foreground">Reference Architecture Guide</TableCell>
                  <TableCell className="py-2.5 px-3 text-muted-foreground">
                    https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/&#36;&#123;skill.path&#125;/references/&#36;&#123;file&#125;.md
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-2.5 px-3 font-semibold text-foreground">Diagnostic / Linter Script</TableCell>
                  <TableCell className="py-2.5 px-3 text-muted-foreground">
                    https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/&#36;&#123;skill.path&#125;/scripts/&#36;&#123;script&#125;.py
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="py-2.5 px-3 font-semibold text-foreground">Prompt Evaluation Suite</TableCell>
                  <TableCell className="py-2.5 px-3 text-muted-foreground">
                    https://raw.githubusercontent.com/prasangaramanpokharel/skills/main/&#36;&#123;skill.path&#125;/evals/evals.json
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>

        {/* Live Badges Row */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border/40 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground mr-1">Dynamic Badges:</span>
            <Image
              src="https://img.shields.io/npm/v/skillfullstack.svg?color=38bdf8&style=flat-square"
              alt="npm version"
              width={100}
              height={20}
              unoptimized
              className="h-5 w-auto"
            />
            <Image
              src="https://img.shields.io/badge/Quality%20Score-100%2F100-brightgreen.svg?style=flat-square"
              alt="Quality Score"
              width={120}
              height={20}
              unoptimized
              className="h-5 w-auto"
            />
            <Image
              src="https://img.shields.io/badge/Verified%20Skills-31%20Production-blue.svg?style=flat-square"
              alt="Verified Skills"
              width={140}
              height={20}
              unoptimized
              className="h-5 w-auto"
            />
            <Image
              src="https://img.shields.io/badge/license-MIT-blue.svg?style=flat-square"
              alt="License MIT"
              width={80}
              height={20}
              unoptimized
              className="h-5 w-auto"
            />
          </div>

          <a
            href="https://github.com/prasangaramanpokharel/skills"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-primary hover:underline font-semibold"
          >
            <span>Browse Full GitHub Monorepo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
