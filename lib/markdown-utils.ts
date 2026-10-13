export interface TocItem {
  id: string
  text: string
  level: number
}

export function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-") || "section"
  )
}

export function extractTocFromMarkdown(markdown: string): TocItem[] {
  const lines = markdown.split("\n")
  const toc: TocItem[] = []
  const counts = new Map<string, number>()

  for (const line of lines) {
    const match = line.match(/^(#{2,4})\s+(.+)$/)
    if (match) {
      const hashes = match[1]
      const rawText = match[2].trim()
      // Strip formatting like **bold** or `code`
      const cleanText = rawText.replace(/\*\*(.*?)\*\*/g, "$1").replace(/`(.*?)`/g, "$1")
      const baseId = slugifyHeading(cleanText)

      const currentCount = counts.get(baseId) || 0
      counts.set(baseId, currentCount + 1)
      const id = currentCount === 0 ? baseId : `${baseId}-${currentCount}`

      toc.push({
        id,
        text: cleanText,
        level: hashes.length, // 2 = H2, 3 = H3
      })
    }
  }

  return toc
}
