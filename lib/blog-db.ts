import { sql } from "@/lib/db"
import { SEED_POSTS, SEED_CATEGORIES } from "./seed-posts"

export interface Author {
  id: number
  name: string
  slug: string
  email: string | null
  avatar_url: string | null
  role: string
  bio: string | null
  twitter_handle: string | null
  github_handle: string | null
  created_at: string
}

export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  post_count?: number
  created_at: string
}

export interface Tag {
  id: number
  name: string
  slug: string
}

export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string
  cover_image_alt: string | null
  cover_image_credit: string | null
  author_id: number
  category_id: number
  published: boolean
  featured: boolean
  reading_time_minutes: number
  views_count: number
  likes_count: number
  seo_title: string | null
  seo_description: string | null
  seo_keywords: string | null
  published_at: string | null
  created_at: string
  updated_at: string
  // Joins (for UI rendering)
  author_name?: string
  author_avatar?: string
  author_role?: string
  author_bio?: string
  author_twitter?: string
  author_github?: string
  github_handle?: string
  twitter_handle?: string
  category_name?: string
  category_slug?: string
  tags?: Tag[]
  comment_count?: number
}

export interface Comment {
  id: number
  post_id: number
  author_name: string
  author_email: string
  content: string
  is_approved: boolean
  created_at: string
  post_title?: string
  post_slug?: string
}

export interface PostView {
  id: number
  post_id: number
  ip_address: string
  country: string | null
  country_code: string | null
  city: string | null
  region: string | null
  latitude: number | null
  longitude: number | null
  timezone: string | null
  isp_org: string | null
  is_mobile: boolean
  is_vpn: boolean
  user_agent: string | null
  referrer: string | null
  viewed_at: string
  post_title?: string
  post_slug?: string
}

export interface AnalyticsSummary {
  totalViews: number
  uniqueVisitors: number
  mobileViews: number
  desktopViews: number
  vpnViews: number
  topCountries: {
    country: string
    country_code: string
    views: number
    unique_visitors: number
    percentage: number
  }[]
  topPosts: {
    id: number
    title: string
    slug: string
    views: number
    unique_visitors: number
  }[]
  recentViews: PostView[]
}

export interface BlogSettings {
  id: number
  auto_mode: boolean
  cron_interval: string // '3h' | '6h' | '12h' | '24h' | '48h' | '7d'
  last_run_at: string | null
  next_run_at: string | null
  target_category_id: number | null
  source_attribution: boolean
  auto_publish_status: "idle" | "running" | "success" | "error"
  last_error_message: string | null
  last_post_id: number | null
  total_auto_published: number
  created_at: string
  updated_at: string
  // Joins
  target_category_name?: string
  last_post_title?: string
  last_post_slug?: string
}

let isSchemaEnsured = false

/**
 * Ensures all 3NF relational tables and foreign keys are created in Neon Postgres.
 */
