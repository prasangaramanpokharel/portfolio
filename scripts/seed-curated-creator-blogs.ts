import { neon } from '@neondatabase/serverless';
import * as dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const sql = neon(process.env.DATABASE_URL!);

interface PostConfig {
  file: string;
  slug: string;
  category_id: number;
  cover_image: string;
  cover_image_alt: string;
  excerpt: string;
  tags: string[];
}

const configs: PostConfig[] = [
  {
    file: '1.md',
    slug: 'emil-kowalski-ai-for-ui-agent-consumable-skills-spring-physics',
    category_id: 4, // Animation
    cover_image: 'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Precision design engineering sketches and interactive spring curves',
    excerpt: 'Inside Emil Kowalski\'s AI for UI breakthrough: Why the next wave of design systems ships declarative skills for AI coding agents, and how spring physics defeat artificial CSS easing curves.',
    tags: ['Design Engineering', 'Spring Physics', 'Micro-Interactions', 'AI for UI', 'Framer Motion', 'Craft'],
  },
  {
    file: '2.md',
    slug: 'shadcn-registry-first-component-architecture-math-in-ui',
    category_id: 3, // Components
    cover_image: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Abstract modular 3D blocks representing composable component registry',
    excerpt: 'How shadcn dismantled the monolithic NPM UI library paradigm: Exploring open component registries, Class Variance Authority (CVA), and the mathematical rigor behind UI = f(props).',
    tags: ['shadcn/ui', 'Design Systems', 'Component Registry', 'Tailwind CSS', 'React', 'Radix UI'],
  },
  {
    file: '3.md',
    slug: 'linear-method-local-first-sqlite-latex-math-foldable-ux',
    category_id: 2, // UI Frameworks
    cover_image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Minimalist high-productivity developer desk with ambient keyboard lighting',
    excerpt: 'Deconstructing the Linear Method: Sub-50ms local-first SQLite sync, keyboard-first navigation patterns, and the engineering behind Linear × Algebra LaTeX integration.',
    tags: ['Linear Method', 'Product Design', 'Local-First', 'LaTeX Math', 'Foldable UX', 'Keyboard Shortcuts'],
  },
  {
    file: '4.md',
    slug: 'figma-generative-glsl-shaders-motion-ai-design-agents',
    category_id: 4, // Animation
    cover_image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Vibrant UI design canvas showcasing real-time GLSL light refraction and shaders',
    excerpt: 'Figma\'s transition into a programmable shader engine: Generating GLSL glass refraction, automating motion curves, and bridging Figma frames to React code via MCP.',
    tags: ['Figma', 'Shaders', 'WebGL', 'Motion Design', 'AI Agents', 'Design Systems'],
  },
  {
    file: '5.md',
    slug: 'guillermo-rauch-unified-web-nextjs-partial-prerendering-dither-shaders',
    category_id: 9, // Next.js
    cover_image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Streaming web code on ultra-wide monitor with glowing edge network indicators',
    excerpt: 'Guillermo Rauch\'s vision for the unified web: Next.js Partial Prerendering (PPR), instant edge shells with streaming React Suspense slots, and retro canvas dithering shaders.',
    tags: ['Next.js', 'Vercel', 'Server Components', 'Streaming SSR', 'Canvas Shaders', 'Web Architecture'],
  },
  {
    file: '6.md',
    slug: 'lee-robinson-frontend-engineering-edge-db-trap-open-models',
    category_id: 20, // System Architecture
    cover_image: 'https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'High-density cloud server racks with optical interconnects',
    excerpt: 'Pragmatic full-stack systems with Lee Robinson: Why edge compute can hurt database latency, how to self-host open models (Qwen/Llama), and sub-300ms voice AI pipelines.',
    tags: ['Next.js', 'Edge Computing', 'Open Models', 'Voice AI', 'Web Performance', 'System Architecture'],
  },
  {
    file: '7.md',
    slug: 'simon-willison-prompt-driven-dev-death-of-repl-prompt-injection',
    category_id: 19, // AI & Agents
    cover_image: 'https://images.pexels.com/photos/546819/pexels-photo-546819.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Terminal window executing Python scripts and SQLite queries',
    excerpt: 'Simon Willison on the death of the interactive REPL: How AI coding agents make one-off micro-scripts disposable, and architecting dual-LLM sandboxes against indirect prompt injection.',
    tags: ['Simon Willison', 'LLM Engineering', 'Datasette', 'AI Agents', 'Prompt Injection', 'Python'],
  },
  {
    file: '8.md',
    slug: 'addy-osmani-next-gen-web-perf-inp-optimization-speculation-rules',
    category_id: 22, // Web Performance
    cover_image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'High-speed light trails representing zero-latency web navigation and 60fps rendering',
    excerpt: 'Core Web Vitals masterclass from Addy Osmani: Eliminating main-thread long tasks with scheduler.yield(), conquering INP, and zero-millisecond navigations via Speculation Rules.',
    tags: ['Web Performance', 'Core Web Vitals', 'INP', 'Chrome', 'JavaScript', 'Addy Osmani'],
  },
  {
    file: '9.md',
    slug: 'josh-puckett-interface-craft-manifesto-optical-alignment-depth',
    category_id: 2, // UI Frameworks
    cover_image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Designer inspecting geometric curves and typography grid lines',
    excerpt: 'Josh Puckett\'s interface craft manifesto: Why AI models struggle with human visual taste, optical compensation vs mathematical centering, and 1px tactile bevel highlights.',
    tags: ['Interface Craft', 'Design Engineering', 'Typography', 'Spatial Design', 'UI Nuance', 'Josh Puckett'],
  },
  {
    file: '10.md',
    slug: 'ux-collective-sovereign-ux-ethical-ai-mcp-design-agents',
    category_id: 19, // AI & Agents
    cover_image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'User experience researchers mapping customer journeys and feedback loops',
    excerpt: 'UX Collective on ethical AI design: Connecting Model Context Protocol (MCP) to real user research databases, cognitive friction guardrails, and preventing dark pattern creep.',
    tags: ['UX Collective', 'Ethical UX', 'MCP', 'AI Design', 'Dark Patterns', 'Usability'],
  },
  {
    file: '11.md',
    slug: 'fons-mans-visual-craft-modern-collage-editorial-saas-design',
    category_id: 5, // Landing Page Examples
    cover_image: 'https://images.pexels.com/photos/1579739/pexels-photo-1579739.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'High-fashion editorial print collage layered with typography and textures',
    excerpt: 'Fons Mans on breaking the boring SaaS mold: Digital mixed-media collage, risograph grain blend modes, editorial typography, and the power of intentional asymmetry.',
    tags: ['Visual Design', 'Creative Direction', 'Digital Collage', 'Editorial Typography', 'Brand Craft', 'Fons Mans'],
  },
  {
    file: '12.md',
    slug: 'luke-wroblewski-mobile-first-touch-dynamics-ergonomic-thumb-zones',
    category_id: 7, // Mobile
    cover_image: 'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Hand holding modern smartphone with thumb natural reach arc',
    excerpt: 'Luke Wroblewski\'s modern mobile ergonomics: Designing for the 35% thumb zone on 6.7-inch screens, bottom action docks, and multimodal touch-voice synergy.',
    tags: ['Mobile First', 'Thumb Zones', 'Touch UX', 'Ergonomics', 'Product Design', 'Luke Wroblewski'],
  },
  {
    file: '13.md',
    slug: 'harry-brignull-deceptive-design-dark-patterns-wcag-compliance',
    category_id: 2, // UI Frameworks
    cover_image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Scales of justice with legal regulatory compliance documents',
    excerpt: 'Dr. Harry Brignull on the legal crackdown on dark patterns: Symmetric consent (Click to Buy = Click to Cancel), ending confirmshaming, and building compliant choice architecture.',
    tags: ['Dark Patterns', 'Deceptive Design', 'UX Ethics', 'WCAG 3.0', 'Compliance', 'Harry Brignull'],
  },
  {
    file: '14.md',
    slug: 'meng-to-design-code-synergy-swiftui-react-three-fiber-3d',
    category_id: 4, // Animation
    cover_image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: '3D glowing glass geometry rendered with real-time lighting',
    excerpt: 'Meng To on the design + code superpower: Why static Figma mockups are dead, interactive prototyping with SwiftUI, and declarative WebGL 3D meshes using React Three Fiber.',
    tags: ['SwiftUI', 'React Three Fiber', '3D Web', 'DesignCode', 'Creative Coding', 'Meng To'],
  },
  {
    file: '15.md',
    slug: 'theo-wes-bos-full-stack-pragmatism-typescript-server-actions',
    category_id: 1, // React
    cover_image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1200',
    cover_image_alt: 'Modern TypeScript and React code on high-contrast developer monitor',
    excerpt: 'Theo Browne and Wes Bos on full-stack pragmatism: End-to-end type safety with Next.js Server Actions and Zod, cutting through framework hype, and picking boring, reliable technology.',
    tags: ['TypeScript', 'Full Stack', 'Next.js', 'Server Actions', 'React', 'SyntaxFM', 'Theo'],
  },
];

