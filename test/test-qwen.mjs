import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const apiKey = process.env.COMET_API || process.env.COMETAPI_API_KEY;

console.log("🔑 Calling Qwen-Image-3.0 with Key:", apiKey.slice(0, 7) + "..." + apiKey.slice(-4));

async function generateQwenImage() {
  const url = "https://api.cometapi.com/v1/images/generations";
  const prompt = "Modern 3D isometric cloud computing infrastructure, dark obsidian data center with glowing emerald green network data streams, high speed fiber optic connections, clean tech editorial style, 8k resolution, cinematic lighting";

  console.log(`\n🚀 Sending request to: ${url}`);
  console.log(`Prompt: "${prompt}"`);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "qwen-image-3.0",
      prompt: prompt,
      size: "1024x1024",
      n: 1
    })
  });

  console.log(`Status: ${response.status} ${response.statusText}`);
  const text = await response.text();
  console.log("Response body:", text);

  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse JSON response");
    return;
  }

  if (response.ok && data.data && data.data.length > 0) {
    const imageUrl = data.data[0].url || data.data[0].b64_json;
    console.log("\n🎉 SUCCESS! Qwen-Image-3.0 URL:");
    console.log(imageUrl);

    const outPath = path.join(process.cwd(), 'test', 'qwen-result.json');
    fs.writeFileSync(outPath, JSON.stringify(data, null, 2));
    console.log(`Saved output to ${outPath}`);
    return imageUrl;
  } else {
    console.warn("Failed:", data);
  }
}

generateQwenImage().catch(console.error);