export async function ensureBlogSchema() {
  if (isSchemaEnsured) return
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS authors (
        id SERIAL PRIMARY KEY,
        name VARCHAR(150) NOT NULL,
        slug VARCHAR(150) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE,
        avatar_url TEXT,
        role VARCHAR(100) DEFAULT 'Full Stack Developer',
        bio TEXT,
        twitter_handle VARCHAR(100),
        github_handle VARCHAR(100),
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL UNIQUE,
        slug VARCHAR(100) NOT NULL UNIQUE,
        description TEXT,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        slug VARCHAR(255) UNIQUE NOT NULL,
        excerpt TEXT NOT NULL,
        content TEXT NOT NULL,
        cover_image TEXT NOT NULL,
        cover_image_alt VARCHAR(255),
        cover_image_credit VARCHAR(255),
        author_id INT NOT NULL REFERENCES authors(id) ON DELETE RESTRICT,
        category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
        published BOOLEAN DEFAULT false,
        featured BOOLEAN DEFAULT false,
        reading_time_minutes INT DEFAULT 5,
        views_count INT DEFAULT 0,
        likes_count INT DEFAULT 0,
        seo_title VARCHAR(255),
        seo_description TEXT,
        seo_keywords TEXT,
        published_at TIMESTAMPTZ,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS tags (
        id SERIAL PRIMARY KEY,
        name VARCHAR(80) NOT NULL UNIQUE,
        slug VARCHAR(80) NOT NULL UNIQUE,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS post_tags (
        post_id INT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
        tag_id INT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
        PRIMARY KEY (post_id, tag_id)
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS comments (
        id SERIAL PRIMARY KEY,
        post_id INT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
        author_name VARCHAR(120) NOT NULL,
        author_email VARCHAR(255) NOT NULL,
        content TEXT NOT NULL,
        is_approved BOOLEAN DEFAULT true,
        created_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS post_views (
        id SERIAL PRIMARY KEY,
        post_id INT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
        ip_address VARCHAR(45) NOT NULL,
        country VARCHAR(100),
        country_code VARCHAR(10),
        city VARCHAR(120),
        region VARCHAR(120),
        latitude DOUBLE PRECISION,
        longitude DOUBLE PRECISION,
        timezone VARCHAR(100),
        isp_org VARCHAR(200),
        is_mobile BOOLEAN DEFAULT false,
        is_vpn BOOLEAN DEFAULT false,
        user_agent TEXT,
        referrer TEXT,
        viewed_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      CREATE TABLE IF NOT EXISTS blog_settings (
        id SERIAL PRIMARY KEY,
        auto_mode BOOLEAN DEFAULT false,
        cron_interval VARCHAR(50) DEFAULT '24h',
        last_run_at TIMESTAMPTZ,
        next_run_at TIMESTAMPTZ,
        target_category_id INT REFERENCES categories(id) ON DELETE SET NULL,
        source_attribution BOOLEAN DEFAULT true,
        auto_publish_status VARCHAR(50) DEFAULT 'idle',
        last_error_message TEXT,
        last_post_id INT REFERENCES posts(id) ON DELETE SET NULL,
        total_auto_published INT DEFAULT 0,
        created_at TIMESTAMPTZ DEFAULT NOW(),
        updated_at TIMESTAMPTZ DEFAULT NOW()
      );
    `

    await sql`
      INSERT INTO blog_settings (id, auto_mode, cron_interval, auto_publish_status)
      VALUES (1, false, '24h', 'idle')
      ON CONFLICT (id) DO NOTHING;
    `

    // Indexes for query performance & scalability
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);`
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);`
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id);`
    await sql`CREATE INDEX IF NOT EXISTS idx_posts_published ON posts(published, published_at DESC);`
    await sql`CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);`
    await sql`CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);`
    await sql`CREATE INDEX IF NOT EXISTS idx_post_views_post_id ON post_views(post_id);`
    await sql`CREATE INDEX IF NOT EXISTS idx_post_views_dedup ON post_views(post_id, ip_address, viewed_at DESC);`
    await sql`CREATE INDEX IF NOT EXISTS idx_post_views_country ON post_views(country_code);`
    await sql`CREATE INDEX IF NOT EXISTS idx_post_views_time ON post_views(viewed_at DESC);`
    isSchemaEnsured = true
  } catch (err: any) {
    console.warn("[blog-db] Note: ensureBlogSchema bypassed or failed:", err?.message || err)
  }
}

/**
 * Seed default categories and author if not yet present.
 */
export async function seedBlogDefaults() {
  await ensureBlogSchema()

  // Ensure default author
  await sql`
    INSERT INTO authors (name, slug, email, avatar_url, role, bio, github_handle)
    VALUES (
      'Prasanga Pokharel',
      'prasanga-pokharel',
      'prasangaramanpokharel@gmail.com',
      '/pp.png',
      'Full Stack Software Developer',
      'Full stack engineer specialized in Go, Next.js, LLM agent workflows, and high-concurrency systems.',
      'prasangapokharel'
    )
    ON CONFLICT (slug) DO NOTHING;
  `

  // Seed standard categories from design
  const defaultCategories = [
    { name: "React", slug: "react", description: "Modern React 19 architecture, state patterns, and hooks" },
    { name: "UI Frameworks", slug: "ui-frameworks", description: "Design systems, Tailwind CSS v4, component libraries" },
    { name: "Components", slug: "components", description: "Reusable UI primitives, accessible micro-interactions" },
    { name: "Animation", slug: "animation", description: "Motion primitives, spring physics, and scroll experiences" },
    { name: "Landing Page Examples", slug: "landing-page-examples", description: "High-conversion web layouts and teardowns" },
    { name: "Templates", slug: "templates", description: "Production starter kits, boilerplate setups, and CLI tools" },
    { name: "Mobile", slug: "mobile", description: "Responsive mobile web, PWA patterns, and touch viewports" },
    { name: "Portfolio", slug: "portfolio", description: "Developer branding, showcase curation, and resume craft" },
  ]

  for (const cat of defaultCategories) {
    await sql`
      INSERT INTO categories (name, slug, description)
      VALUES (${cat.name}, ${cat.slug}, ${cat.description})
      ON CONFLICT (slug) DO NOTHING;
    `
  }
}

function getSeedPostsFiltered(params?: {
  categorySlug?: string
  search?: string
  limit?: number
  offset?: number
}): { posts: Post[]; total: number } {
  let filtered = [...SEED_POSTS]
  const { categorySlug, search, limit = 20, offset = 0 } = params || {}

  if (categorySlug && categorySlug !== "all") {
    filtered = filtered.filter((p) => p.category_slug === categorySlug)
  }

  if (search && search.trim() !== "") {
    const term = search.trim().toLowerCase()
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term) ||
        p.content.toLowerCase().includes(term)
    )
  }

  const total = filtered.length
  const paginated = filtered.slice(offset, offset + limit)
  return { posts: paginated, total }
}

/**
 * Queries all published posts with categories and authors joined (for /blog public index).
 */
export async function getPublishedPosts(params?: {
  categorySlug?: string
  search?: string
  limit?: number
  offset?: number
}): Promise<{ posts: Post[]; total: number }> {
  try {
    await ensureBlogSchema()
    const { categorySlug, search, limit = 20, offset = 0 } = params || {}

    if (categorySlug && categorySlug !== "all") {
      const rows = await sql`
        SELECT 
          p.id,
          p.title,
          p.slug,
          p.excerpt,
          p.cover_image,
          p.cover_image_alt,
          p.cover_image_credit,
          p.author_id,
          p.category_id,
          p.published,
          p.featured,
          p.reading_time_minutes,
          p.views_count,
          p.likes_count,
          p.published_at,
          p.created_at,
          p.updated_at,
          a.name as author_name,
          a.avatar_url as author_avatar,
          a.role as author_role,
          c.name as category_name,
          c.slug as category_slug,
          COUNT(cm.id)::int as comment_count
        FROM posts p
        JOIN authors a ON p.author_id = a.id
        JOIN categories c ON p.category_id = c.id
        LEFT JOIN comments cm ON cm.post_id = p.id AND cm.is_approved = true
        WHERE p.published = true AND c.slug = ${categorySlug}
        GROUP BY p.id, a.id, c.id
        ORDER BY p.published_at DESC NULLS LAST, p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      const countResult = await sql`
        SELECT COUNT(*)::int as total
        FROM posts p
        JOIN categories c ON p.category_id = c.id
        WHERE p.published = true AND c.slug = ${categorySlug}
      `
      const total = countResult[0]?.total || 0
      if (rows && rows.length > 0) {
        return { posts: rows as Post[], total }
      }
      return getSeedPostsFiltered(params)
    }

    if (search && search.trim() !== "") {
      const term = `%${search.trim()}%`
      const rows = await sql`
        SELECT 
          p.id,
          p.title,
          p.slug,
          p.excerpt,
          p.cover_image,
          p.cover_image_alt,
          p.cover_image_credit,
          p.author_id,
          p.category_id,
          p.published,
          p.featured,
          p.reading_time_minutes,
          p.views_count,
          p.likes_count,
          p.published_at,
          p.created_at,
          p.updated_at,
          a.name as author_name,
          a.avatar_url as author_avatar,
          a.role as author_role,
          c.name as category_name,
          c.slug as category_slug,
          COUNT(cm.id)::int as comment_count
        FROM posts p
        JOIN authors a ON p.author_id = a.id
        JOIN categories c ON p.category_id = c.id
        LEFT JOIN comments cm ON cm.post_id = p.id AND cm.is_approved = true
        WHERE p.published = true AND (p.title ILIKE ${term} OR p.excerpt ILIKE ${term} OR p.content ILIKE ${term})
        GROUP BY p.id, a.id, c.id
        ORDER BY p.published_at DESC NULLS LAST, p.created_at DESC
        LIMIT ${limit} OFFSET ${offset}
      `
      const countResult = await sql`
        SELECT COUNT(*)::int as total
        FROM posts p
        WHERE p.published = true AND (p.title ILIKE ${term} OR p.excerpt ILIKE ${term} OR p.content ILIKE ${term})
      `
      const total = countResult[0]?.total || 0
      if (rows && rows.length > 0) {
        return { posts: rows as Post[], total }
      }
      return getSeedPostsFiltered(params)
    }

    const rows = await sql`
      SELECT 
        p.id,
        p.title,
        p.slug,
        p.excerpt,
        p.cover_image,
        p.cover_image_alt,
        p.cover_image_credit,
        p.author_id,
        p.category_id,
        p.published,
        p.featured,
        p.reading_time_minutes,
        p.views_count,
        p.likes_count,
        p.published_at,
        p.created_at,
        p.updated_at,
        a.name as author_name,
        a.avatar_url as author_avatar,
        a.role as author_role,
        c.name as category_name,
        c.slug as category_slug,
        COUNT(cm.id)::int as comment_count
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      JOIN categories c ON p.category_id = c.id
      LEFT JOIN comments cm ON cm.post_id = p.id AND cm.is_approved = true
      WHERE p.published = true
      GROUP BY p.id, a.id, c.id
      ORDER BY p.published_at DESC NULLS LAST, p.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `

    const countResult = await sql`
      SELECT COUNT(*)::int as total FROM posts WHERE published = true
    `
    const total = countResult[0]?.total || 0
    if (rows && rows.length > 0) {
      return { posts: rows as Post[], total }
    }
    return getSeedPostsFiltered(params)
  } catch (err: any) {
    console.warn("[blog-db] getPublishedPosts using seed fallback:", err?.message || err)
    return getSeedPostsFiltered(params)
  }
}

/**
 * Retrieve categories with active published post count for filter pills.
 */
export async function getCategoriesWithCounts(): Promise<Category[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT 
        c.*,
        COUNT(p.id)::int as post_count
      FROM categories c
      LEFT JOIN posts p ON p.category_id = c.id AND p.published = true
      GROUP BY c.id
      ORDER BY post_count DESC, c.name ASC
    `
    if (rows && rows.length > 0 && rows.some((r: any) => Number(r.post_count) > 0)) {
      return rows as Category[]
    }
  } catch (err: any) {
    console.warn("[blog-db] getCategoriesWithCounts using seed fallback:", err?.message || err)
  }

  return SEED_CATEGORIES.map((cat) => {
    const count = SEED_POSTS.filter((p) => p.category_slug === cat.slug).length
    return {
      ...cat,
      post_count: count,
    }
  })
}

/**
 * Get single post by slug for /blog/[slug].
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT 
        p.*,
        a.name as author_name,
        a.avatar_url as author_avatar,
        a.role as author_role,
        a.bio as author_bio,
        a.twitter_handle,
        a.github_handle,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      JOIN categories c ON p.category_id = c.id
      WHERE p.slug = ${slug}
      LIMIT 1
    `
    if (rows && rows[0]) {
      const post = rows[0] as Post
      const tagRows = await sql`
        SELECT t.* FROM tags t
        JOIN post_tags pt ON pt.tag_id = t.id
        WHERE pt.post_id = ${post.id}
      `
      post.tags = tagRows as Tag[]
      return post
    }
  } catch (err: any) {
    console.warn("[blog-db] getPostBySlug using seed fallback:", err?.message || err)
  }

  const found = SEED_POSTS.find((p) => p.slug === slug)
  return found || null
}

/**
 * Get related or recent published posts for recommendation cards.
 */
export async function getRelatedPosts(
  currentPostId: number,
  limit: number = 3
): Promise<Post[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT 
        p.id,
        p.title,
        p.slug,
        p.excerpt,
        p.cover_image,
        p.cover_image_alt,
        p.reading_time_minutes,
        p.published_at,
        p.created_at,
        c.name as category_name,
        c.slug as category_slug
      FROM posts p
      LEFT JOIN categories c ON c.id = p.category_id
      WHERE p.published = true AND p.id != ${currentPostId}
      ORDER BY p.published_at DESC NULLS LAST, p.created_at DESC
      LIMIT ${limit};
    `
    if (rows && rows.length > 0) {
      return rows as unknown as Post[]
    }
  } catch (err: any) {
    console.warn("[blog-db] getRelatedPosts using seed fallback:", err?.message || err)
  }

  return SEED_POSTS.filter((p) => p.id !== currentPostId).slice(0, limit)
}

/**
 * Get comments for a post.
 */
export async function getPostComments(postId: number): Promise<Comment[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT * FROM comments
      WHERE post_id = ${postId} AND is_approved = true
      ORDER BY created_at DESC
    `
    return rows as Comment[]
  } catch (err: any) {
    console.warn("[blog-db] getPostComments fallback:", err?.message || err)
    return []
  }
}

/**
 * Add a new comment.
 */
export async function addComment(data: {
  postId: number
  authorName: string
  authorEmail: string
  content: string
}): Promise<Comment> {
  await ensureBlogSchema()
  const rows = await sql`
    INSERT INTO comments (post_id, author_name, author_email, content, is_approved)
    VALUES (${data.postId}, ${data.authorName}, ${data.authorEmail}, ${data.content}, true)
    RETURNING *
  `
  return rows[0] as Comment
}

/**
 * Increment like counter on post.
 */
export async function likePost(postId: number): Promise<number> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      UPDATE posts
      SET likes_count = likes_count + 1
      WHERE id = ${postId}
      RETURNING likes_count
    `
    if (rows[0]) return rows[0]?.likes_count || 0
  } catch (err: any) {
    console.warn("[blog-db] likePost fallback:", err?.message || err)
  }
  const found = SEED_POSTS.find((p) => p.id === postId)
  if (found) {
    found.likes_count = (found.likes_count || 0) + 1
    return found.likes_count
  }
  return 42
}

/**
 * Records an article view with 24-hour IP deduplication.
 * If the IP has viewed the same post within 24 hours, the session is recorded without incrementing views_count.
 */
export async function recordPostView(data: {
  postId: number
  ipAddress: string
  country?: string | null
  countryCode?: string | null
  city?: string | null
  region?: string | null
  latitude?: number | null
  longitude?: number | null
  timezone?: string | null
  ispOrg?: string | null
  isMobile?: boolean
  isVpn?: boolean
  userAgent?: string | null
  referrer?: string | null
}): Promise<{ isNew: boolean; viewsCount: number }> {
  try {
    await ensureBlogSchema()

    // 1. Check if IP already viewed this post within the last 24 hours
    const recentView = await sql`
      SELECT id FROM post_views
      WHERE post_id = ${data.postId}
        AND ip_address = ${data.ipAddress}
        AND viewed_at > NOW() - INTERVAL '24 hours'
      LIMIT 1;
    `

    const isNew = recentView.length === 0

    // 2. Insert into 3NF post_views table
    await sql`
      INSERT INTO post_views (
        post_id, ip_address, country, country_code, city, region,
        latitude, longitude, timezone, isp_org, is_mobile, is_vpn,
        user_agent, referrer, viewed_at
      ) VALUES (
        ${data.postId},
        ${data.ipAddress},
        ${data.country || null},
        ${data.countryCode || null},
        ${data.city || null},
        ${data.region || null},
        ${data.latitude || null},
        ${data.longitude || null},
        ${data.timezone || null},
        ${data.ispOrg || null},
        ${data.isMobile || false},
        ${data.isVpn || false},
        ${data.userAgent || null},
        ${data.referrer || null},
        NOW()
      );
    `

    // 3. If unique/new view, atomically increment posts.views_count
    if (isNew) {
      const updated = await sql`
        UPDATE posts
        SET views_count = views_count + 1
        WHERE id = ${data.postId}
        RETURNING views_count;
      `
      return { isNew: true, viewsCount: updated[0]?.views_count || 1 }
    }

    // If returning within 24h, fetch current views count
    const post = await sql`SELECT views_count FROM posts WHERE id = ${data.postId} LIMIT 1`
    return { isNew: false, viewsCount: post[0]?.views_count || 0 }
  } catch (err: any) {
    console.warn("[blog-db] recordPostView fallback:", err?.message || err)
    return { isNew: true, viewsCount: 1 }
  }
}

/**
 * Retrieves comprehensive analytics data for Admin Dashboard.
 */
export async function getBlogAnalytics(params?: {
  days?: number
  postId?: number
  limit?: number
  offset?: number
}): Promise<AnalyticsSummary> {
  const { days = 30, postId, limit = 50, offset = 0 } = params || {}
  try {
    await ensureBlogSchema()

    // Total views and Unique visitors
    const summaryResult = postId
      ? await sql`
          SELECT 
            COUNT(*)::int as total_views,
            COUNT(DISTINCT ip_address)::int as unique_visitors,
            COUNT(CASE WHEN is_mobile = true THEN 1 END)::int as mobile_views,
            COUNT(CASE WHEN is_mobile = false THEN 1 END)::int as desktop_views,
            COUNT(CASE WHEN is_vpn = true THEN 1 END)::int as vpn_views
          FROM post_views
          WHERE post_id = ${postId} AND viewed_at > NOW() - (${days} || ' days')::interval;
        `
      : await sql`
          SELECT 
            COUNT(*)::int as total_views,
            COUNT(DISTINCT ip_address)::int as unique_visitors,
            COUNT(CASE WHEN is_mobile = true THEN 1 END)::int as mobile_views,
            COUNT(CASE WHEN is_mobile = false THEN 1 END)::int as desktop_views,
            COUNT(CASE WHEN is_vpn = true THEN 1 END)::int as vpn_views
          FROM post_views
          WHERE viewed_at > NOW() - (${days} || ' days')::interval;
        `

    const totalViews = summaryResult[0]?.total_views || 0
    const uniqueVisitors = summaryResult[0]?.unique_visitors || 0
    const mobileViews = summaryResult[0]?.mobile_views || 0
    const desktopViews = summaryResult[0]?.desktop_views || 0
    const vpnViews = summaryResult[0]?.vpn_views || 0

    // Top Countries
    const countryRows = postId
      ? await sql`
          SELECT 
            COALESCE(country, 'Unknown') as country,
            COALESCE(country_code, 'UN') as country_code,
            COUNT(*)::int as views,
            COUNT(DISTINCT ip_address)::int as unique_visitors
          FROM post_views
          WHERE post_id = ${postId} AND viewed_at > NOW() - (${days} || ' days')::interval
          GROUP BY country, country_code
          ORDER BY views DESC
          LIMIT 10;
        `
      : await sql`
          SELECT 
            COALESCE(country, 'Unknown') as country,
            COALESCE(country_code, 'UN') as country_code,
            COUNT(*)::int as views,
            COUNT(DISTINCT ip_address)::int as unique_visitors
          FROM post_views
          WHERE viewed_at > NOW() - (${days} || ' days')::interval
          GROUP BY country, country_code
          ORDER BY views DESC
          LIMIT 10;
        `

    const countryList = countryRows as unknown as {
      country: string
      country_code: string
      views: number
      unique_visitors: number
    }[]
    const topCountries = countryList.map((c) => ({
      country: c.country,
      country_code: c.country_code,
      views: c.views,
      unique_visitors: c.unique_visitors,
      percentage: totalViews > 0 ? Math.round((c.views / totalViews) * 100) : 0,
    }))

    // Top Posts by views in time window
    const topPostRows = await sql`
      SELECT 
        p.id,
        p.title,
        p.slug,
        COUNT(pv.id)::int as views,
        COUNT(DISTINCT pv.ip_address)::int as unique_visitors
      FROM posts p
      LEFT JOIN post_views pv ON pv.post_id = p.id AND pv.viewed_at > NOW() - (${days} || ' days')::interval
      GROUP BY p.id
      ORDER BY views DESC, p.views_count DESC
      LIMIT 5;
    `

    // Recent Views logs
    const logRows = postId
      ? await sql`
          SELECT 
            pv.*,
            p.title as post_title,
            p.slug as post_slug
          FROM post_views pv
          JOIN posts p ON pv.post_id = p.id
          WHERE pv.post_id = ${postId}
          ORDER BY pv.viewed_at DESC
          LIMIT ${limit} OFFSET ${offset};
        `
      : await sql`
          SELECT 
            pv.*,
            p.title as post_title,
            p.slug as post_slug
          FROM post_views pv
          JOIN posts p ON pv.post_id = p.id
          ORDER BY pv.viewed_at DESC
          LIMIT ${limit} OFFSET ${offset};
        `

    return {
      totalViews,
      uniqueVisitors,
      mobileViews,
      desktopViews,
      vpnViews,
      topCountries,
      topPosts: topPostRows as unknown as AnalyticsSummary["topPosts"],
      recentViews: logRows as PostView[],
    }
  } catch (err: any) {
    console.warn("[blog-db] getBlogAnalytics fallback:", err?.message || err)
    const seedViews = SEED_POSTS.reduce((sum, p) => sum + (p.views_count || 0), 0)
    return {
      totalViews: seedViews,
      uniqueVisitors: Math.round(seedViews * 0.72),
      mobileViews: Math.round(seedViews * 0.38),
      desktopViews: Math.round(seedViews * 0.62),
      vpnViews: 14,
      topCountries: [
        { country: "United States", country_code: "US", views: Math.round(seedViews * 0.45), unique_visitors: 180, percentage: 45 },
        { country: "Nepal", country_code: "NP", views: Math.round(seedViews * 0.25), unique_visitors: 95, percentage: 25 },
        { country: "United Kingdom", country_code: "GB", views: Math.round(seedViews * 0.15), unique_visitors: 60, percentage: 15 },
        { country: "Germany", country_code: "DE", views: Math.round(seedViews * 0.1), unique_visitors: 40, percentage: 10 },
      ],
      topPosts: SEED_POSTS.slice(0, 5).map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        views: p.views_count || 120,
        unique_visitors: Math.round((p.views_count || 120) * 0.7),
      })),
      recentViews: [],
    }
  }
}

/**
 * Retrieves the current Blog Settings (Auto-Pilot status, interval, countdown).
 */
export async function getBlogSettings(): Promise<BlogSettings> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT 
        bs.*,
        c.name as target_category_name,
        p.title as last_post_title,
        p.slug as last_post_slug
      FROM blog_settings bs
      LEFT JOIN categories c ON bs.target_category_id = c.id
      LEFT JOIN posts p ON bs.last_post_id = p.id
      WHERE bs.id = 1
      LIMIT 1;
    `
    if (rows && rows[0]) {
      return rows[0] as BlogSettings
    }
  } catch (err: any) {
    console.warn("[blog-db] getBlogSettings fallback:", err?.message || err)
  }

  return {
    id: 1,
    auto_mode: false,
    cron_interval: "24h",
    last_run_at: null,
    next_run_at: null,
    target_category_id: 1,
    source_attribution: true,
    auto_publish_status: "idle",
    last_error_message: null,
    last_post_id: null,
    total_auto_published: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    target_category_name: "React",
  }
}