async function main() {
  console.log(`Starting to seed 15 curated creator blogs for Prasanga's portfolio (author_id: 1)...`);

  const postsDir = path.join(process.cwd(), 'auto', 'post');

  for (const cfg of configs) {
    const filePath = path.join(postsDir, cfg.file);
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}. Skipping.`);
      continue;
    }

    const raw = fs.readFileSync(filePath, 'utf-8');
    
    // Extract title from first H1 if present
    const h1Match = raw.match(/^#\s+(.+)$/m);
    const title = h1Match ? h1Match[1].trim() : cfg.slug;

    // Clean content (strip frontmatter)
    const content = raw.replace(/^---[\r\n]+[\s\S]*?[\r\n]+---[\r\n]*/, '').trim();

    // Check if post already exists
    const [existing] = await sql`SELECT id FROM posts WHERE slug = ${cfg.slug}`;
    let postId: number;

    if (existing) {
      console.log(`[Updating post] ${title}`);
      postId = existing.id;
      await sql`
        UPDATE posts 
        SET 
          title = ${title},
          content = ${content},
          excerpt = ${cfg.excerpt},
          category_id = ${cfg.category_id},
          author_id = 1,
          cover_image = ${cfg.cover_image},
          cover_image_alt = ${cfg.cover_image_alt},
          published = true,
          published_at = NOW(),
          updated_at = NOW()
        WHERE id = ${postId}
      `;
    } else {
      console.log(`[Inserting new post] ${title}`);
      const [inserted] = await sql`
        INSERT INTO posts (
          title, slug, excerpt, content, category_id, author_id, 
          cover_image, cover_image_alt, published, published_at
        ) VALUES (
          ${title}, ${cfg.slug}, ${cfg.excerpt}, ${content}, 
          ${cfg.category_id}, 1, ${cfg.cover_image}, 
          ${cfg.cover_image_alt}, true, NOW()
        )
        RETURNING id
      `;
      postId = inserted.id;
    }

    // Insert tags
    for (const tagName of cfg.tags) {
      const tagSlug = tagName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      let [tag] = await sql`SELECT id FROM tags WHERE slug = ${tagSlug}`;
      if (!tag) {
        [tag] = await sql`INSERT INTO tags (name, slug) VALUES (${tagName}, ${tagSlug}) RETURNING id`;
      }
      await sql`
        INSERT INTO post_tags (post_id, tag_id)
        VALUES (${postId}, ${tag.id})
        ON CONFLICT DO NOTHING
      `;
    }

    console.log(`✅ Seeded post ID ${postId}: /blog/${cfg.slug}`);
  }

  const [totalCount] = await sql`SELECT count(*) FROM posts WHERE published = true`;
  console.log(`\n🎉 All 15 creator blogs seeded for Prasanga's portfolio! Total published in database: ${totalCount.count}`);
}

main().catch(err => {
  console.error('Error seeding creator blogs:', err);
  process.exit(1);
});
