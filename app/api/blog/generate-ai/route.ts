import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const { topic, category, tone = "expert", keywords = "" } = await req.json()

    if (!topic || typeof topic !== "string" || topic.trim().length === 0) {
      return NextResponse.json({ error: "Topic is required" }, { status: 400 })
    }

    const providedKey = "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"
    const apiKey = (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith("sk-proj-"))
      ? process.env.OPENAI_API_KEY
      : providedKey

    const systemPrompt = `You are a world-class technical blog writer, developer advocate, and senior software engineer.
You write in-depth, captivating, high-ranking SEO technical articles for senior developers and engineering leaders.
When given a topic, you output a strictly valid JSON object with the following schema:

{
  "title": "Compelling, high-converting title (similar to '21 Best Free React Components Libraries To Kickstart Projects')",
  "slug": "url-friendly-slug-in-kebab-case",
  "excerpt": "A high-retention 2-sentence summary hook explaining what readers will learn and why it matters.",
  "content": "A comprehensive, highly detailed Markdown article (at least 600-1000 words). Include # H2 and ## H3 headers, code snippets with syntax highlighting, bullet points, best practice recommendations, and a concluding summary.",
  "reading_time_minutes": 6,
  "seo_title": "SEO title under 60 chars",
  "seo_description": "Compelling meta description between 140-160 chars with target keywords",
  "seo_keywords": "comma, separated, keywords",
  "pexels_query": "3-4 word keyword query for finding a relevant high-resolution landscape photo on Pexels (e.g. 'coding laptop desk' or 'mobile design mockup')",
  "suggested_tags": ["Tag1", "Tag2", "Tag3"]
}

Ensure the response contains ONLY the raw JSON object, without backticks or markdown wrap around the json block.`

    const userPrompt = `Generate a full, production-ready technical blog post for:
Topic: "${topic.trim()}"
${category ? `Category Context: "${category}"` : ""}
${keywords ? `Target Keywords: "${keywords}"` : ""}
Tone: ${tone}`

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        temperature: 0.7,
        response_format: { type: "json_object" },
      }),
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error("OpenAI API error:", response.status, errText)
      return NextResponse.json(
        { error: `OpenAI API returned status ${response.status}: ${errText}` },
        { status: 502 }
      )
    }

    const data = await response.json()
    const content = data.choices?.[0]?.message?.content
    if (!content) {
      return NextResponse.json({ error: "No content received from OpenAI" }, { status: 500 })
    }

    const parsed = JSON.parse(content)
    return NextResponse.json(parsed)
  } catch (error: any) {
    console.error("Error in generate-ai:", error)
    return NextResponse.json({ error: error.message || "Failed to generate blog content" }, { status: 500 })
  }
}
