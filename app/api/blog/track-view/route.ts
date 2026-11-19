import { NextRequest, NextResponse } from "next/server"
import { recordPostView } from "@/lib/blog-db"

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { postId, referrer } = body

    if (!postId || isNaN(Number(postId))) {
      return NextResponse.json({ error: "Valid postId is required" }, { status: 400 })
    }

    // 1. Resolve Client IP
    const forwarded = req.headers.get("x-forwarded-for")
    const realIp = req.headers.get("x-real-ip")
    let clientIp = (forwarded ? forwarded.split(",")[0].trim() : realIp) || "127.0.0.1"

    const userAgent = req.headers.get("user-agent") || ""
    const isMobileFromUA = /mobile|android|iphone|ipad|ipod/i.test(userAgent)

    // 2. Geolocation lookup with timeout
    let geo = {
      country: "Nepal",
      countryCode: "NP",
      city: "Kathmandu",
      region: "Bagmati Province",
      latitude: 27.7172,
      longitude: 85.324,
      timezone: "Asia/Kathmandu",
      ispOrg: "WorldLink Communications",
      isMobile: isMobileFromUA,
      isVpn: false,
    }

    try {
      const isLocal = clientIp === "127.0.0.1" || clientIp === "::1" || clientIp.startsWith("192.168.")
      const targetQuery = isLocal ? "" : clientIp

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 2500)

      const ipqueryRes = await fetch(`https://api.ipquery.io/${targetQuery}`, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      })
      clearTimeout(timeoutId)

      if (ipqueryRes.ok) {
        const text = await ipqueryRes.text()
        try {
          const data = JSON.parse(text)
          if (data && data.location) {
            geo = {
              country: data.location.country || geo.country,
              countryCode: data.location.country_code || geo.countryCode,
              city: data.location.city || geo.city,
              region: data.location.state || geo.region,
              latitude: data.location.latitude || geo.latitude,
              longitude: data.location.longitude || geo.longitude,
              timezone: data.location.timezone || geo.timezone,
              ispOrg: data.isp?.org || data.isp?.isp || geo.ispOrg,
              isMobile: data.risk?.is_mobile ?? isMobileFromUA,
              isVpn: Boolean(data.risk?.is_vpn || data.risk?.is_proxy || data.risk?.is_tor),
            }
            if (data.ip) clientIp = data.ip
          }
        } catch {
          // If plain text IP was returned
          if (text && text.trim().length > 6) clientIp = text.trim()
        }
      }
    } catch {
      // Fallback defaults on network timeout
    }

    // 3. Record in Neon Postgres with 24-hour deduplication
    const result = await recordPostView({
      postId: Number(postId),
      ipAddress: clientIp,
      country: geo.country,
      countryCode: geo.countryCode,
      city: geo.city,
      region: geo.region,
      latitude: geo.latitude,
      longitude: geo.longitude,
      timezone: geo.timezone,
      ispOrg: geo.ispOrg,
      isMobile: geo.isMobile,
      isVpn: geo.isVpn,
      userAgent: userAgent.slice(0, 500),
      referrer: typeof referrer === "string" ? referrer.slice(0, 500) : null,
    })

    return NextResponse.json({
      success: true,
      isNew: result.isNew,
      viewsCount: result.viewsCount,
      geo: {
        country: geo.country,
        countryCode: geo.countryCode,
        city: geo.city,
      },
    })
  } catch (error: unknown) {
    console.error("Error tracking view:", error)
    const message = error instanceof Error ? error.message : "Failed to record view"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
