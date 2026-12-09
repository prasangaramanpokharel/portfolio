"use client"

import * as React from "react"
import { SearchGlassIcon as Search } from "@thesvg/ui-react/search"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { DownloadGlassIcon as Download } from "@thesvg/ui-react/download"
import { SparklesGlassIcon as Sparkles } from "@thesvg/ui-react/sparkles"
import { FileCodeGlassIcon as FileCode2 } from "@thesvg/ui-react/file-code"
import { ChevronDownGlassIcon as ChevronDown } from "@thesvg/ui-react/chevron-down"
import { ChevronUpGlassIcon as ChevronUp } from "@thesvg/ui-react/chevron-up"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  RAW_CATALOG_DATA,
  CatalogSkill,
  TAXONOMY_LABELS,
  GITHUB_CATALOG_URL,
  getSkillCommands,
} from "./skills-registry"

const RAW_BASE = "https://raw.githubusercontent.com/prasangaramanpokharel/skills/main"

export function SkillHubDirectory() {
  const [skills, setSkills] = React.useState<CatalogSkill[]>(RAW_CATALOG_DATA)
  const [search, setSearch] = React.useState("")
  const [activeTab, setActiveTab] = React.useState<string>("all")
  const [copiedText, setCopiedText] = React.useState<string | null>(null)
  const [expandedSkill, setExpandedSkill] = React.useState<string | null>(null)
  const [viewMode, setViewMode] = React.useState<"table" | "grid">("table")
  const searchInputRef = React.useRef<HTMLInputElement>(null)

  // Fetch live fresh updates if available from GitHub catalog
  React.useEffect(() => {
    fetch(GITHUB_CATALOG_URL)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load catalog")
        return res.json()
      })
      .then((data) => {
        if (data && Array.isArray(data.skills)) {
          const merged = data.skills.map((s: Partial<CatalogSkill> & { name: string; commands?: string[] }) => {
            const existing = RAW_CATALOG_DATA.find((e) => e.name === s.name)
            const commands = getSkillCommands({
              name: s.name,
              commands: s.commands,
              slashCommands: existing?.slashCommands,
            })
            return {
              ...existing,
              ...s,
              commands,
              slashCommands: commands,
              downloads: existing?.downloads || "1.0M",
              sparkline: existing?.sparkline || [30, 50, 70, 85, 95, 110],
            } as CatalogSkill
          })
          setSkills(merged)
        }
      })
      .catch((err) => {
        console.warn("Using offline catalog fallback:", err)
      })
  }, [])

  // Keyboard shortcut '/' to focus search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => {
      setCopiedText((prev) => (prev === text ? null : prev))
    }, 2000)
  }

  // Derive unique taxonomies from loaded skills
  const availableTaxonomies = React.useMemo(() => {
    const set = new Set(skills.map((s) => s.taxonomy))
    return ["all", ...Array.from(set)]
  }, [skills])

  const filteredSkills = React.useMemo(() => {
    return skills.filter((item) => {
      const matchesTab =
        activeTab === "all" ||
        item.taxonomy.toLowerCase() === activeTab.toLowerCase()

      const q = search.toLowerCase().trim()
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.taxonomy.toLowerCase().includes(q) ||
        (item.commands &&
          item.commands.some((cmd) => cmd.toLowerCase().includes(q))) ||
        (item.slashCommands &&
          item.slashCommands.some((cmd) => cmd.toLowerCase().includes(q)))

      return matchesTab && matchesSearch
    })
  }, [skills, activeTab, search])

  return (
    <section id="skills-hub" className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Hub Header & Counter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/50 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-xs text-primary font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SKILLS HUB DIRECTORY</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground font-mono">
              Find &amp; Inspect Agent Skills
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Official catalog of {skills.length} verified production skills. Copy install commands or read raw <code className="text-foreground font-mono">SKILL.md</code> endpoints directly.
            </p>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="text-muted-foreground mr-1">View:</span>
            <Button
              variant={viewMode === "table" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setViewMode("table")}
              className="text-xs font-mono"
            >
              Leaderboard Table
            </Button>
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="xs"
              onClick={() => setViewMode("grid")}
              className="text-xs font-mono"
            >
              Grid Cards
            </Button>
          </div>
        </div>

        {/* Search Bar with Shortcut */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              ref={searchInputRef}
              type="text"
              placeholder="Search by skill name, framework, slash command, or technology..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 pr-10 font-mono text-xs h-10 bg-card border-border/70"
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 font-mono text-[11px] text-muted-foreground border border-border/60 rounded px-1.5 py-0.5 select-none hidden sm:inline">
              /
            </span>
          </div>

          {/* Taxonomy Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {availableTaxonomies.map((tax) => {
              const label = TAXONOMY_LABELS[tax] || tax
              const isSelected = activeTab === tax
              return (
                <Button
                  key={tax}
                  variant={isSelected ? "default" : "secondary"}
                  size="xs"
                  onClick={() => setActiveTab(tax)}
                  className="capitalize font-mono text-xs h-7"
                >
                  {label}
                </Button>
              )
            })}
          </div>
        </div>

        {/* Mode 1: Table Leaderboard View */}
        {viewMode === "table" ? (
          <div className="overflow-x-auto rounded-xl border border-border/70 bg-card shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="border-border/60 hover:bg-transparent">
                  <TableHead className="py-3 px-4 w-12 text-center font-mono text-[11px]">#</TableHead>
                  <TableHead className="py-3 px-4 font-mono text-[11px]">SKILL &amp; PATH</TableHead>
                  <TableHead className="py-3 px-4 hidden md:table-cell font-mono text-[11px]">TAXONOMY</TableHead>
                  <TableHead className="py-3 px-4 text-center hidden sm:table-cell w-28 font-mono text-[11px]">RAW SKILL.MD</TableHead>
                  <TableHead className="py-3 px-4 text-center hidden sm:table-cell w-28 font-mono text-[11px]">DOCS</TableHead>
                  <TableHead className="py-3 px-4 text-right w-44 font-mono text-[11px]">INSTALL</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className="font-mono text-xs">
                {filteredSkills.map((skill, index) => {
                  const isExpanded = expandedSkill === skill.name
                  const installCmd = `npx skillfullstack add ${skill.name}`
                  const isCopied = copiedText === installCmd
                  const rawSkillUrl = `${RAW_BASE}/${skill.path}/SKILL.md`

                  return (
                    <React.Fragment key={skill.name}>
                      <TableRow className="hover:bg-muted/30 transition-colors group">
                        {/* Index */}
                        <TableCell className="py-3.5 px-4 text-center text-muted-foreground font-semibold">
                          {index + 1}
                        </TableCell>

                        {/* Skill Name, Version & Description */}
                        <TableCell className="py-3.5 px-4 space-y-1">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() =>
                                setExpandedSkill(isExpanded ? null : skill.name)
                              }
                              className="h-auto p-0 font-bold text-foreground hover:text-primary transition-colors text-left font-mono hover:bg-transparent"
                            >
                              {skill.name}
                            </Button>
                            <Badge
                              variant="outline"
                              className="text-[10px] h-4 px-1.5 py-0 border-border font-mono"
                            >
                              {skill.version}
                            </Badge>
                            <Button
                              variant="ghost"
                              size="icon-xs"
                              onClick={() =>
                                setExpandedSkill(isExpanded ? null : skill.name)
                              }
                              className="text-muted-foreground hover:text-foreground text-[10px] ml-1 h-5 w-5 p-0"
                              aria-label={isExpanded ? "Collapse skill details" : "Expand skill details"}
                            >
                              {isExpanded ? (
                                <ChevronUp className="w-3 h-3" />
                              ) : (
                                <ChevronDown className="w-3 h-3" />
                              )}
                            </Button>
                          </div>
                          <p className="font-sans text-[11px] text-muted-foreground line-clamp-1 max-w-xl">
                            {skill.description}
                          </p>
                        </TableCell>

                        {/* Taxonomy */}
                        <TableCell className="py-3.5 px-4 hidden md:table-cell">
                          <Badge
                            variant="secondary"
                            className="text-[10px] font-mono py-0.5 capitalize"
                          >
                            {skill.taxonomy}
                          </Badge>
                        </TableCell>

                        {/* Raw SKILL.md Link */}
                        <TableCell className="py-3.5 px-4 text-center hidden sm:table-cell">
                          <a
                            href={rawSkillUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline"
                          >
                            <FileCode2 className="w-3 h-3" />
                            <span>Raw</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        </TableCell>

                        {/* Official Docs */}
                        <TableCell className="py-3.5 px-4 text-center hidden sm:table-cell">
                          {skill.docs ? (
                            <a
                              href={skill.docs}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground hover:underline"
                            >
                              <span>Vendor</span>
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span className="text-muted-foreground text-[10px]">Bundled</span>
                          )}
                        </TableCell>

                        {/* Install Action */}
                        <TableCell className="py-3.5 px-4 text-right">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleCopy(installCmd)}
                            className="h-8 px-2.5 font-mono text-[11px] text-muted-foreground hover:text-foreground border border-border/50 hover:border-border"
                          >
                            {isCopied ? (
                              <span className="text-emerald-500 inline-flex items-center gap-1 font-semibold">
                                <Check className="w-3 h-3" /> Copied
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5">
                                <Download className="w-3 h-3 text-primary" />
                                <span>Install</span>
                              </span>
                            )}
                          </Button>
                        </TableCell>
                      </TableRow>

                      {/* Expanded Drawer */}
                      {isExpanded && (
                        <TableRow className="bg-muted/30">
                          <TableCell colSpan={6} className="py-4 px-6 space-y-3 font-sans">
                            <div className="space-y-1">
                              <span className="text-xs font-semibold text-foreground">Detailed Description</span>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {skill.description}
                              </p>
                            </div>

                            {/* Slash Commands */}
                            {(() => {
                              const commandsList = getSkillCommands(skill)
                              return commandsList.length > 0 ? (
                                <div className="space-y-1.5 font-mono">
                                  <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider block">
                                    Native Slash Commands (Click to copy)
                                  </span>
                                  <div className="flex flex-wrap gap-1.5">
                                    {commandsList.map((cmd) => (
                                      <Button
                                        key={cmd}
                                        variant="outline"
                                        size="xs"
                                        onClick={() => handleCopy(cmd)}
                                        title="Click to copy command"
                                        className="h-6 px-2 text-xs gap-1 font-mono hover:border-primary/50"
                                      >
                                        <span>{cmd}</span>
                                        {copiedText === cmd ? (
                                          <Check className="w-2.5 h-2.5 text-emerald-500" />
                                        ) : (
                                          <Copy className="w-2.5 h-2.5 text-muted-foreground" />
                                        )}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              ) : null
                            })()}

                            {/* Raw Endpoints Directory */}
                            <div className="pt-2 border-t border-border/40 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-muted-foreground">
                              <div className="flex items-center gap-2">
                                <span>Raw Endpoint:</span>
                                <a
                                  href={rawSkillUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-primary hover:underline truncate max-w-sm"
                                >
                                  {rawSkillUrl}
                                </a>
                              </div>
                              <div>
                                <span>Verified: {skill.verified_date}</span>
                              </div>
                            </div>
                          </TableCell>
                        </TableRow>
                      )}
                    </React.Fragment>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        ) : (
          /* Mode 2: Grid Cards View */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => {
              const installCmd = `npx skillfullstack add ${skill.name}`
              const isCopied = copiedText === installCmd
              const rawSkillUrl = `${RAW_BASE}/${skill.path}/SKILL.md`

              return (
                <div
                  key={skill.name}
                  className="p-5 rounded-xl border border-border/70 bg-card flex flex-col justify-between shadow-sm hover:border-primary/40 transition-colors space-y-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-mono text-lg font-bold text-foreground">
                        {skill.name}
                      </h3>
                      <Badge variant="outline" className="text-[10px] font-mono h-5">
                        {skill.version}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono">
                      <span className="text-primary uppercase font-medium">
                        {skill.taxonomy}
                      </span>
                      <span className="text-muted-foreground">•</span>
                      <span className="text-muted-foreground text-[11px]">
                        {skill.verified_date}
                      </span>
                    </div>

                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">
                      {skill.description}
                    </p>

                    {(() => {
                      const commandsList = getSkillCommands(skill)
                      return commandsList.length > 0 ? (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {commandsList.slice(0, 3).map((cmd) => (
                            <Button
                              key={cmd}
                              variant="outline"
                              size="xs"
                              onClick={() => handleCopy(cmd)}
                              title="Click to copy command"
                              className="font-mono text-[10px] h-5 px-1.5 gap-1 hover:border-primary/50"
                            >
                              <span>{cmd}</span>
                              {copiedText === cmd ? (
                                <Check className="w-2 h-2 text-emerald-500" />
                              ) : (
                                <Copy className="w-2 h-2 text-muted-foreground" />
                              )}
                            </Button>
                          ))}
                        </div>
                      ) : null
                    })()}
                  </div>

                  <div className="pt-3 border-t border-border/40 flex items-center justify-between gap-2 text-xs font-mono">
                    <a
                      href={rawSkillUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary flex items-center gap-1 text-[11px]"
                    >
                      <FileCode2 className="w-3.5 h-3.5" />
                      <span>SKILL.md</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopy(installCmd)}
                      className="h-7 px-2 font-mono text-[11px]"
                    >
                      {isCopied ? (
                        <span className="text-emerald-500 inline-flex items-center gap-1 font-semibold">
                          <Check className="w-3 h-3" /> Copied
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5">
                          <Download className="w-3 h-3 text-primary" />
                          <span>Install</span>
                        </span>
                      )}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 border border-dashed rounded-xl space-y-2 font-mono">
            <p className="text-sm font-medium text-foreground">
              No skills match &quot;{search}&quot;
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSearch("")
                setActiveTab("all")
              }}
            >
              Reset Search
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
