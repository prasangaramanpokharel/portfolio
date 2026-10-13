import { sql } from "@/lib/db"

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

let isSchemaEnsured = false

/**
 * Ensures all 3NF relational tables and foreign keys are created in Neon Postgres.
 */
export async function ensureBlogSchema() {
  if (isSchemaEnsured) return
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

  // Indexes for query performance & scalability
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_published ON posts(published, published_at DESC);`
  await sql`CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);`
  await sql`CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);`
  isSchemaEnsured = true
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

/**
 * Queries all published posts with categories and authors joined (for /blog public index).
 */
export async function getPublishedPosts(params?: {
  categorySlug?: string
  search?: string
  limit?: number
  offset?: number
}): Promise<{ posts: Post[]; total: number }> {
  await ensureBlogSchema()
  const { categorySlug, search, limit = 20, offset = 0 } = params || {}

  let whereClauses: string[] = ["p.published = true"]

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
    return { posts: rows as Post[], total: countResult[0]?.total || 0 }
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
    return { posts: rows as Post[], total: countResult[0]?.total || 0 }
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

  return { posts: rows as Post[], total: countResult[0]?.total || 0 }
}

/**
 * Retrieve categories with active published post count for filter pills.
 */
export async function getCategoriesWithCounts(): Promise<Category[]> {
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
  return rows as Category[]
}

/**
 * Get single post by slug for /blog/[slug].
 */
export async function getPostBySlug(slug: string): Promise<Post | null> {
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
  if (!rows[0]) return null

  // Increment view counter atomically in background
  sql`UPDATE posts SET views_count = views_count + 1 WHERE id = ${rows[0].id}`.catch(console.error)

  const post = rows[0] as Post

  // Fetch tags
  const tagRows = await sql`
    SELECT t.* FROM tags t
    JOIN post_tags pt ON pt.tag_id = t.id
    WHERE pt.post_id = ${post.id}
  `
  post.tags = tagRows as Tag[]

  return post
}

/**
 * Get comments for a post.
 */
export async function getPostComments(postId: number): Promise<Comment[]> {
  await ensureBlogSchema()
  const rows = await sql`
    SELECT * FROM comments
    WHERE post_id = ${postId} AND is_approved = true
    ORDER BY created_at DESC
  `
  return rows as Comment[]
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
  await ensureBlogSchema()
  const rows = await sql`
    UPDATE posts
    SET likes_count = likes_count + 1
    WHERE id = ${postId}
    RETURNING likes_count
  `
  return rows[0]?.likes_count || 0
}

/**
 * Admin CRUD operations
 */
export async function getAllPostsAdmin(): Promise<Post[]> {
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
  return rows as Post[]
}

export async function getPostByIdAdmin(id: number): Promise<Post | null> {
  await ensureBlogSchema()
  const rows = await sql`
    SELECT p.*, c.name as category_name FROM posts p
    JOIN categories c ON p.category_id = c.id
    WHERE p.id = ${id}
    LIMIT 1
  `
  return (rows[0] as Post) || null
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
  // Ensure default author exists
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
  await ensureBlogSchema()
  await sql`DELETE FROM posts WHERE id = ${id}`
  return true
}

export async function togglePublishPostAdmin(id: number): Promise<Post | null> {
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
  return (rows[0] as Post) || null
}

export async function getAllCategoriesAdmin(): Promise<Category[]> {
  await ensureBlogSchema()
  const rows = await sql`
    SELECT c.*, COUNT(p.id)::int as post_count
    FROM categories c
    LEFT JOIN posts p ON p.category_id = c.id
    GROUP BY c.id
    ORDER BY c.name ASC
  `
  return rows as Category[]
}

export async function getAllCommentsAdmin(): Promise<Comment[]> {
  await ensureBlogSchema()
  const rows = await sql`
    SELECT cm.*, p.title as post_title, p.slug as post_slug
    FROM comments cm
    JOIN posts p ON cm.post_id = p.id
    ORDER BY cm.created_at DESC
  `
  return rows as Comment[]
}

export async function toggleCommentApproval(id: number): Promise<Comment | null> {
  await ensureBlogSchema()
  const rows = await sql`
    UPDATE comments
    SET is_approved = NOT is_approved
    WHERE id = ${id}
    RETURNING *
  `
  return (rows[0] as Comment) || null
}

export async function deleteCommentAdmin(id: number): Promise<boolean> {
  await ensureBlogSchema()
  await sql`DELETE FROM comments WHERE id = ${id}`
  return true
}
