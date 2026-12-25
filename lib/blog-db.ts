import { getIcpdb, icpdbQueryRows, type IcpdbRowEnvelope } from "@/lib/icpdb"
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
  linkedin_auto_post: boolean
  cron_interval: string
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
  target_category_name?: string
  last_post_title?: string
  last_post_slug?: string
}

function mapRawToPost(raw: Record<string, unknown>): Post {
  let tags: Tag[] = []
  if (raw.tags_json) {
    try {
      const parsed =
        typeof raw.tags_json === "string" ? JSON.parse(raw.tags_json) : raw.tags_json
      if (Array.isArray(parsed)) tags = parsed as Tag[]
    } catch {
      tags = []
    }
  }

  return {
    id: Number(raw.id),
    title: String(raw.title || ""),
    slug: String(raw.slug || ""),
    excerpt: String(raw.excerpt || ""),
    content: String(raw.content || ""),
    cover_image: String(raw.cover_image || ""),
    cover_image_alt: raw.cover_image_alt ? String(raw.cover_image_alt) : null,
    cover_image_credit: raw.cover_image_credit ? String(raw.cover_image_credit) : null,
    author_id: Number(raw.author_id || 1),
    category_id: Number(raw.category_id || 1),
    published: Boolean(raw.published),
    featured: Boolean(raw.featured),
    reading_time_minutes: Number(raw.reading_time_minutes || 5),
    views_count: Number(raw.views_count || 0),
    likes_count: Number(raw.likes_count || 0),
    seo_title: raw.seo_title ? String(raw.seo_title) : null,
    seo_description: raw.seo_description ? String(raw.seo_description) : null,
    seo_keywords: raw.seo_keywords ? String(raw.seo_keywords) : null,
    published_at: raw.published_at ? String(raw.published_at) : null,
    created_at: String(raw.created_at || new Date().toISOString()),
    updated_at: String(raw.updated_at || new Date().toISOString()),
    author_name: raw.author_name ? String(raw.author_name) : "Prasanga Pokharel",
    author_avatar: raw.author_avatar ? String(raw.author_avatar) : "/pp.png",
    author_role: raw.author_role ? String(raw.author_role) : "Full Stack Software Developer",
    author_bio: "Full stack engineer specialized in Go, Next.js, LLM agent workflows, and high-concurrency systems.",
    twitter_handle: "webdeveloperEN",
    github_handle: "prasangaramanpokharel",
    category_name: raw.category_name ? String(raw.category_name) : "Engineering",
    category_slug: raw.category_slug ? String(raw.category_slug) : "react",
    tags,
    comment_count: Number(raw.comment_count || 0),
  }
}

function mapRawToCategory(raw: Record<string, unknown>): Category {
  return {
    id: Number(raw.id),
    name: String(raw.name || ""),
    slug: String(raw.slug || ""),
    description: raw.description ? String(raw.description) : null,
    created_at: String(raw.created_at || ""),
  }
}

function mapRawToComment(raw: Record<string, unknown>): Comment {
  return {
    id: Number(raw.id),
    post_id: Number(raw.post_id),
    author_name: String(raw.author_name || ""),
    author_email: String(raw.author_email || ""),
    content: String(raw.content || ""),
    is_approved: Boolean(raw.is_approved),
    created_at: String(raw.created_at || new Date().toISOString()),
    post_title: raw.post_title ? String(raw.post_title) : undefined,
    post_slug: raw.post_slug ? String(raw.post_slug) : undefined,
  }
}

export async function ensureBlogSchema() {
  // Tables are managed in ICPDB; no-op at runtime.
}

export async function seedBlogDefaults() {
  // Seeded via scripts/migrate-to-icpdb.mjs
}

async function fetchAllPostsFromIcpdb(): Promise<Post[]> {
  try {
    const rows = await icpdbQueryRows("posts", { limit: 200 })
    if (rows.length > 0) {
      const posts = rows.map(mapRawToPost)
      posts.sort(
        (a, b) =>
          new Date(b.published_at || b.created_at).getTime() -
          new Date(a.published_at || a.created_at).getTime()
      )
      return posts
    }
  } catch (err) {
    console.warn("[blog-db] ICPDB posts fallback to SEED_POSTS:", err)
  }
  return [...SEED_POSTS]
}

async function fetchAllCategoriesFromIcpdb(): Promise<Category[]> {
  try {
    const rows = await icpdbQueryRows("categories", { limit: 100 })
    if (rows.length > 0) {
      return rows.map(mapRawToCategory)
    }
  } catch (err) {
    console.warn("[blog-db] ICPDB categories fallback to SEED_CATEGORIES:", err)
  }
  return [...SEED_CATEGORIES]
}