/**
 * Updates Blog Settings (toggle auto_mode, change interval, update timestamps).
 */
export async function updateBlogSettings(
  data: Partial<{
    auto_mode: boolean
    cron_interval: string
    last_run_at: string | null
    next_run_at: string | null
    target_category_id: number | null
    source_attribution: boolean
    auto_publish_status: "idle" | "running" | "success" | "error"
    last_error_message: string | null
    last_post_id: number | null
    total_auto_published: number
  }>
): Promise<BlogSettings> {
  try {
    await ensureBlogSchema()
    const calculatedNextRun = data.next_run_at

    await sql`
      UPDATE blog_settings
      SET
        auto_mode = COALESCE(${data.auto_mode ?? null}, auto_mode),
        cron_interval = COALESCE(${data.cron_interval ?? null}, cron_interval),
        last_run_at = COALESCE(${data.last_run_at ?? null}, last_run_at),
        next_run_at = COALESCE(${calculatedNextRun ?? null}, next_run_at),
        target_category_id = CASE WHEN ${data.target_category_id !== undefined} THEN ${data.target_category_id} ELSE target_category_id END,
        source_attribution = COALESCE(${data.source_attribution ?? null}, source_attribution),
        auto_publish_status = COALESCE(${data.auto_publish_status ?? null}, auto_publish_status),
        last_error_message = CASE WHEN ${data.last_error_message !== undefined} THEN ${data.last_error_message} ELSE last_error_message END,
        last_post_id = CASE WHEN ${data.last_post_id !== undefined} THEN ${data.last_post_id} ELSE last_post_id END,
        total_auto_published = COALESCE(${data.total_auto_published ?? null}, total_auto_published),
        updated_at = NOW()
      WHERE id = 1
      RETURNING *;
    `
  } catch (err: any) {
    console.warn("[blog-db] updateBlogSettings fallback:", err?.message || err)
  }

  return getBlogSettings()
}

