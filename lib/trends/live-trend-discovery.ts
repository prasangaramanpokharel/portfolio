export interface LiveTrendTopic {
  title: string
  headline: string
  source: string
  sourceUrl?: string
  traffic?: string
  keywords: string[]
  categorySlug: string
  provider: 'google' | 'twitter' | 'fallback'
}

// Technical keyword matcher with boundary check
const TECH_REGEX = /\b(hack|hacked|cyberattack|breach|security|exploit|crypto|bitcoin|ethereum|binance|solana|blockchain|defi|openai|anthropic|claude|chatgpt|gemini|deepseek|llm|nvidia|gpu|next\.?js|react|golang|rust|kubernetes|aws|outage|downtime)\b/i

function matchesTechContext(text: string): boolean {
  return TECH_REGEX.test(text)
}

function inferCategorySlug(text: string): string {
  const lower = text.toLowerCase()
  if (/\b(ai|llm|gpt|deepseek|claude|gemini|agent)\b/.test(lower)) {
    return 'ai-agents'
  }
  if (/\b(hack|breach|crypto|blockchain|security|cloud|outage|exploit|binance|bitcoin|ethereum)\b/.test(lower)) {
    return 'system-architecture'
  }
  if (/\b(react|ui|frontend|animation)\b/.test(lower)) {
    return 'react'
  }
  if (/\b(next\.?js|vercel)\b/.test(lower)) {
    return 'nextjs'
  }
  if (/\b(kubernetes|docker|aws|devops)\b/.test(lower)) {
    return 'devops-cloud'
  }
  return 'system-architecture'
}

/**
 * Fetches real-time search trends from Google Trends RSS feeds across regions.
 */
export async function fetchLiveGoogleTechTrends(
  regions: string[] = ['US', 'GB', 'IN']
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
 * Fetches real-time tech conversations from X / Twitter API if credentials exist.
 */
export async function fetchLiveTwitterTechTrends(): Promise<LiveTrendTopic[]> {
  const found: LiveTrendTopic[] = []
  const bearerToken = process.env.TWITTER_BEARER_TOKEN || process.env.X_BEARER_TOKEN

  if (!bearerToken) return found

  const queries = [
    '(hack OR breach OR exploit OR outage OR ai) (binance OR cloud OR crypto OR tech) -is:retweet lang:en',
    '(openai OR anthropic OR deepseek OR "ai agent") (release OR benchmark OR update) -is:retweet lang:en',
  ]

  for (const q of queries) {
    try {
      const url = `https://api.x.com/2/tweets/search/recent?query=${encodeURIComponent(
        q
      )}&max_results=10&tweet.fields=created_at,public_metrics`

      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 4000)

      const res = await fetch(url, {
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${bearerToken}`,
        },
      })
      clearTimeout(timeout)

      if (!res.ok) continue

      const data = await res.json()
      const tweets = data?.data || []

      for (const t of tweets) {
        if (!t.text) continue
        const metrics = t.public_metrics || {}
        const totalEngagement = (metrics.retweet_count || 0) + (metrics.like_count || 0)

        // Only pick substantial tweets
        if (t.text.length > 50 && matchesTechContext(t.text)) {
          const firstLine = t.text.split('\n')[0].replace(/https:\/\/t\.co\/\S+/g, '').trim()
          found.push({
            title: firstLine.slice(0, 90),
            headline: t.text.replace(/https:\/\/t\.co\/\S+/g, '').trim(),
            source: 'Twitter / X Verified Stream',
            traffic: `${totalEngagement} interactions`,
            keywords: ['Twitter Tech Trend', 'Breaking Security', 'Real-time Analysis'],
            categorySlug: inferCategorySlug(t.text),
            provider: 'twitter',
          })
          break // Best representative tweet per query
        }
      }
    } catch {
      // Graceful network bypass
    }
  }

  return found
}

/**
 * Aggregates all live sources into a unified, prioritized real-time feed.
 */
export async function discoverLiveTrendingTopics(): Promise<LiveTrendTopic[]> {
  const [googleTrends, twitterTrends] = await Promise.all([
    fetchLiveGoogleTechTrends(),
    fetchLiveTwitterTechTrends(),
  ])

  const combined = [...googleTrends, ...twitterTrends]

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