export async function getPublishedPosts(params?: {
  categorySlug?: string
  search?: string
  limit?: number
  offset?: number
}): Promise<{ posts: Post[]; total: number }> {
  const { categorySlug, search, limit = 20, offset = 0 } = params || {}
  const all = await fetchAllPostsFromIcpdb()
  let filtered = all.filter((p) => p.published)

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
  return { posts: filtered.slice(offset, offset + limit), total }
}

export async function getCategoriesWithCounts(): Promise<Category[]> {
  const [cats, posts] = await Promise.all([
    fetchAllCategoriesFromIcpdb(),
    fetchAllPostsFromIcpdb(),
  ])
  const published = posts.filter((p) => p.published)
  return cats
    .map((cat) => ({
      ...cat,
      post_count: published.filter((p) => p.category_slug === cat.slug).length,
    }))
    .sort((a, b) => (b.post_count || 0) - (a.post_count || 0) || a.name.localeCompare(b.name))
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const all = await fetchAllPostsFromIcpdb()
  return all.find((p) => p.slug === slug) || null
}

export async function getRelatedPosts(
  currentPostId: number,
  limit: number = 3
): Promise<Post[]> {
  const all = await fetchAllPostsFromIcpdb()
  return all.filter((p) => p.published && p.id !== currentPostId).slice(0, limit)
}

export async function getPostComments(postId: number): Promise<Comment[]> {
  try {
    const rows = await icpdbQueryRows("comments", {
      filters: [{ column: "post_id", op: "Eq", value: postId }],
      limit: 100,
    })
    return rows
      .map(mapRawToComment)
      .filter((c) => c.is_approved)
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  } catch (err) {
    console.warn("[blog-db] getPostComments fallback:", err)
    return []
  }
}

export async function addComment(data: {
  postId: number
  authorName: string
  authorEmail: string
  content: string
}): Promise<Comment> {
  const db = getIcpdb()
  const idNum = Date.now()
  const values = {
    id: String(idNum),
    post_id: data.postId,
    author_name: data.authorName,
    author_email: data.authorEmail,
    content: data.content,
    is_approved: true,
    created_at: new Date().toISOString(),
  }
  await db.putRowByPk("comments", String(idNum), values)
  return mapRawToComment(values)
}

export async function likePost(postId: number): Promise<number> {
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("posts", String(postId))
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    const nextLikes = Number(raw.likes_count || 0) + 1
    await db.patchRowByPk("posts", String(postId), { likes_count: nextLikes })
    return nextLikes
  } catch (err) {
    console.warn("[blog-db] likePost fallback:", err)
    const found = SEED_POSTS.find((p) => p.id === postId)
    if (found) {
      found.likes_count = (found.likes_count || 0) + 1
      return found.likes_count
    }
    return 1
  }
}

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
    const db = getIcpdb()
    const viewId = `${data.postId}_${Date.now()}`
    await db.putRowByPk("post_views", viewId, {
      id: viewId,
      post_id: data.postId,
      ip_address: data.ipAddress,
      country: data.country || null,
      country_code: data.countryCode || null,
      city: data.city || null,
      region: data.region || null,
      is_mobile: Boolean(data.isMobile),
      is_vpn: Boolean(data.isVpn),
      user_agent: data.userAgent || null,
      referrer: data.referrer || null,
      viewed_at: new Date().toISOString(),
    })

    const res = await db.getRowByPk("posts", String(data.postId))
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    const nextViews = Number(raw.views_count || 0) + 1
    await db.patchRowByPk("posts", String(data.postId), { views_count: nextViews })
    return { isNew: true, viewsCount: nextViews }
  } catch (err) {
    console.warn("[blog-db] recordPostView fallback:", err)
    return { isNew: true, viewsCount: 1 }
  }
}