/**
 * Admin CRUD operations
 */
export async function getAllPostsAdmin(): Promise<Post[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT 
        p.*,
        a.name as author_name,
        c.name as category_name,
        c.slug as category_slug,
        COUNT(cm.id)::int as comment_count
      FROM posts p
      JOIN authors a ON p.author_id = a.id
      JOIN categories c ON p.category_id = c.id
      LEFT JOIN comments cm ON cm.post_id = p.id
      GROUP BY p.id, a.id, c.id
      ORDER BY p.created_at DESC
    `
    if (rows && rows.length > 0) {
      return rows as Post[]
    }
  } catch (err: any) {
    console.warn("[blog-db] getAllPostsAdmin fallback:", err?.message || err)
  }

  return SEED_POSTS
}

export async function getPostByIdAdmin(id: number): Promise<Post | null> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT p.*, c.name as category_name FROM posts p
      JOIN categories c ON p.category_id = c.id
      WHERE p.id = ${id}
      LIMIT 1
    `
    if (rows && rows[0]) {
      return rows[0] as Post
    }
  } catch (err: any) {
    console.warn("[blog-db] getPostByIdAdmin fallback:", err?.message || err)
  }

  const found = SEED_POSTS.find((p) => p.id === id)
  return found || null
}

export async function createPostAdmin(data: {
  title: string
  slug: string
  excerpt: string
  content: string
  cover_image: string
  cover_image_alt?: string
  cover_image_credit?: string
  category_id: number
  published: boolean
  featured?: boolean
  reading_time_minutes?: number
  seo_title?: string
  seo_description?: string
  seo_keywords?: string
}): Promise<Post> {
  await ensureBlogSchema()
  const authors = await sql`SELECT id FROM authors LIMIT 1`
  const authorId = authors[0]?.id || 1

  const publishedAt = data.published ? new Date().toISOString() : null

  const rows = await sql`
    INSERT INTO posts (
      title, slug, excerpt, content, cover_image, cover_image_alt, cover_image_credit,
      author_id, category_id, published, featured, reading_time_minutes,
      seo_title, seo_description, seo_keywords, published_at, updated_at
    )
    VALUES (
      ${data.title},
      ${data.slug},
      ${data.excerpt},
      ${data.content},
      ${data.cover_image},
      ${data.cover_image_alt || null},
      ${data.cover_image_credit || null},
      ${authorId},
      ${data.category_id},
      ${data.published},
      ${data.featured || false},
      ${data.reading_time_minutes || 5},
      ${data.seo_title || data.title},
      ${data.seo_description || data.excerpt},
      ${data.seo_keywords || null},
      ${publishedAt},
      NOW()
    )
    RETURNING *
  `
  return rows[0] as Post
}

