export interface LiveTrendTopic {
  title: string
  headline: string
  source: string
  sourceUrl?: string
  traffic?: string
  keywords: string[]
  categorySlug: string
  provider: 'google' | 'twitter' | 'hackernews' | 'arstechnica' | 'fallback'
}

// Technical keyword matcher with boundary check
const TECH_REGEX = /\b(hack|hacked|cyberattack|breach|security|exploit|crypto|bitcoin|ethereum|binance|solana|blockchain|defi|openai|anthropic|claude|chatgpt|gemini|deepseek|llm|nvidia|gpu|next\.?js|react|golang|rust|kubernetes|aws|outage|downtime|postgres|database|kernel|linux|ai|agent|vibe|firmware|uefi|cursor)\b/i

function matchesTechContext(text: string): boolean {
  return TECH_REGEX.test(text)
}

function inferCategorySlug(text: string): string {
  const lower = text.toLowerCase()
  if (/\b(ai|llm|gpt|deepseek|claude|gemini|agent|cursor|anthropic|openai)\b/.test(lower)) {
    return 'ai-agents'
  }
  if (/\b(hack|breach|security|firmware|uefi|exploit|crypto|blockchain|binance|bitcoin|ethereum)\b/.test(lower)) {
    return 'system-architecture'
  }
  if (/\b(react|ui|frontend|animation|design system)\b/.test(lower)) {
    return 'react'
  }
  if (/\b(next\.?js|vercel|turbopack)\b/.test(lower)) {
    return 'nextjs'
  }
  if (/\b(kubernetes|docker|aws|devops|gpu|cluster|slurm|ray)\b/.test(lower)) {
    return 'devops-cloud'
  }
  if (/\b(go|golang|grpc|microservices)\b/.test(lower)) {
    return 'go-microservices'
  }
  if (/\b(rust|cargo|memory safety)\b/.test(lower)) {
    return 'rust'
  }
  return 'system-architecture'
}

/**
 * Fetches real-time technical stories from Hacker News (Y Combinator).
 */
export async function fetchLiveHackerNewsTrends(): Promise<LiveTrendTopic[]> {
  const found: LiveTrendTopic[] = []
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 4000)

    const res = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json', {
      signal: controller.signal,
    })
    clearTimeout(timeout)

    if (!res.ok) return found

    const topIds: number[] = await res.json()
    const candidates = topIds.slice(0, 15)

    const itemPromises = candidates.map(async (id) => {
      try {
        const itemRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
        if (itemRes.ok) return await itemRes.json()
      } catch {
        return null
      }
    })

    const items = await Promise.all(itemPromises)

    for (const item of items) {
      if (!item || !item.title) continue
      if (matchesTechContext(item.title) && (item.score || 0) >= 50) {
        found.push({
          title: item.title,
          headline: item.title,
          source: 'Hacker News (Y Combinator)',
          sourceUrl: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
          traffic: `${item.score || 100}+ points`,
          keywords: [
            ...item.title.split(' ').filter((w: string) => w.length > 3),
            'Hacker News Trend',
            'Technical Architecture',
          ],
          categorySlug: inferCategorySlug(item.title),
          provider: 'hackernews',
        })
      }
    }
  } catch (err) {
    console.warn('[Trends] Hacker News fetch bypass:', err)
  }

  return found
}

/**
 * Fetches breaking cybersecurity and system architecture news from Ars Technica.
 */
export async function fetchLiveArsTechnicaTrends(): Promise<LiveTrendTopic[]> {
  const found: LiveTrendTopic[] = []
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 4000)

    const res = await fetch('https://feeds.arstechnica.com/arstechnica/technology-lab', {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Portfolio-Trend-Discovery/1.0',
      },
    })
    clearTimeout(timeout)

    if (!res.ok) return found

    const xml = await res.text()
    const matches = [...xml.matchAll(/<item>[\s\S]*?<title>(.*?)<\/title>[\s\S]*?<link>(.*?)<\/link>[\s\S]*?<\/item>/g)]

    for (const match of matches.slice(0, 8)) {
      const title = match[1]?.replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1').trim()
      const link = match[2]?.trim()

      if (title && matchesTechContext(title)) {
        found.push({
          title,
          headline: title,
          source: 'Ars Technica (USA Technology Lab)',
          sourceUrl: link,
          traffic: 'Breaking Trend',
          keywords: [
            ...title.split(' ').filter((w: string) => w.length > 3),
            'USA Tech News',
            'Systems Architecture',
          ],
          categorySlug: inferCategorySlug(title),
          provider: 'arstechnica',
        })
      }
    }
  } catch (err) {
    console.warn('[Trends] Ars Technica fetch bypass:', err)
  }

  return found
}

/**
 * Fetches real-time search trends from Google Trends RSS feeds across regions.
 */
export async function fetchLiveGoogleTechTrends(
  regions: string[] = ['US', 'GB']
): Promise<LiveTrendTopic[]> {
  const found: LiveTrendTopic[] = []

  for (const geo of regions) {
    try {
      const url = `https://trends.google.com/trending/rss?geo=${geo.toUpperCase()}`
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 4000)

      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko)',
        },
      })
      clearTimeout(timeout)

      if (!res.ok) continue

      const xml = await res.text()
      const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g)

      for (const match of itemMatches) {
        const itemContent = match[1]
        const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/)
        const trafficMatch = itemContent.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/)
        const headlineMatch = itemContent.match(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/)
        const sourceMatch = itemContent.match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/)
        const urlMatch = itemContent.match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/)

        if (!titleMatch) continue

        const query = titleMatch[1].replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1').trim()
        const headline = headlineMatch
          ? headlineMatch[1]
              .replace(/&apos;/g, "'")
              .replace(/&amp;/g, '&')
              .replace(/&quot;/g, '"')
              .replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1')
              .trim()
          : ''
        const source = sourceMatch ? sourceMatch[1].trim() : 'Google Trends'
        const newsUrl = urlMatch ? urlMatch[1].trim() : ''
        const traffic = trafficMatch ? trafficMatch[1].trim() : '500+'

        const fullText = `${query} ${headline}`
        if (matchesTechContext(fullText)) {
          found.push({
            title: query,
            headline: headline || query,
            source,
            sourceUrl: newsUrl,
            traffic,
            keywords: [query, ...query.split(' ').filter((w) => w.length > 3), 'Breaking News', 'Technical Analysis'],
            categorySlug: inferCategorySlug(fullText),
            provider: 'google',
          })
        }
      }
    } catch {
      // Graceful timeout or network bypass
    }
  }

  return found
}

/**
 * Aggregates all live sources into a unified, prioritized real-time feed.
 */
export async function discoverLiveTrendingTopics(): Promise<LiveTrendTopic[]> {
  const [hnTrends, arsTrends, googleTrends] = await Promise.all([
    fetchLiveHackerNewsTrends(),
    fetchLiveArsTechnicaTrends(),
    fetchLiveGoogleTechTrends(),
  ])

  const combined = [...hnTrends, ...arsTrends, ...googleTrends]

  // Deduplicate by normalized title
  const seen = new Set<string>()
  const unique: LiveTrendTopic[] = []

  for (const item of combined) {
    const key = item.title.toLowerCase().trim()
    if (!seen.has(key)) {
      seen.add(key)
      unique.push(item)
    }
  }

  return unique
}
