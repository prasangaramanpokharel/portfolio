"use client"

import * as React from "react"
import { CheckGlassIcon as Check } from "@thesvg/ui-react/check"
import { CopyGlassIcon as Copy } from "@thesvg/ui-react/copy"
import { ExternalLinkGlassIcon as ExternalLink } from "@thesvg/ui-react/external-link"
import { slugifyHeading } from "@/lib/markdown-utils"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table"

interface MarkdownContentProps {
  content: string
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="relative my-6 rounded-xl overflow-hidden border border-border/70 bg-zinc-950 text-zinc-100 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5 text-xs text-zinc-400 font-mono">
        <span>{language || "code"}</span>
        <Button
          variant="ghost"
          size="xs"
          onClick={handleCopy}
          className="gap-1.5 bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white h-7 px-2.5"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-[11px] text-emerald-400 font-sans font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span className="text-[11px] font-sans">Copy</span>
            </>
          )}
        </Button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed selection:bg-primary/30">
        <code>{code}</code>
      </pre>
    </div>
  )
}

/**
 * Checks if line1 and line2 represent the start of a Markdown table.
 */
function isTableStart(line1?: string, line2?: string): boolean {
  if (!line1 || !line2) return false
  const hasPipes = line1.includes("|") && line2.includes("|")
  const isSeparator = /^\|?(\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?$/.test(line2.trim())
  return hasPipes && isSeparator
}

/**
 * Splits a markdown table row into trimmed cell values.
 */
function parseTableRow(line: string): string[] {
  const trimmed = line.trim()
  const content = trimmed.startsWith("|") ? trimmed.slice(1) : trimmed
  const cleaned = content.endsWith("|") ? content.slice(0, -1) : content
  return cleaned.split("|").map((c) => c.trim())
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Parse markdown lines into structured React blocks
  const blocks = React.useMemo(() => {
    const lines = content.split("\n")
    const result: React.ReactNode[] = []
    const headingCounts = new Map<string, number>()

    const getUniqueId = (rawText: string) => {
      const clean = rawText.replace(/\*\*(.*?)\*\*/g, "$1").replace(/`(.*?)`/g, "$1")
      const base = slugifyHeading(clean)
      const count = headingCounts.get(base) || 0
      headingCounts.set(base, count + 1)
      return count === 0 ? base : `${base}-${count}`
    }

    let i = 0

    while (i < lines.length) {
      const line = lines[i]

      // 1. Code Block
      if (line.startsWith("```")) {
        const lang = line.slice(3).trim()
        const codeLines: string[] = []
        i++
        while (i < lines.length && !lines[i].startsWith("```")) {
          codeLines.push(lines[i])
          i++
        }
        i++ // skip closing ```
        result.push(
          <CodeBlock
            key={`code-${i}`}
            code={codeLines.join("\n")}
            language={lang}
          />
        )
        continue
      }

      // 2. Markdown Tables
      if (isTableStart(line, lines[i + 1])) {
        const headerCells = parseTableRow(line)
        i += 2 // skip header and separator row

        const rows: string[][] = []
        while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
          rows.push(parseTableRow(lines[i]))
          i++
        }

        result.push(
          <div key={`table-${i}`} className="my-6 rounded-xl border border-border/70 overflow-hidden bg-card shadow-xs">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/50 border-b border-border/60">
                  <TableRow className="hover:bg-transparent">
                    {headerCells.map((h, hIdx) => (
                      <TableHead
                        key={hIdx}
                        className="px-4 py-3 text-xs font-bold text-foreground uppercase tracking-wider"
                      >
                        {renderInline(h)}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((row, rIdx) => (
                    <TableRow
                      key={rIdx}
                      className="border-b border-border/40 hover:bg-muted/30 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <TableCell
                          key={cIdx}
                          className="px-4 py-3 text-xs sm:text-sm text-foreground/90 font-medium"
                        >
                          {renderInline(cell)}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        )
        continue
      }

      // 3. Headings
      if (line.startsWith("# ")) {
        const text = line.slice(2).trim()
        const id = getUniqueId(text)
        result.push(
          <h1
            key={`h1-${i}`}
            id={id}
            className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mt-10 mb-4 scroll-mt-24"
          >
            {renderInline(text)}
          </h1>
        )
        i++
        continue
      }

      if (line.startsWith("## ")) {
        const text = line.slice(3).trim()
        const id = getUniqueId(text)
        result.push(
          <h2
            key={`h2-${i}`}
            id={id}
            className="text-xl sm:text-2xl font-bold text-foreground tracking-tight mt-8 mb-3 scroll-mt-24 pb-1 border-b border-border/40"
          >
            {renderInline(text)}
          </h2>
        )
        i++
        continue
      }

      if (line.startsWith("### ")) {
        const text = line.slice(4).trim()
        const id = getUniqueId(text)
        result.push(
          <h3
            key={`h3-${i}`}
            id={id}
            className="text-lg sm:text-xl font-semibold text-foreground tracking-tight mt-6 mb-2 scroll-mt-24"
          >
            {renderInline(text)}
          </h3>
        )
        i++
        continue
      }

      if (line.startsWith("#### ")) {
        const text = line.slice(5).trim()
        const id = getUniqueId(text)
        result.push(
          <h4
            key={`h4-${i}`}
            id={id}
            className="text-base sm:text-lg font-semibold text-foreground tracking-tight mt-4 mb-2 scroll-mt-24"
          >
            {renderInline(text)}
          </h4>
        )
        i++
        continue
      }

      // 4. Horizontal Rule
      if (line.trim() === "---" || line.trim() === "***") {
        result.push(<hr key={`hr-${i}`} className="my-8 border-border/60" />)
        i++
        continue
      }

      // 5. Blockquote
      if (line.startsWith("> ")) {
        const quoteLines: string[] = [line.slice(2)]
        i++
        while (i < lines.length && lines[i].startsWith("> ")) {
          quoteLines.push(lines[i].slice(2))
          i++
        }
        result.push(
          <blockquote
            key={`quote-${i}`}
            className="border-l-4 border-primary pl-4 py-2 my-4 italic text-muted-foreground bg-muted/20 rounded-r-lg"
          >
            {quoteLines.map((ql, idx) => (
              <p key={idx} className="leading-relaxed">{renderInline(ql)}</p>
            ))}
          </blockquote>
        )
        continue
      }

      // 6. Lists (Bullet, Task List Checkboxes, and Numbered)
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const listItems: { text: string; isTask: boolean; checked: boolean }[] = []
        while (
          i < lines.length &&
          (lines[i].trim().startsWith("* ") || lines[i].trim().startsWith("- "))
        ) {
          const raw = lines[i].trim().slice(2).trim()
          if (raw.startsWith("[ ] ")) {
            listItems.push({ text: raw.slice(4), isTask: true, checked: false })
          } else if (raw.startsWith("[x] ") || raw.startsWith("[X] ")) {
            listItems.push({ text: raw.slice(4), isTask: true, checked: true })
          } else {
            listItems.push({ text: raw, isTask: false, checked: false })
          }
          i++
        }

        const hasTasks = listItems.some((item) => item.isTask)

        result.push(
          <ul
            key={`ul-${i}`}
            className={
              hasTasks
                ? "space-y-2 my-4 text-foreground/90 list-none pl-1"
                : "list-disc list-outside pl-6 space-y-1.5 my-4 text-foreground/90"
            }
          >
            {listItems.map((item, idx) => {
              if (item.isTask) {
                return (
                  <li key={idx} className="flex items-start gap-2.5 leading-relaxed text-sm sm:text-base">
                    <span className="shrink-0 mt-1">
                      {item.checked ? (
                        <span className="inline-flex size-4.5 items-center justify-center rounded bg-primary text-primary-foreground shadow-2xs">
                          <Check className="size-3 stroke-[3]" />
                        </span>
                      ) : (
                        <span className="inline-flex size-4.5 items-center justify-center rounded border-2 border-border/80 bg-background text-transparent" />
                      )}
                    </span>
                    <span className={item.checked ? "text-muted-foreground line-through" : ""}>
                      {renderInline(item.text)}
                    </span>
                  </li>
                )
              }
              return (
                <li key={idx} className="leading-relaxed text-sm sm:text-base">
                  {renderInline(item.text)}
                </li>
              )
            })}
          </ul>
        )
        continue
      }

      // Numbered List
      if (/^\d+\.\s/.test(line.trim())) {
        const listItems: string[] = []
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          listItems.push(lines[i].trim().replace(/^\d+\.\s/, ""))
          i++
        }
        result.push(
          <ol key={`ol-${i}`} className="list-decimal list-outside pl-6 space-y-2 my-4 text-foreground/90 text-sm sm:text-base">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInline(item)}
              </li>
            ))}
          </ol>
        )
        continue
      }

      // 7. Blank Line
      if (line.trim() === "") {
        i++
        continue
      }

      // 8. Regular Paragraph
      const paraLines: string[] = [line]
      i++
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !lines[i].startsWith("#") &&
        !lines[i].startsWith("```") &&
        !lines[i].startsWith("> ") &&
        !lines[i].trim().startsWith("* ") &&
        !lines[i].trim().startsWith("- ") &&
        !/^\d+\.\s/.test(lines[i].trim()) &&
        !isTableStart(lines[i], lines[i + 1])
      ) {
        paraLines.push(lines[i])
        i++
      }

      result.push(
        <p key={`p-${i}`} className="text-foreground/90 text-sm sm:text-base leading-relaxed my-4">
          {renderInline(paraLines.join(" "))}
        </p>
      )
    }

    return result
  }, [content])

  return <div className="blog-prose prose-invert max-w-none">{blocks}</div>
}