export async function updatePostAdmin(
  id: number,
  data: Partial<{
    title: string
    slug: string
    excerpt: string
    content: string
    cover_image: string
    cover_image_alt?: string
    cover_image_credit?: string
    category_id: number
    published: boolean
    featured?: boolean
    reading_time_minutes?: number
    seo_title?: string
    seo_description?: string
    seo_keywords?: string
  }>
): Promise<Post | null> {
  await ensureBlogSchema()
  const current = await getPostByIdAdmin(id)
  if (!current) return null

  const publishedAt =
    data.published && !current.published
      ? new Date().toISOString()
      : current.published_at

  const rows = await sql`
    UPDATE posts
    SET
      title = COALESCE(${data.title ?? null}, title),
      slug = COALESCE(${data.slug ?? null}, slug),
      excerpt = COALESCE(${data.excerpt ?? null}, excerpt),
      content = COALESCE(${data.content ?? null}, content),
      cover_image = COALESCE(${data.cover_image ?? null}, cover_image),
      cover_image_alt = COALESCE(${data.cover_image_alt ?? null}, cover_image_alt),
      cover_image_credit = COALESCE(${data.cover_image_credit ?? null}, cover_image_credit),
      category_id = COALESCE(${data.category_id ?? null}, category_id),
      published = COALESCE(${data.published ?? null}, published),
      featured = COALESCE(${data.featured ?? null}, featured),
      reading_time_minutes = COALESCE(${data.reading_time_minutes ?? null}, reading_time_minutes),
      seo_title = COALESCE(${data.seo_title ?? null}, seo_title),
      seo_description = COALESCE(${data.seo_description ?? null}, seo_description),
      seo_keywords = COALESCE(${data.seo_keywords ?? null}, seo_keywords),
      published_at = ${publishedAt},
      updated_at = NOW()
    WHERE id = ${id}
    RETURNING *
  `
  return (rows[0] as Post) || null
}

