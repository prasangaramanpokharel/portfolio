import { BucketClient } from "icpay-bucket";
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const apiKey = process.env.ICPAY_BUCKET_API_KEY || process.env.IC_API_KEY;
const bucketName = process.env.ICPAY_BUCKET_NAME || "aimes";
const bucketId = process.env.ICPAY_BUCKET_ID || "1795273082803024223-1784";
const canisterId = process.env.ICPAY_CANISTER_ID || "6vbhm-nqaaa-aaaan-q6muq-cai";

console.log("Testing ICBucket connection with:", {
  bucketName,
  bucketId,
  canisterId,
  apiKeyPrefix: apiKey ? apiKey.slice(0, 15) + "..." : "none"
});

const client = new BucketClient({
  apiKey,
  bucketId: bucketName, // or bucketId
  canisterId,
});

async function run() {
  try {
    console.log("\n1. Testing getBucket...");
    const bucketInfo = await client.getBucket(bucketName).catch(async () => {
      return await client.getBucket(bucketId);
    });
    console.log("Bucket Info result:", JSON.stringify(bucketInfo, (k, v) => typeof v === 'bigint' ? v.toString() : v, 2));

    console.log("\n2. Testing uploadFile...");
    const testData = new TextEncoder().encode("Hello from ICPay Bucket! " + new Date().toISOString());
    const uploadRes = await client.uploadFile({
      bucketId: bucketName,
      path: "/test/hello.txt",
      data: testData,
      contentType: "text/plain",
      apiKey
    });
    console.log("Upload result:", uploadRes);

    console.log("\n3. Testing downloadFile...");
    const downloadRes = await client.downloadFile(bucketName, "/test/hello.txt", apiKey);
    if (downloadRes.ok) {
      console.log("Download succeeded! Content:", new TextDecoder().decode(downloadRes.value));
    } else {
      console.log("Download result:", downloadRes);
    }

    console.log("\n4. Public URL:");
    const cdnUrl = `https://cloud.icpay.app/cloud/${bucketName}/test/hello.txt`;
    console.log("CDN URL:", cdnUrl);

    console.log("\n5. Testing listFiles...");
    const listRes = await client.listFiles(bucketName, 1, 10, apiKey);
    console.log("List files result:", JSON.stringify(listRes, (k, v) => typeof v === 'bigint' ? v.toString() : v, 2));

  } catch (err) {
    console.error("Error during ICBucket test:", err);
  }
}

run();
