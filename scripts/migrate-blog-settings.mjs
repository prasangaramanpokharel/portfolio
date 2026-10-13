import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';
dotenv.config();

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error("Missing DATABASE_URL");
  process.exit(1);
}

const sql = neon(connectionString);

async function runMigration() {
  console.log("Migrating blog_settings table in Neon Postgres...");
  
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
  `;

  // Insert default singleton row (id = 1)
  await sql`
    INSERT INTO blog_settings (id, auto_mode, cron_interval, auto_publish_status)
    VALUES (1, false, '24h', 'idle')
    ON CONFLICT (id) DO NOTHING;
  `;

  const rows = await sql`SELECT * FROM blog_settings WHERE id = 1`;
  console.log("Migration successful! Current blog_settings row:", rows[0]);
}

runMigration().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
