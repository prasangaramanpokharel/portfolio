interface GoogleTrendItem {
  query: string;
  approxTraffic: string;
  headline: string;
  source: string;
  url: string;
  pubDate: string;
}

export async function fetchGoogleTrends(geo: string = 'US'): Promise<GoogleTrendItem[]> {
  const url = `https://trends.google.com/trending/rss?geo=${geo.toUpperCase()}`;
  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      },
    });

    if (!res.ok) {
      throw new Error(`Google Trends HTTP error: ${res.status}`);
    }

    const xml = await res.text();
    const items: GoogleTrendItem[] = [];
    const itemMatches = xml.matchAll(/<item>([\s\S]*?)<\/item>/g);

    for (const match of itemMatches) {
      const itemContent = match[1];
      const titleMatch = itemContent.match(/<title>([\s\S]*?)<\/title>/);
      const trafficMatch = itemContent.match(/<ht:approx_traffic>([\s\S]*?)<\/ht:approx_traffic>/);
      const headlineMatch = itemContent.match(/<ht:news_item_title>([\s\S]*?)<\/ht:news_item_title>/);
      const sourceMatch = itemContent.match(/<ht:news_item_source>([\s\S]*?)<\/ht:news_item_source>/);
      const urlMatch = itemContent.match(/<ht:news_item_url>([\s\S]*?)<\/ht:news_item_url>/);
      const dateMatch = itemContent.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

      if (titleMatch) {
        items.push({
          query: titleMatch[1].replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1').trim(),
          approxTraffic: trafficMatch ? trafficMatch[1].trim() : 'N/A',
          headline: headlineMatch
            ? headlineMatch[1]
                .replace(/&apos;/g, "'")
                .replace(/&amp;/g, '&')
                .replace(/&quot;/g, '"')
                .replace(/<!\[CDATA\[(.*?)\]\]>/g, '$1')
                .trim()
            : '',
          source: sourceMatch ? sourceMatch[1].trim() : '',
          url: urlMatch ? urlMatch[1].trim() : '',
          pubDate: dateMatch ? dateMatch[1].trim() : '',
        });
      }
    }

    return items;
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`Failed to fetch Google Trends for ${geo}:`, message);
    return [];
  }
}

async function main() {
  const geoArg = (process.argv[2] || 'US').toUpperCase();
  const regions: Record<string, string> = {
    US: 'United States',
    IN: 'India',
    GB: 'United Kingdom',
    CA: 'Canada',
    AU: 'Australia',
    JP: 'Japan',
    DE: 'Germany',
  };

  const name = regions[geoArg] || geoArg;
  console.log('==================================================================');
  console.log(`       📈 REAL-TIME GOOGLE SEARCH TRENDS: ${name} (${geoArg})     `);
  console.log('==================================================================\n');

  const trends = await fetchGoogleTrends(geoArg);

  if (trends.length === 0) {
    console.log('No trending searches found for this region.');
    return;
  }

  trends.slice(0, 15).forEach((item, index) => {
    const traffic = item.approxTraffic !== 'N/A' ? ` · [${item.approxTraffic} searches]` : '';
    console.log(`${(index + 1).toString().padStart(2, ' ')}. ${item.query}${traffic}`);
    if (item.headline) {
      console.log(`    📰 "${item.headline}"`);
      if (item.source) console.log(`       Source: ${item.source}`);
    }
    console.log('');
  });
}

main().catch((err) => {
  console.error('Fatal error in Google Trends fetcher:', err);
  process.exit(1);
});
