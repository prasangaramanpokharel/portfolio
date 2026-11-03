"use client"

import * as React from "react"
import { Copy, Check, ChevronDown } from "lucide-react"
import { SiMarkdown, SiAnthropic, SiV0 } from "react-icons/si"
import { RiOpenaiFill } from "react-icons/ri"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export interface BlogPostData {
  title: string
  slug: string
  excerpt?: string
  content?: string
  category_name?: string
}

interface BlogCopyPageDropdownProps {
  post: BlogPostData
  className?: string
}

// Official Scira AI icon matching the exact vector paths
function SciraIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M612.87 232.06C616.94 247.95 624 261.05 634.17 271.21C644.33 281.38 657.43 288.44 673.32 292.51C657.43 296.57 644.33 303.64 634.17 313.8C624 323.97 616.94 337.07 612.87 352.95C608.8 337.07 601.74 323.97 591.57 313.8C581.41 303.64 568.31 296.57 552.42 292.51C568.31 288.44 581.41 281.38 591.57 271.21C601.74 261.05 608.8 247.95 612.87 232.06Z" />
      <path d="M791.78 45.68C796.87 65.54 805.7 81.91 818.4 94.62C831.11 107.32 847.48 116.15 867.34 121.24C847.48 126.32 831.11 135.15 818.4 147.86C805.69 160.57 796.87 176.94 791.78 196.8C786.7 176.94 777.87 160.57 765.16 147.86C752.45 135.15 736.08 126.32 716.22 121.24C736.08 116.15 752.45 107.32 765.16 94.62C777.87 81.91 786.7 65.54 791.78 45.68Z" />
      <path
        d="M760.63 764.34C720.72 814.62 669.84 855.1 611.87 882.69C553.91 910.29 490.4 924.26 426.21 923.53C362.02 922.81 298.85 907.42 241.52 878.53C184.19 849.64 134.23 808.03 95.45 756.86C56.68 705.7 30.12 646.35 17.81 583.34C5.5 520.34 7.76 455.35 24.43 393.36C41.09 331.36 71.71 274 113.95 225.66C156.18 177.32 208.92 139.27 268.12 114.44"
        fill="none"
        stroke="currentColor"
        strokeWidth="56"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function BlogCopyPageDropdown({ post, className }: BlogCopyPageDropdownProps) {
  const [copied, setCopied] = React.useState(false)
  const [copiedMarkdown, setCopiedMarkdown] = React.useState(false)

  const articleUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/blog/${post.slug}`
      : `https://prasangapokharel.com.np/blog/${post.slug}`

  // 1. Copy URL handler (Default button action)
  const handleCopyPage = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback
    }
  }

  // 2. View/Copy as Markdown
  const handleCopyMarkdown = async () => {
    try {
      const markdownPayload = [
        `# ${post.title}`,
        "",
        post.excerpt ? `> ${post.excerpt}` : "",
        "",
        post.content || "",
        "",
        `---`,
        `*Original article: [${post.title}](${articleUrl})*`,
      ]
        .filter(Boolean)
        .join("\n")

      await navigator.clipboard.writeText(markdownPayload)
      setCopiedMarkdown(true)
      setTimeout(() => setCopiedMarkdown(false), 2500)
    } catch {
      // Fallback
    }
  }

  // 3. Open in v0
  const handleOpenV0 = () => {
    const prompt = `Review this technical architecture article: ${post.title} (${articleUrl})`
    window.open(`https://v0.dev/chat?q=${encodeURIComponent(prompt)}`, "_blank", "noopener,noreferrer")
  }

  // 4. Open in ChatGPT
  const handleOpenChatGPT = () => {
    const prompt = `Read and explain the technical architecture in this article: ${articleUrl}`
    window.open(`https://chatgpt.com/?q=${encodeURIComponent(prompt)}`, "_blank", "noopener,noreferrer")
  }

  // 5. Open in Claude
  const handleOpenClaude = () => {
    const prompt = `Analyze this software engineering breakdown and benchmark: ${articleUrl}`
    window.open(`https://claude.ai/new?q=${encodeURIComponent(prompt)}`, "_blank", "noopener,noreferrer")
  }

  // 6. Open in Scira
  const handleOpenScira = () => {
    window.open(`https://scira.app/?q=${encodeURIComponent(articleUrl)}`, "_blank", "noopener,noreferrer")
  }

  return (
    <div className={cn("inline-flex items-center", className)}>
      <div className="inline-flex items-center rounded-lg border border-border/70 bg-muted/30 hover:bg-muted/50 dark:bg-zinc-900/50 dark:hover:bg-zinc-800/60 shadow-xs transition-colors">
        {/* Main Copy Button */}
        <button
          type="button"
          onClick={handleCopyPage}
          className="group inline-flex items-center gap-2 px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:bg-muted/60 dark:hover:bg-zinc-800/60 rounded-l-lg transition-colors cursor-pointer select-none"
          title="Copy Article URL"
        >
          {copied ? (
            <>
              <Check className="size-4 text-emerald-500 stroke-[2.2]" />
              <span className="text-emerald-500 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-4 text-foreground/80 group-hover:text-foreground stroke-[1.8] transition-colors" />
              <span>Copy Page</span>
            </>
          )}
        </button>

        {/* Subtle Vertical Divider */}
        <div className="h-4 w-[1px] bg-border/70" />

        {/* Dropdown Menu Trigger */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className="group inline-flex items-center justify-center px-2 py-1.5 text-xs sm:text-sm text-foreground/80 hover:text-foreground hover:bg-muted/60 dark:hover:bg-zinc-800/60 rounded-r-lg transition-colors cursor-pointer outline-none"
            aria-label="More Options"
          >
            <ChevronDown className="size-4 stroke-[2] transition-transform duration-200 group-data-popup-open:rotate-180" />
          </DropdownMenuTrigger>

          <DropdownMenuContent
            align="end"
            sideOffset={6}
            className="w-56 p-1.5 rounded-2xl border border-border/70 bg-popover/95 backdrop-blur-md shadow-xl text-popover-foreground z-50 animate-in fade-in-0 zoom-in-95"
          >
            {/* 1. View as Markdown */}
            <DropdownMenuItem
              onClick={handleCopyMarkdown}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm cursor-pointer hover:bg-muted/80 dark:hover:bg-zinc-800/80 transition-colors group"
            >
              <div className="size-4 flex items-center justify-center shrink-0 text-foreground/80 group-hover:text-foreground">
                {copiedMarkdown ? (
                  <Check className="size-4 text-emerald-500 stroke-[2.2]" />
                ) : (
                  <SiMarkdown className="size-4" />
                )}
              </div>
              <span className="flex-1 font-medium text-foreground">
                {copiedMarkdown ? "Markdown Copied!" : "View as Markdown"}
              </span>
            </DropdownMenuItem>

            {/* 2. Open in v0 */}
            <DropdownMenuItem
              onClick={handleOpenV0}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm cursor-pointer hover:bg-muted/80 dark:hover:bg-zinc-800/80 transition-colors group"
            >
              <div className="size-4 flex items-center justify-center shrink-0 text-foreground/80 group-hover:text-foreground">
                <SiV0 className="size-4" />
              </div>
              <span className="flex-1 font-medium text-foreground">Open in v0</span>
            </DropdownMenuItem>

            {/* 3. Open in ChatGPT */}
            <DropdownMenuItem
              onClick={handleOpenChatGPT}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm cursor-pointer hover:bg-muted/80 dark:hover:bg-zinc-800/80 transition-colors group"
            >
              <div className="size-4 flex items-center justify-center shrink-0 text-foreground/80 group-hover:text-foreground">
                <RiOpenaiFill className="size-4" />
              </div>
              <span className="flex-1 font-medium text-foreground">Open in ChatGPT</span>
            </DropdownMenuItem>

            {/* 4. Open in Claude */}
            <DropdownMenuItem
              onClick={handleOpenClaude}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm cursor-pointer hover:bg-muted/80 dark:hover:bg-zinc-800/80 transition-colors group"
            >
              <div className="size-4 flex items-center justify-center shrink-0 text-foreground/80 group-hover:text-foreground">
                <SiAnthropic className="size-4" />
              </div>
              <span className="flex-1 font-medium text-foreground">Open in Claude</span>
            </DropdownMenuItem>

            {/* 5. Open in Scira */}
            <DropdownMenuItem
              onClick={handleOpenScira}
              className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm cursor-pointer hover:bg-muted/80 dark:hover:bg-zinc-800/80 transition-colors group"
            >
              <div className="size-4 flex items-center justify-center shrink-0 text-foreground/80 group-hover:text-foreground">
                <SciraIcon className="size-4" />
              </div>
              <span className="flex-1 font-medium text-foreground">Open in Scira</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}
