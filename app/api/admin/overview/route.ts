import { NextResponse } from "next/server"
import { getInquiries, getInquiryStats } from "@/lib/db"
import { checkAdminAuth } from "@/lib/admin-auth"
import {
  getAllCommentsAdmin,
  getAllPostsAdmin,
  getBlogAnalytics,
  getBlogSettings,
} from "@/lib/blog-db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const [
      inqStats,
      allInquiries,
      allPosts,
      allComments,
      blogSettings,
      analytics,
    ] = await Promise.all([
      getInquiryStats(),
      getInquiries(),
      getAllPostsAdmin(),
      getAllCommentsAdmin(),
      getBlogSettings(),
      getBlogAnalytics({ days: 1 }),
    ])

    const publishedPosts = allPosts.filter((p) => p.published)
    const totalViews = allPosts.reduce((sum, p) => sum + (p.views_count || 0), 0)
    const totalLikes = allPosts.reduce((sum, p) => sum + (p.likes_count || 0), 0)

    return NextResponse.json({
      success: true,
      stats: {
        inquiries: inqStats,
        posts: {
          total: allPosts.length,
          published: publishedPosts.length,
          total_views: totalViews,
          total_likes: totalLikes,
        },
        comments: {
          total: allComments.length,
          pending: allComments.filter((c) => !c.is_approved).length,
        },
        views: {
          views_24h: analytics.totalViews,
          unique_visitors_24h: analytics.uniqueVisitors,
          tier1_views_24h: analytics.topCountries
            .filter((c) => ["US", "GB", "CA", "AU", "DE", "NL"].includes(c.country_code))
            .reduce((s, c) => s + c.views, 0),
        },
        autoPilot: {
          auto_mode: blogSettings.auto_mode,
          linkedin_auto_post: blogSettings.linkedin_auto_post,
          status: blogSettings.auto_publish_status,
          cron_interval: blogSettings.cron_interval,
          next_run_at: blogSettings.next_run_at,
          last_run_at: blogSettings.last_run_at,
          total_auto_published: blogSettings.total_auto_published || 0,
          last_post_title: blogSettings.last_post_title,
          last_post_slug: blogSettings.last_post_slug,
        },
        system: {
          icpdbStatus: "connected",
          neonStatus: "icpdb-connected",
          aiProvider: process.env.DEEPSEEK_API_KEY ? "DeepSeek-V4.1-Flash" : "OpenAI",
          aiModel: process.env.DEEPSEEK_MODEL || "deepseek-flash",
        },
      },
      recentInquiries: allInquiries.slice(0, 6),
      recentPosts: allPosts.slice(0, 5),
    })
  } catch (error: unknown) {
    console.error("GET /api/admin/overview error:", error)
    const message = error instanceof Error ? error.message : "Failed to load admin overview metrics"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
