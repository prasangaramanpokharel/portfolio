import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "SkillFullStack — The Production AI Agent Skills Registry",
  description:
    "Equip Claude Code, Cursor, Antigravity, Windsurf, and Copilot with 25+ verified, zero-hallucination engineering skills, 400+ offline vendor docs, and native slash commands.",
  keywords: [
    "ai agent skills",
    "claude code skills",
    "cursor rules",
    "nextjs 16 skills",
    "cloudflare workers skills",
    "prompt engineering",
    "agentic coding",
    "skillfullstack",
    "mcp server development",
  ],
  authors: [{ name: "Prasanga Raman Pokharel" }],
  creator: "Prasanga Raman Pokharel",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.prasangapokharel.com.np/skillfullstack",
    title: "SkillFullStack — The Production AI Agent Skills Registry",
    description:
      "Stop AI hallucinations. 25+ verified engineering skills, 400+ bundled official documentation assets, native slash commands, and battle-tested production rules for Claude Code, Cursor, and Antigravity.",
    siteName: "SkillFullStack",
  },
  twitter: {
    card: "summary_large_image",
    title: "SkillFullStack — The Production AI Agent Skills Registry",
    description:
      "Equip Claude Code, Cursor, Antigravity, Windsurf, and Copilot with 25+ verified, zero-hallucination engineering skills.",
    creator: "@IcpayOfficial",
  },
}

export default function SkillFullStackLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
