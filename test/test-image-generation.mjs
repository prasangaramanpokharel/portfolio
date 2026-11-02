import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: '.env' });

const apiKey = process.env.COMET_API || process.env.COMETAPI_API_KEY;

console.log("🔑 Testing Flux Format with Key:", apiKey.slice(0, 7) + "..." + apiKey.slice(-4));

async function generateImage() {
  const url = "https://api.cometapi.com/flux/v1/flux-2-flex";
  const prompt = "Modern 3D isometric cloud computing infrastructure, dark obsidian data center with glowing emerald green network data streams, high speed fiber optic connections, clean tech editorial style, 8k resolution, cinematic lighting, 16:9";

  console.log(`\n🚀 Sending request to: ${url}`);
  console.log(`Prompt: "${prompt}"`);

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt: prompt,
      width: 1024,
      height: 576,
      safety_tolerance: 2
    })
  });

  console.log(`Status: ${response.status} ${response.statusText}`);
  const text = await response.text();
  console.log("Response body:", text);

  let data;
  try {
    data = JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse JSON");
    return;
  }

  const taskId = data.id || data.task_id;
  if (!taskId) {
    console.error("No task ID returned:", data);
    return;
  }

  const pollUrl = data.polling_url || `https://api.cometapi.com/flux/v1/get_result?id=${taskId}`;
  console.log(`\n⏳ Polling for image at: ${pollUrl}`);

  for (let attempt = 1; attempt <= 20; attempt++) {
    await new Promise(r => setTimeout(r, 2500));
    const pollRes = await fetch(pollUrl, {
      headers: { "Authorization": `Bearer ${apiKey}` }
    });
    const pollJson = await pollRes.json();
    console.log(`[Attempt ${attempt}] Status: ${pollJson.status}`);

    if (pollJson.status === "Ready") {
      const imageUrl = pollJson.result?.sample || pollJson.sample;
      console.log("\n🎉 SUCCESS! Generated Image URL:");
      console.log(imageUrl);

      const outputDir = path.join(process.cwd(), 'test');
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      fs.writeFileSync(path.join(outputDir, 'flux-result.json'), JSON.stringify(pollJson, null, 2));
      console.log(`\nSaved output details to test/flux-result.json`);
      return imageUrl;
    } else if (pollJson.status === "Request Moderated" || pollJson.status === "Error") {
      console.error("❌ Generation halted with status:", pollJson.status, pollJson.details || pollJson.error);
      return;
    }
  }
}

generateImage().catch(console.error);
