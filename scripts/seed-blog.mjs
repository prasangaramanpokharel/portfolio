import { neon } from "@neondatabase/serverless"

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  console.error("DATABASE_URL is not set!")
  process.exit(1)
}

const sql = neon(databaseUrl)

async function run() {
  console.log("Creating 3NF tables in Neon...")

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

  // Indexes
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_slug ON posts(slug);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_category_id ON posts(category_id);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_author_id ON posts(author_id);`
  await sql`CREATE INDEX IF NOT EXISTS idx_posts_published ON posts(published, published_at DESC);`
  await sql`CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);`
  await sql`CREATE INDEX IF NOT EXISTS idx_comments_post_id ON comments(post_id);`

  console.log("Tables & indexes verified!")

  // Ensure Author
  await sql`
    INSERT INTO authors (name, slug, email, avatar_url, role, bio, github_handle)
    VALUES (
      'Prasanga Pokharel',
      'prasanga-pokharel',
      'prasangaramanpokharel@gmail.com',
      '/pp.png',
      'Full Stack Software Developer',
      'Specialized in Go, Next.js, LLM agent workflows, and scalable distributed systems.',
      'prasangapokharel'
    )
    ON CONFLICT (slug) DO NOTHING;
  `

  const authorRes = await sql`SELECT id FROM authors WHERE slug = 'prasanga-pokharel' LIMIT 1`
  const authorId = authorRes[0]?.id || 1

  // Categories
  const categories = [
    { name: "React", slug: "react", description: "Modern React 19 architecture, state patterns, and hooks" },
    { name: "UI Frameworks", slug: "ui-frameworks", description: "Design systems, Tailwind CSS v4, component libraries" },
    { name: "Components", slug: "components", description: "Reusable UI primitives, accessible micro-interactions" },
    { name: "Animation", slug: "animation", description: "Motion primitives, spring physics, and scroll experiences" },
    { name: "Landing Page Examples", slug: "landing-page-examples", description: "High-conversion web layouts and teardowns" },
    { name: "Templates", slug: "templates", description: "Production starter kits, boilerplate setups, and CLI tools" },
    { name: "Mobile", slug: "mobile", description: "Responsive mobile web, PWA patterns, and touch viewports" },
    { name: "Portfolio", slug: "portfolio", description: "Developer branding, showcase curation, and resume craft" },
  ]

  for (const cat of categories) {
    await sql`
      INSERT INTO categories (name, slug, description)
      VALUES (${cat.name}, ${cat.slug}, ${cat.description})
      ON CONFLICT (slug) DO NOTHING;
    `
  }

  const catReact = await sql`SELECT id FROM categories WHERE slug = 'react' LIMIT 1`
  const catUI = await sql`SELECT id FROM categories WHERE slug = 'ui-frameworks' LIMIT 1`
  const catAnim = await sql`SELECT id FROM categories WHERE slug = 'animation' LIMIT 1`
  const catPort = await sql`SELECT id FROM categories WHERE slug = 'portfolio' LIMIT 1`

  const posts = [
    {
      title: "21 Best Free React Components Libraries To Kickstart Projects",
      slug: "21-best-free-react-components-libraries-to-kickstart-projects",
      excerpt: "Discover the most powerful and popular React component libraries that will accelerate your development workflow and help you build stunning UIs.",
      cover_image: "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200",
      cover_image_alt: "Code and developer editor on laptop screen",
      cover_image_credit: "Pexels Photo Library",
      category_id: catUI[0]?.id || catReact[0]?.id,
      reading_time_minutes: 8,
      likes_count: 42,
      views_count: 890,
      published_at: "2024-12-01T12:00:00Z",
      content: `Building modern React applications requires a solid foundation of reusable components. Whether you're starting a new project or looking to enhance an existing one, having access to high-quality component libraries can significantly accelerate your development process.

## Why Use Component Libraries?

Component libraries offer several advantages:

* **Consistency**: Maintain a unified design language across your entire application.
* **Speed**: Rapid prototyping and development with pre-tested patterns.
* **Accessibility**: Built-in accessibility features (WAI-ARIA compliance) right out of the box.
* **Customization**: Flexible theming and styling options tailored to your brand tokens.

---

## Top React Component Libraries

### 1. Material-UI (MUI)
Material-UI is one of the most popular React component libraries, implementing Google's Material Design principles.

