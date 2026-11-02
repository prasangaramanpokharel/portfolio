import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

import { neon } from '@neondatabase/serverless';

async function generateBinanceHackImage() {
  const apiKey = process.env.COMET_API || process.env.COMETAPI_API_KEY;
  const prompt = "Cinematic 3D dark tech illustration of a massive cryptocurrency blockchain security breach: glowing multi-chain network nodes under digital siege, cracked digital vault with glowing red and amber alert vectors, dark cyber forensics command center, volumetric lighting, obsidian glass, 8k resolution, editorial tech magazine cover art";

  console.log("🚀 Generating Binance Hack image via Qwen-Image-3.0 ($0.024)...");
  console.log("Prompt:", prompt);

  const response = await fetch("https://api.cometapi.com/v1/images/generations", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "qwen-image-3.0",
      prompt,
      size: "1024x1024",
      n: 1,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    console.error("API Error:", response.status, err);
    process.exit(1);
  }

  const json = await response.json();
  const imageUrl = json.data?.[0]?.url;

  if (!imageUrl) {
    console.error("No image URL returned:", json);
    process.exit(1);
  }

  console.log("\n🎉 SUCCESS! Generated Image URL:");
  console.log(imageUrl);

  // Update Post 87 in Neon database
  const sql = neon(process.env.DATABASE_URL);
  await sql`
    UPDATE posts
    SET 
      cover_image = ${imageUrl},
      cover_image_alt = 'Massive Multi-Chain Cryptocurrency Blockchain Cyberattack and Security Breach',
      cover_image_credit = 'AI Generated with Qwen 3.0 via CometAPI',
      updated_at = NOW()
    WHERE id = 87;
  `;

  console.log("✅ Successfully updated post ID 87 in Neon database with the new cover image!");
}

generateBinanceHackImage().catch(console.error);