/**
 * Parses bold, italic, bold-italic, inline code, markdown links, and raw URLs
 */
function renderInline(text: string): React.ReactNode {
  // Regex to match code, markdown links, bold-italic, bold, italic, and raw URLs
  const regex = /(`[^`]+`)|(\[[^\]]+\]\([^)]+\))|(\*\*\*[^*]+\*\*\*)|(\*\*[^*]+\*\*)|(\*[^*]+\*)|(https?:\/\/[^\s<)\]]+)/g
  const parts: React.ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null
  let keyIdx = 0

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index))
    }

    const raw = match[0]

    // 1. Inline Code: `code`
    if (raw.startsWith("`")) {
      parts.push(
        <code
          key={`code-${keyIdx++}`}
          className="px-1.5 py-0.5 rounded-md bg-muted/80 text-foreground font-mono text-[12.5px] border border-border/60"
        >
          {raw.slice(1, -1)}
        </code>
      )
    }
    // 2. Markdown Link: [text](url)
    else if (raw.startsWith("[")) {
      const linkMatch = raw.match(/\[([^\]]+)\]\(([^)]+)\)/)
      if (linkMatch) {
        const linkText = linkMatch[1]
        const linkUrl = linkMatch[2]
        const isExternal = linkUrl.startsWith("http")
        parts.push(
          <a
            key={`link-${keyIdx++}`}
            href={linkUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="text-primary hover:underline underline-offset-4 font-semibold inline-flex items-center gap-0.5"
          >
            <span>{linkText}</span>
            {isExternal && <ExternalLink className="size-3 inline-block shrink-0 opacity-70 ml-0.5" />}
          </a>
        )
      }
    }
    // 3. Bold-Italic: ***text***
    else if (raw.startsWith("***")) {
      parts.push(
        <strong key={`bi-${keyIdx++}`} className="font-bold italic text-foreground">
          {raw.slice(3, -3)}
        </strong>
      )
    }
    // 4. Bold: **text**
    else if (raw.startsWith("**")) {
      parts.push(
        <strong key={`bold-${keyIdx++}`} className="font-bold text-foreground">
          {raw.slice(2, -2)}
        </strong>
      )
    }
    // 5. Italic: *text*
    else if (raw.startsWith("*")) {
      parts.push(
        <em key={`italic-${keyIdx++}`} className="italic text-foreground/90 font-medium">
          {raw.slice(1, -1)}
        </em>
      )
    }
    // 6. Raw URL: https://...
    else if (raw.startsWith("http")) {
      // Trim trailing punctuation if any (like period or comma at end of sentence)
      let cleanUrl = raw
      let trailingPunct = ""
      if (/[.,;:)]$/.test(cleanUrl)) {
        trailingPunct = cleanUrl.slice(-1)
        cleanUrl = cleanUrl.slice(0, -1)
      }
      parts.push(
        <a
          key={`raw-${keyIdx++}`}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline underline-offset-4 font-medium break-all inline-flex items-center gap-0.5"
        >
          <span>{cleanUrl}</span>
          <ExternalLink className="size-3 inline-block shrink-0 opacity-70 ml-0.5" />
        </a>
      )
      if (trailingPunct) {
        parts.push(trailingPunct)
      }
    }

    lastIndex = regex.lastIndex
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex))
  }

  return parts
}