\`\`\`tsx
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

export default function BasicButtons() {
  return (
    <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
  );
}
\`\`\`

**Key Features:**
* Comprehensive component set spanning over 100+ primitives.
* Built-in dark mode and high-contrast color systems.
* Excellent TypeScript support and active enterprise backing.

---

### 2. Ant Design (AntD)
A design language and enterprise-ready React UI library created by the Ant Group team.

\`\`\`tsx
import { Button, Space } from "antd";

const App = () => (
  <Space wrap>
    <Button type="primary">Primary Button</Button>
    <Button>Default Button</Button>
    <Button type="dashed">Dashed Button</Button>
    <Button type="link">Link Button</Button>
  </Space>
);

export default App;
\`\`\`

**Key Features:**
* Enterprise-focused design language.
* Comprehensive internationalization (i18n) across 50+ languages.
* Robust data-dense table and data grid primitives.

---

### 3. Shadcn UI
The modern phenomenon built on Radix UI primitives and Tailwind CSS. Unlike npm packages you install as a black-box, Shadcn CLI copies pristine code straight into your repository for 100% control.

\`\`\`tsx
import { Button } from "@/components/ui/button"

export function ActionHero() {
  return (
    <div className="flex gap-4 items-center">
      <Button variant="default">Get Started</Button>
      <Button variant="outline">Documentation</Button>
    </div>
  )
}
\`\`\`

### Performance Considerations
When choosing a library for production, always measure the JavaScript bundle overhead:
1. **Tree-shaking capability**: Verify your bundler only ships components you actually import.
2. **CSS payload**: Prefer utility-first libraries (Tailwind-based) that do not ship massive runtime CSS-in-JS runtimes.
3. **Core Web Vitals**: Monitor Largest Contentful Paint (LCP) and Interaction to Next Paint (INP).

### Conclusion
Selecting the ideal library comes down to team familiarity and UI requirements. For clean minimalism, Shadcn UI stands undefeated. For enterprise backoffices, Ant Design or MUI provide rapid out-of-the-box maturity.`,
    },
    {
      title: "23 NextJS Portfolio Template Examples For Design Inspiration",
      slug: "23-nextjs-portfolio-template-examples-for-design-inspiration",
      excerpt: "Explore the best NextJS portfolio templates and examples to showcase your work professionally and stand out from the competition.",
      cover_image: "https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1200",
      cover_image_alt: "Modern web analytics and dashboard on laptop",
      cover_image_credit: "Pexels Photo Library",
      category_id: catPort[0]?.id || catReact[0]?.id,
      reading_time_minutes: 6,
      likes_count: 29,
      views_count: 640,
      published_at: "2024-11-28T10:00:00Z",
      content: `A developer portfolio is your primary career asset in the modern tech ecosystem. It communicates your technical ability, taste, and attention to detail faster than any static PDF resume ever could.

## What Makes an Outstanding Portfolio in 2025?

Great portfolios combine speed, typography, and proof of work:

1. **Sub-second Initial Load**: Zero layout shifts and lightning-fast server components via Next.js App Router.
2. **Interactive Proof of Work**: Live interactive demos, GitHub pull request links, and video walkthroughs over plain screenshots.
3. **Tasteful Micro-interactions**: Smooth transitions that feel tactile without overwhelming readability.

---

## Key Template Categories

### 1. Minimalist Editorial Portfolios
Minimalist portfolios prioritize typography, generous whitespace, and high-contrast dark mode aesthetics. They let project case studies take center stage.

### 2. Interactive Terminal Portfolios
Popular among backend engineers and DevOps practitioners, terminal portfolios feature mock shells, command autocompletion, and easter eggs.

### 3. Glassmorphic Bento Grids
Using Apple-style grid modules to show real-time stats, tech stacks, and live GitHub commit feeds.

\`\`\`tsx
// Bento grid item example
export function BentoTile({ title, description, badge }: BentoProps) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 p-6 backdrop-blur-xl transition hover:border-white/20">
      <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">{badge}</span>
      <h3 className="mt-2 text-xl font-bold text-white">{title}</h3>
      <p className="mt-1 text-sm text-zinc-400">{description}</p>
    </div>
  )
}
\`\`\`

## SEO and OpenGraph Setup
Ensure every project page exports high-fidelity OpenGraph metadata:

\`\`\`ts
export async function generateMetadata({ params }): Promise<Metadata> {
  return {
    title: "Portfolio Projects | Prasanga Pokharel",
    description: "Production software engineering and agentic AI architectures.",
    openGraph: {
      images: ["/og-image.png"],
    },
  }
}
\`\`\`

Craft your next portfolio with purpose, measure Core Web Vitals, and keep iteration cycles short!`,
    },
    {
      title: "13 Awesome React Animation Libraries To Elevate Your Design Projects",
      slug: "13-awesome-react-animation-libraries-to-elevate-your-design-projects",
      excerpt: "Transform your React applications with these powerful animation libraries that make creating smooth, engaging user experiences effortless.",
      cover_image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200",
      cover_image_alt: "Digital tablet art and creative stylus design",
      cover_image_credit: "Pexels Photo Library",
      category_id: catAnim[0]?.id || catReact[0]?.id,
      reading_time_minutes: 7,
      likes_count: 58,
      views_count: 1120,
      published_at: "2024-11-25T09:00:00Z",
      content: `Animations transform static web apps into living, responsive digital environments. When used with restraint, spring physics and smooth transitions guide user attention and clarify cause-and-effect relationships.

## Why Physics-Based Animations Matter

Static CSS keyframe easings like \`cubic-bezier\` feel robotic when user gesture velocities change mid-flight. Spring physics simulate natural momentum and real-world mass:

* **Interruptibility**: Animations adapt seamlessly if the user taps or scrolls mid-flight.
* **Natural Deceleration**: Smooth resting state without harsh stops.
* **Accessibility**: Respects \`prefers-reduced-motion\` system settings automatically.

---

## Top Motion Libraries for Modern React

### 1. Motion (formerly Framer Motion)
The premier declarative motion toolkit for React 19 and Next.js.

\`\`\`tsx
import * as motion from "motion/react-client"

export function FloatingPill() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="px-4 py-2 rounded-full bg-primary text-white shadow-lg"
    >
      Motion Ready
    </motion.div>
  )
}
\`\`\`

### 2. AutoAnimate (FormKit)
Zero-configuration animations for list additions, removals, and reorders with a single hook call!

\`\`\`tsx
import { useAutoAnimate } from "@formkit/auto-animate/react"

export function ItemList({ items }) {
  const [parent] = useAutoAnimate()
  return (
    <ul ref={parent}>
      {items.map(item => <li key={item.id}>{item.title}</li>)}
    </ul>
  )
}
\`\`\`

### 3. GSAP (GreenSock)
The undisputed titan of timeline sequencing, SVG path morphing, and complex canvas orchestrations.

---

## Best Practices for Web Performance
1. **Animate Compositor Properties Only**: Stick strictly to \`transform\` and \`opacity\`. Never animate \`width\`, \`height\`, or \`margin\` which trigger browser layout recalculations.
2. **Hardware Acceleration**: Utilize \`will-change: transform\` sparingly for complex composite layers.
3. **Audit Frame Rates**: Ensure steady 60fps / 120fps across mobile displays using Chrome DevTools Performance panel.`,
    },
  ]

  for (const post of posts) {
    const existing = await sql`SELECT id FROM posts WHERE slug = ${post.slug} LIMIT 1`
    if (existing.length === 0) {
      await sql`
        INSERT INTO posts (
          title, slug, excerpt, content, cover_image, cover_image_alt, cover_image_credit,
          author_id, category_id, published, featured, reading_time_minutes,
          views_count, likes_count, seo_title, seo_description, published_at, updated_at
        ) VALUES (
          ${post.title},
          ${post.slug},
          ${post.excerpt},
          ${post.content},
          ${post.cover_image},
          ${post.cover_image_alt},
          ${post.cover_image_credit},
          ${authorId},
          ${post.category_id},
          true,
          true,
          ${post.reading_time_minutes},
          ${post.views_count},
          ${post.likes_count},
          ${post.title},
          ${post.excerpt},
          ${post.published_at},
          NOW()
        );
      `
      console.log(`✓ Inserted post: ${post.title}`)
    } else {
      console.log(`• Post exists: ${post.title}`)
    }
  }

  // Seed sample comment
  const firstPost = await sql`SELECT id FROM posts LIMIT 1`
  if (firstPost[0]?.id) {
    await sql`
      INSERT INTO comments (post_id, author_name, author_email, content, is_approved)
      VALUES (
        ${firstPost[0].id},
        'Alex Rivera',
        'alex.rivera@example.com',
        'Awesome breakdown! Shadcn UI combined with Tailwind v4 has been a total gamechanger for our engineering velocity.',
        true
      )
      ON CONFLICT DO NOTHING;
    `
    console.log("✓ Inserted sample comment")
  }

  console.log("All tables, categories, and initial posts successfully seeded!")
}

run().catch((err) => {
  console.error("Migration error:", err)
  process.exit(1)
})
