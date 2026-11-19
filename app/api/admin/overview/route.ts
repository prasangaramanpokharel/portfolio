import { NextResponse } from "next/server"
import { sql } from "@/lib/db"
import { checkAdminAuth } from "@/lib/admin-auth"
import { getBlogSettings } from "@/lib/blog-db"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const isAuthed = await checkAdminAuth()
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Parallel fetch from Neon Lakebase Postgres
    const [
      inquiriesStats,
      recentInquiries,
      postsStats,
      recentPosts,
      commentsStats,
      blogSettings,
      recentViews,
    ] = await Promise.all([
      // 1. Inquiries stats
      sql`
        SELECT 
          COUNT(*)::int as total,
          COUNT(*) FILTER (WHERE status = 'new')::int as new,
          COUNT(*) FILTER (WHERE status = 'contacted')::int as contacted,
          COUNT(*) FILTER (WHERE status = 'accepted')::int as accepted,
          COUNT(*) FILTER (WHERE status = 'completed')::int as completed
        FROM inquiries;
      `,
      // 2. Recent 6 inquiries
      sql`
        SELECT id, service, name, email, budget, timeline, status, created_at, details
        FROM inquiries
        ORDER BY id DESC
        LIMIT 6;
      `,
      // 3. Post stats
      sql`
        SELECT 
          COUNT(*)::int as total,
          COUNT(*) FILTER (WHERE published = true)::int as published,
          COALESCE(SUM(views_count), 0)::int as total_views,
          COALESCE(SUM(likes_count), 0)::int as total_likes
        FROM posts;
      `,
      // 4. Recent 5 posts with category
      sql`
        SELECT p.id, p.title, p.slug, p.cover_image, p.published, p.views_count, p.likes_count, p.published_at, p.created_at, c.name as category_name
        FROM posts p
        LEFT JOIN categories c ON p.category_id = c.id
        ORDER BY p.id DESC
        LIMIT 5;
      `,
      // 5. Comments stats
      sql`
        SELECT 
          COUNT(*)::int as total,
          COUNT(*) FILTER (WHERE approved = false)::int as pending
        FROM post_comments;
      `,
      // 6. Blog Settings & Auto-Pilot telemetry
      getBlogSettings(),
      // 7. Recent views telemetry (last 24 hours)
      sql`
        SELECT COUNT(*)::int as views_24h,
               COUNT(DISTINCT reader_ip)::int as unique_visitors_24h,
               COUNT(*) FILTER (WHERE country_code IN ('US', 'GB', 'CA', 'AU', 'DE', 'NL'))::int as tier1_views_24h
        FROM post_views
        WHERE viewed_at >= NOW() - INTERVAL '24 hours';
      `,
    ])

    const inq = (inquiriesStats as Record<string, unknown>[])[0] || { total: 0, new: 0, contacted: 0, accepted: 0, completed: 0 }
    const pst = (postsStats as Record<string, unknown>[])[0] || { total: 0, published: 0, total_views: 0, total_likes: 0 }
    const cmt = (commentsStats as Record<string, unknown>[])[0] || { total: 0, pending: 0 }
    const views = (recentViews as Record<string, unknown>[])[0] || { views_24h: 0, unique_visitors_24h: 0, tier1_views_24h: 0 }

    return NextResponse.json({
      success: true,
      stats: {
        inquiries: inq,
        posts: pst,
        comments: cmt,
        views,
        autoPilot: {
          auto_mode: blogSettings.auto_mode,
          status: blogSettings.auto_publish_status,
          cron_interval: blogSettings.cron_interval,
          next_run_at: blogSettings.next_run_at,
          last_run_at: blogSettings.last_run_at,
          total_auto_published: blogSettings.total_auto_published || 0,
          last_post_title: blogSettings.last_post_title,
          last_post_slug: blogSettings.last_post_slug,
        },
        system: {
          neonStatus: "connected",
          aiProvider: process.env.DEEPSEEK_API_KEY ? "DeepSeek-V4.1-Flash" : "OpenAI",
          aiModel: process.env.DEEPSEEK_MODEL || "deepseek-flash",
        },
      },
      recentInquiries,
      recentPosts,
    })
  } catch (error: unknown) {
    console.error("GET /api/admin/overview error:", error)
    const message = error instanceof Error ? error.message : "Failed to load admin overview metrics"
    return NextResponse.json(
      { error: message },
      { status: 500 }
    )
  }
}
