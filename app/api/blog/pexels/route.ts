import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get("query") || "technology software programming"
    const perPage = parseInt(searchParams.get("per_page") || "12", 10)
    const page = parseInt(searchParams.get("page") || "1", 10)

    const apiKey = process.env.PEXELS_API_KEY
    if (!apiKey) {
      return NextResponse.json({ error: "PEXELS_API_KEY is not configured" }, { status: 500 })
    }

    const pexelsUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(
      query
    )}&orientation=landscape&per_page=${perPage}&page=${page}`

    const response = await fetch(pexelsUrl, {
      headers: {
        Authorization: apiKey,
      },
    })

    if (!response.ok) {
      const errText = await response.text()
      console.error("Pexels API error:", response.status, errText)
      return NextResponse.json(
        { error: `Pexels API returned ${response.status}: ${errText}` },
        { status: 502 }
      )
    }

    interface PexelsPhoto {
      id: number
      width: number
      height: number
      url: string
      photographer: string
      photographer_url: string
      alt?: string
      src: {
        original: string
        large2x: string
        large: string
        medium: string
        small: string
      }
    }

    const data = await response.json()
    const photos = (data.photos || []).map((photo: PexelsPhoto) => ({
      id: photo.id,
      width: photo.width,
      height: photo.height,
      url: photo.url,
      photographer: photo.photographer,
      photographer_url: photo.photographer_url,
      alt: photo.alt || query,
      src: {
        original: photo.src.original,
        large2x: photo.src.large2x,
        large: photo.src.large,
        medium: photo.src.medium,
        small: photo.src.small,
      },
    }))

    return NextResponse.json({
      total_results: data.total_results,
      page: data.page,
      per_page: data.per_page,
      photos,
    })
  } catch (error: unknown) {
    console.error("Error in pexels search:", error)
    const message = error instanceof Error ? error.message : "Failed to search Pexels"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