export async function getBlogAnalytics(params?: {
  days?: number
  postId?: number
  limit?: number
  offset?: number
}): Promise<AnalyticsSummary> {
  const { postId, limit = 50, offset = 0 } = params || {}
  try {
    const [posts, viewRows] = await Promise.all([
      fetchAllPostsFromIcpdb(),
      icpdbQueryRows("post_views", { limit: 200 }),
    ])

    let filteredViews = viewRows
    if (postId) {
      filteredViews = filteredViews.filter((v) => Number(v.post_id) === postId)
    }

    const postViewsSum = posts.reduce((acc, p) => acc + (p.views_count || 0), 0)
    const totalViews = filteredViews.length > 0 ? filteredViews.length : postViewsSum
    const uniqueIps = new Set(filteredViews.map((v) => String(v.ip_address || "")))
    const uniqueVisitors =
      uniqueIps.size > 0 ? uniqueIps.size : Math.round(postViewsSum * 0.72)

    const mobileViews = filteredViews.filter((v) => Boolean(v.is_mobile)).length
    const desktopViews = filteredViews.length - mobileViews
    const vpnViews = filteredViews.filter((v) => Boolean(v.is_vpn)).length

    const countryMap = new Map<string, { country: string; code: string; views: number; ips: Set<string> }>()
    for (const v of filteredViews) {
      const code = String(v.country_code || "UN")
      const country = String(v.country || "Unknown")
      const cur = countryMap.get(code) || { country, code, views: 0, ips: new Set() }
      cur.views++
      cur.ips.add(String(v.ip_address || ""))
      countryMap.set(code, cur)
    }

    const topCountries = [...countryMap.values()]
      .sort((a, b) => b.views - a.views)
      .slice(0, 10)
      .map((c) => ({
        country: c.country,
        country_code: c.code,
        views: c.views,
        unique_visitors: c.ips.size,
        percentage: totalViews > 0 ? Math.round((c.views / totalViews) * 100) : 0,
      }))

    const topPosts = [...posts]
      .sort((a, b) => (b.views_count || 0) - (a.views_count || 0))
      .slice(0, 5)
      .map((p) => ({
        id: p.id,
        title: p.title,
        slug: p.slug,
        views: p.views_count || 0,
        unique_visitors: Math.round((p.views_count || 0) * 0.7),
      }))

    const recentViews: PostView[] = filteredViews
      .slice(offset, offset + limit)
      .map((v, idx) => ({
        id: idx + 1,
        post_id: Number(v.post_id),
        ip_address: String(v.ip_address || ""),
        country: v.country ? String(v.country) : null,
        country_code: v.country_code ? String(v.country_code) : null,
        city: v.city ? String(v.city) : null,
        region: v.region ? String(v.region) : null,
        latitude: null,
        longitude: null,
        timezone: null,
        isp_org: null,
        is_mobile: Boolean(v.is_mobile),
        is_vpn: Boolean(v.is_vpn),
        user_agent: v.user_agent ? String(v.user_agent) : null,
        referrer: v.referrer ? String(v.referrer) : null,
        viewed_at: String(v.viewed_at || new Date().toISOString()),
      }))

    return {
      totalViews,
      uniqueVisitors,
      mobileViews,
      desktopViews,
      vpnViews,
      topCountries,
      topPosts,
      recentViews,
    }
  } catch (err) {
    console.warn("[blog-db] getBlogAnalytics fallback:", err)
    return {
      totalViews: 0,
      uniqueVisitors: 0,
      mobileViews: 0,
      desktopViews: 0,
      vpnViews: 0,
      topCountries: [],
      topPosts: [],
      recentViews: [],
    }
  }
}

export async function getBlogSettings(): Promise<BlogSettings> {
  const now = new Date().toISOString()
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("blog_settings", "1")
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    return {
      id: 1,
      auto_mode: Boolean(raw.auto_mode),
      linkedin_auto_post: raw.linkedin_auto_post !== false,
      cron_interval: String(raw.cron_interval || "24h"),
      last_run_at: raw.last_run_at ? String(raw.last_run_at) : null,
      next_run_at: raw.next_run_at ? String(raw.next_run_at) : null,
      target_category_id: raw.target_category_id ? Number(raw.target_category_id) : null,
      source_attribution: raw.source_attribution !== false,
      auto_publish_status: (raw.auto_publish_status as BlogSettings["auto_publish_status"]) || "idle",
      last_error_message: raw.last_error_message ? String(raw.last_error_message) : null,
      last_post_id: raw.last_post_id ? Number(raw.last_post_id) : null,
      total_auto_published: Number(raw.total_auto_published || 0),
      created_at: String(raw.created_at || now),
      updated_at: String(raw.updated_at || now),
      target_category_name: raw.target_category_id ? "Pinned" : undefined,
    }
  } catch (err) {
    console.warn("[blog-db] getBlogSettings fallback:", err)
    return {
      id: 1,
      auto_mode: false,
      linkedin_auto_post: true,
      cron_interval: "24h",
      last_run_at: null,
      next_run_at: null,
      target_category_id: null,
      source_attribution: true,
      auto_publish_status: "idle",
      last_error_message: null,
      last_post_id: null,
      total_auto_published: 0,
      created_at: now,
      updated_at: now,
      target_category_name: undefined,
    }
  }
}

