import fs from "node:fs"
import path from "node:path"
import { BucketClient, SINGLE_MAX_BYTES } from "icpay-bucket"

const apiKey =
  process.env.ICPAY_BUCKET_API_KEY ||
  process.env.ICPAY_BUCKET_API ||
  process.env.IC_API_KEY ||
  ""
const bucketName = process.env.ICPAY_BUCKET_NAME || "aimes"
const canisterId = process.env.ICPAY_CANISTER_ID || "6vbhm-nqaaa-aaaan-q6muq-cai"
const cdnBase = (
  process.env.ICPAY_BUCKET_BASE_URL || `https://cdn.icpay.cloud/cloud/${bucketName}`
).replace(/\/$/, "")

if (!apiKey) {
  console.error("Missing ICPAY_BUCKET_API_KEY")
  process.exit(1)
}

const client = new BucketClient({ apiKey, bucketId: bucketName, canisterId })

const MIME_MAP = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  avif: "image/avif",
  pdf: "application/pdf",
  mp4: "video/mp4",
}

function getContentType(filePath) {
  const ext = path.extname(filePath).slice(1).toLowerCase()
  return MIME_MAP[ext] || "application/octet-stream"
}

function sanitizeBucketPath(localRelPath) {
  return (
    "/" +
    localRelPath
      .replace(/^\/+/, "")
      .split("/")
      .map((seg) => seg.replace(/\s+/g, "-"))
      .join("/")
  )
}

const ASSETS_TO_UPLOAD = [
  "pp.webp",
  "pp.png",
  "logo.png",
  "images/avatars/avatar-1.webp",
  "images/avatars/avatar-2.webp",
  "images/avatars/avatar-3.webp",
  "images/avatars/avatar-4.webp",
  "showcase/nutrinexas/image.webp",
  "showcase/nutrinexas/image copy.webp",
  "showcase/icppay/main.webp",
  "showcase/icppay/auth.webp",
  "showcase/perai/1.webp",
  "showcase/perai/2.webp",
  "showcase/perai/3.webp",
  "showcase/Phonesium/1.webp",
  "showcase/Phonesium/2.webp",
  "showcase/icfalcon/image.webp",
  "showcase/CompAi/1.webp",
  "showcase/CompAi/metallica/1.webp",
  "showcase/nepalcyberclub/Nepal Cyber CLub.webp",
  "showcase/Resturant/6.webp",
  "showcase/Resturant/7.webp",
  "showcase/sukuna/1.webp",
  "certification/Google Ai Essentials Certification.png",
  "certification/MetaCertifedDatabaseEngineer.png",
  "certification/ADP Certified Analyst.png",
  "certification/nextjs completion Certificate.png",
  "videos/golden-boot.mp4",
  "videos/hero-bg-poster.jpg",
  "resume/Prasanga_Raman_Pokharel_Resume.pdf",
  "blog/jensen-huang-affair-probe.jpg",
]

async function main() {
  const mapping = {}
  for (const rel of ASSETS_TO_UPLOAD) {
    const abs = path.join(process.cwd(), "public", rel)
    if (!fs.existsSync(abs)) {
      console.warn(`SKIP missing: ${rel}`)
      continue
    }
    const buf = fs.readFileSync(abs)
    const bucketPath = sanitizeBucketPath(rel)
    const contentType = getContentType(abs)
    const cdnUrl = `${cdnBase}${bucketPath}`

    if (buf.byteLength > SINGLE_MAX_BYTES) {
      console.warn(`SKIP > SINGLE_MAX_BYTES (${buf.byteLength} bytes): ${rel}`)
      continue
    }

    const res = await client.uploadFile({
      bucketId: bucketName,
      path: bucketPath,
      data: new Uint8Array(buf),
      contentType,
      apiKey,
    })

    if (res && "ok" in res && res.ok) {
      mapping[`/${rel}`] = cdnUrl
      console.log(`OK  /${rel} -> ${cdnUrl}`)
    } else {
      const errStr = JSON.stringify(res)
      if (errStr.includes("already exists") || errStr.includes("AlreadyExists")) {
        mapping[`/${rel}`] = cdnUrl
        console.log(`EXISTS /${rel} -> ${cdnUrl}`)
      } else {
        console.error(`ERR /${rel}:`, errStr)
      }
    }
  }

  fs.writeFileSync(
    path.join(process.cwd(), "scripts", "icbucket-asset-map.json"),
    JSON.stringify(mapping, null, 2)
  )
  console.log(`\nMapped ${Object.keys(mapping).length} assets to ${cdnBase}`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
