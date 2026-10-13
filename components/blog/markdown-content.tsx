"use client"

import * as React from "react"
import { Check, Copy } from "lucide-react"
import { slugifyHeading } from "@/lib/markdown-utils"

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
    <div className="relative my-6 rounded-xl overflow-hidden border border-border/70 bg-zinc-950/90 text-zinc-100 shadow-xl">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/5 text-xs text-zinc-400 font-mono">
        <span>{language || "code"}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white transition-colors"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-400" />
              <span className="text-[11px] text-emerald-400 font-sans">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              <span className="text-[11px] font-sans">Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed selection:bg-primary/30">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export function MarkdownContent({ content }: MarkdownContentProps) {
  // Parse markdown into blocks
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

      // Code block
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

      // H1 Heading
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

      // H2 Heading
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

      // H3 Heading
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

      // Horizontal Rule
      if (line.trim() === "---" || line.trim() === "***") {
        result.push(<hr key={`hr-${i}`} className="my-8 border-border/60" />)
        i++
        continue
      }

      // Blockquote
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
            className="border-l-4 border-primary pl-4 py-1.5 my-4 italic text-muted-foreground bg-muted/20 rounded-r-lg"
          >
            {quoteLines.map((ql, idx) => (
              <p key={idx}>{renderInline(ql)}</p>
            ))}
          </blockquote>
        )
        continue
      }

      // Bullet List item
      if (line.trim().startsWith("* ") || line.trim().startsWith("- ")) {
        const listItems: string[] = []
        while (
          i < lines.length &&
          (lines[i].trim().startsWith("* ") || lines[i].trim().startsWith("- "))
        ) {
          listItems.push(lines[i].trim().slice(2))
          i++
        }
        result.push(
          <ul key={`ul-${i}`} className="list-disc list-outside pl-6 space-y-1.5 my-4 text-foreground/90">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInline(item)}
              </li>
            ))}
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
          <ol key={`ol-${i}`} className="list-decimal list-outside pl-6 space-y-1.5 my-4 text-foreground/90">
            {listItems.map((item, idx) => (
              <li key={idx} className="leading-relaxed">
                {renderInline(item)}
              </li>
            ))}
          </ol>
        )
        continue
      }

      // Blank line
      if (line.trim() === "") {
        i++
        continue
      }

      // Regular Paragraph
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
        !/^\d+\.\s/.test(lines[i].trim())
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
 * Parses bold, italic, inline code, and links
 */
function renderInline(text: string): React.ReactNode {
  // Regex to split on bold, inline code, links
  const parts: React.ReactNode[] = []
  let remaining = text
  let keyIdx = 0

  while (remaining.length > 0) {
    // Bold: **text**
    const boldMatch = remaining.match(/^(.*?)\*\*(.+?)\*\*(.*)$/)
    // Inline code: `code`
    const codeMatch = remaining.match(/^(.*?)`([^`]+)`(.*)$/)
    // Link: [text](url)
    const linkMatch = remaining.match(/^(.*?)\[([^\]]+)\]\(([^)]+)\)(.*)$/)

    // Find earliest match
    type MatchType = { type: "bold" | "code" | "link"; index: number; match: RegExpMatchArray }
    const matches: MatchType[] = []

    if (boldMatch && boldMatch[1] !== undefined) {
      matches.push({ type: "bold", index: boldMatch[1].length, match: boldMatch })
    }
    if (codeMatch && codeMatch[1] !== undefined) {
      matches.push({ type: "code", index: codeMatch[1].length, match: codeMatch })
    }
    if (linkMatch && linkMatch[1] !== undefined) {
      matches.push({ type: "link", index: linkMatch[1].length, match: linkMatch })
    }

    if (matches.length === 0) {
      parts.push(remaining)
      break
    }

    // Sort by earliest appearance
    matches.sort((a, b) => a.index - b.index)
    const first = matches[0]

    // Push preceding plain text
    if (first.match[1]) {
      parts.push(first.match[1])
    }

    if (first.type === "bold") {
      parts.push(
        <strong key={`b-${keyIdx++}`} className="font-semibold text-foreground">
          {first.match[2]}
        </strong>
      )
      remaining = first.match[3]
    } else if (first.type === "code") {
      parts.push(
        <code
          key={`c-${keyIdx++}`}
          className="px-1.5 py-0.5 rounded bg-muted/80 text-foreground font-mono text-[13px] border border-border/50"
        >
          {first.match[2]}
        </code>
      )
      remaining = first.match[3]
    } else if (first.type === "link") {
      parts.push(
        <a
          key={`a-${keyIdx++}`}
          href={first.match[3]}
          target={first.match[3].startsWith("http") ? "_blank" : undefined}
          rel={first.match[3].startsWith("http") ? "noopener noreferrer" : undefined}
          className="text-primary hover:underline underline-offset-4 font-medium transition-colors"
        >
          {first.match[2]}
        </a>
      )
      remaining = first.match[4]
    }
  }

  return parts
}