export async function updateBlogSettings(
  data: Partial<{
    auto_mode: boolean
    linkedin_auto_post: boolean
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
  const current = await getBlogSettings()
  const updated: BlogSettings = {
    ...current,
    ...data,
    id: 1,
    updated_at: new Date().toISOString(),
  }

  try {
    const db = getIcpdb()
    await db.putRowByPk("blog_settings", "1", {
      id: "1",
      auto_mode: updated.auto_mode,
      linkedin_auto_post: updated.linkedin_auto_post,
      cron_interval: updated.cron_interval,
      last_run_at: updated.last_run_at,
      next_run_at: updated.next_run_at,
      target_category_id: updated.target_category_id,
      source_attribution: updated.source_attribution,
      auto_publish_status: updated.auto_publish_status,
      last_error_message: updated.last_error_message,
      last_post_id: updated.last_post_id,
      total_auto_published: updated.total_auto_published,
      created_at: updated.created_at,
      updated_at: updated.updated_at,
    })
  } catch (err) {
    console.warn("[blog-db] updateBlogSettings fallback:", err)
  }

  return updated
}

export async function getAllPostsAdmin(): Promise<Post[]> {
  return fetchAllPostsFromIcpdb()
}

export async function getPostByIdAdmin(id: number): Promise<Post | null> {
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("posts", String(id))
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    return mapRawToPost(raw)
  } catch {
    const all = await fetchAllPostsFromIcpdb()
    return all.find((p) => p.id === id) || null
  }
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
  const db = getIcpdb()
  const cats = await fetchAllCategoriesFromIcpdb()
  const matchedCat = cats.find((c) => c.id === data.category_id)
  const idNum = Date.now()
  const now = new Date().toISOString()
  const publishedAt = data.published ? now : null

  const values = {
    id: String(idNum),
    title: data.title,
    slug: data.slug,
    excerpt: data.excerpt,
    content: data.content,
    cover_image: data.cover_image,
    cover_image_alt: data.cover_image_alt || null,
    cover_image_credit: data.cover_image_credit || null,
    author_id: 1,
    category_id: data.category_id,
    category_name: matchedCat?.name || "Engineering",
    category_slug: matchedCat?.slug || "react",
    author_name: "Prasanga Pokharel",
    author_avatar: "/pp.png",
    author_role: "Full Stack Software Developer",
    published: data.published,
    featured: data.featured || false,
    reading_time_minutes: data.reading_time_minutes || 5,
    views_count: 0,
    likes_count: 0,
    seo_title: data.seo_title || data.title,
    seo_description: data.seo_description || data.excerpt,
    seo_keywords: data.seo_keywords || null,
    tags_json: "[]",
    published_at: publishedAt,
    created_at: now,
    updated_at: now,
  }

  await db.putRowByPk("posts", String(idNum), values)
  return mapRawToPost(values)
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
  const current = await getPostByIdAdmin(id)
  if (!current) return null

  const db = getIcpdb()
  const now = new Date().toISOString()
  const publishedAt =
    data.published && !current.published ? now : current.published_at

  const patch: Record<string, unknown> = {
    ...data,
    published_at: publishedAt,
    updated_at: now,
  }

  await db.patchRowByPk("posts", String(id), patch)
  return { ...current, ...data, published_at: publishedAt, updated_at: now }
}

export async function deletePostAdmin(id: number): Promise<boolean> {
  try {
    const db = getIcpdb()
    await db.deleteRowByPk("posts", String(id))
    return true
  } catch (err) {
    console.warn("[blog-db] deletePostAdmin fallback:", err)
    return false
  }
}

export async function togglePublishPostAdmin(id: number): Promise<Post | null> {
  const current = await getPostByIdAdmin(id)
  if (!current) return null
  const nextPublished = !current.published
  return updatePostAdmin(id, { published: nextPublished })
}

export async function getAllCategoriesAdmin(): Promise<Category[]> {
  return getCategoriesWithCounts()
}

export async function getAllCommentsAdmin(): Promise<Comment[]> {
  try {
    const [rows, posts] = await Promise.all([
      icpdbQueryRows("comments", { limit: 200 }),
      fetchAllPostsFromIcpdb(),
    ])
    const postMap = new Map(posts.map((p) => [p.id, p]))
    return rows
      .map(mapRawToComment)
      .map((c) => {
        const p = postMap.get(c.post_id)
        return { ...c, post_title: p?.title, post_slug: p?.slug }
      })
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  } catch (err) {
    console.warn("[blog-db] getAllCommentsAdmin fallback:", err)
    return []
  }
}

export async function toggleCommentApproval(id: number): Promise<Comment | null> {
  try {
    const db = getIcpdb()
    const res = await db.getRowByPk("comments", String(id))
    const env = res.data as unknown as IcpdbRowEnvelope
    const raw = (env?.values ?? res.data) as Record<string, unknown>
    const nextApproved = !Boolean(raw.is_approved)
    await db.patchRowByPk("comments", String(id), { is_approved: nextApproved })
    return mapRawToComment({ ...raw, is_approved: nextApproved })
  } catch (err) {
    console.warn("[blog-db] toggleCommentApproval fallback:", err)
    return null
  }
}

export async function deleteCommentAdmin(id: number): Promise<boolean> {
  try {
    const db = getIcpdb()
    await db.deleteRowByPk("comments", String(id))
    return true
  } catch (err) {
    console.warn("[blog-db] deleteCommentAdmin fallback:", err)
    return false
  }
}