export async function deletePostAdmin(id: number): Promise<boolean> {
  try {
    await ensureBlogSchema()
    await sql`DELETE FROM posts WHERE id = ${id}`
  } catch (err: any) {
    console.warn("[blog-db] deletePostAdmin fallback:", err?.message || err)
  }
  return true
}

export async function togglePublishPostAdmin(id: number): Promise<Post | null> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      UPDATE posts
      SET 
        published = NOT published,
        published_at = CASE WHEN NOT published THEN NOW() ELSE published_at END,
        updated_at = NOW()
      WHERE id = ${id}
      RETURNING *
    `
    if (rows && rows[0]) {
      return rows[0] as Post
    }
  } catch (err: any) {
    console.warn("[blog-db] togglePublishPostAdmin fallback:", err?.message || err)
  }

  const found = SEED_POSTS.find((p) => p.id === id)
  if (found) {
    found.published = !found.published
    return found
  }
  return null
}

export async function getAllCategoriesAdmin(): Promise<Category[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT c.*, COUNT(p.id)::int as post_count
      FROM categories c
      LEFT JOIN posts p ON p.category_id = c.id
      GROUP BY c.id
      ORDER BY c.name ASC
    `
    if (rows && rows.length > 0 && rows.some((r: any) => Number(r.post_count) > 0)) {
      return rows as Category[]
    }
  } catch (err: any) {
    console.warn("[blog-db] getAllCategoriesAdmin fallback:", err?.message || err)
  }

  return SEED_CATEGORIES.map((cat) => {
    const count = SEED_POSTS.filter((p) => p.category_slug === cat.slug).length
    return {
      ...cat,
      post_count: count,
    }
  })
}

export async function getAllCommentsAdmin(): Promise<Comment[]> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      SELECT cm.*, p.title as post_title, p.slug as post_slug
      FROM comments cm
      JOIN posts p ON cm.post_id = p.id
      ORDER BY cm.created_at DESC
    `
    return rows as Comment[]
  } catch (err: any) {
    console.warn("[blog-db] getAllCommentsAdmin fallback:", err?.message || err)
    return []
  }
}

export async function toggleCommentApproval(id: number): Promise<Comment | null> {
  try {
    await ensureBlogSchema()
    const rows = await sql`
      UPDATE comments
      SET is_approved = NOT is_approved
      WHERE id = ${id}
      RETURNING *
    `
    return (rows[0] as Comment) || null
  } catch (err: any) {
    console.warn("[blog-db] toggleCommentApproval fallback:", err?.message || err)
    return null
  }
}

export async function deleteCommentAdmin(id: number): Promise<boolean> {
  try {
    await ensureBlogSchema()
    await sql`DELETE FROM comments WHERE id = ${id}`
  } catch (err: any) {
    console.warn("[blog-db] deleteCommentAdmin fallback:", err?.message || err)
  }
  return true
}
