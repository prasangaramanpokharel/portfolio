import fs from "fs"
import path from "path"
import dotenv from "dotenv"

dotenv.config({ path: ".env.local" })
dotenv.config({ path: ".env" })

const targetDir = process.argv[2] || "public/images"
const bucketPrefix = process.argv[3] || "images"

async function main() {
  const { bulkUploadToBucket, inferImageContentType } = await import("../lib/icpay-bucket.ts")

  console.log(`🚀 Starting ICBucket Bulk Image Sync...`)
  console.log(`📁 Scanning directory: ${targetDir}`)
  console.log(`📦 Destination prefix in bucket: /${bucketPrefix}`)

  if (!fs.existsSync(targetDir)) {
    console.error(`❌ Target directory "${targetDir}" does not exist.`)
    process.exit(1)
  }

  function getFilesRecursively(dir) {
    let results = []
    const list = fs.readdirSync(dir)
    list.forEach((file) => {
      const fullPath = path.join(dir, file)
      const stat = fs.statSync(fullPath)
      if (stat && stat.isDirectory()) {
        results = results.concat(getFilesRecursively(fullPath))
      } else {
        const ext = path.extname(file).toLowerCase()
        if ([".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".avif"].includes(ext)) {
          results.push(fullPath)
        }
      }
    })
    return results
  }

  const files = getFilesRecursively(targetDir)
  console.log(`🔍 Found ${files.length} images to sync.`)

  if (files.length === 0) {
    console.log("No images found to upload.")
    return
  }

  const items = files.map((filePath) => {
    const relative = path.relative(targetDir, filePath)
    const remotePath = `/${bucketPrefix}/${relative.replace(/\\/g, "/")}`
    const buffer = fs.readFileSync(filePath)
    const contentType = inferImageContentType(filePath)
    return {
      path: remotePath,
      data: buffer,
      contentType,
    }
  })

  console.log(`⏳ Uploading ${items.length} images to ICBucket in parallel...`)
  const summary = await bulkUploadToBucket(items, 4)

  console.log(`\n🎉 Bulk Sync Complete!`)
  console.log(`Total: ${summary.total}`)
  console.log(`Uploaded: ${summary.uploaded}`)
  console.log(`Failed: ${summary.failed}`)

  console.log("\nSample uploaded CDN URLs:")
  summary.results.filter((r) => r.success).slice(0, 5).forEach((r) => {
    console.log(`- ${r.url}`)
  })
}

main().catch(console.error)
