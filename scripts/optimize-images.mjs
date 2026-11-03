import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function optimizeImages() {
  console.log("🚀 Starting comprehensive image optimization & WebP conversion...");

  const filesToOptimize = [
    {
      input: 'public/showcase/CompAi/metallica/1.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/nutrinexas/image.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/nutrinexas/image copy.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/nepalcyberclub/Nepal Cyber CLub.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/sukuna/1.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/icppay/main.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/icppay/auth.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/perai/1.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/perai/2.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/perai/3.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/perai/4.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/icfalcon/image.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/Phonesium/1.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/Phonesium/2.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/CompAi/1.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/Resturant/6.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/showcase/Resturant/7.png',
      maxWidth: 1200,
      quality: 80,
    },
    {
      input: 'public/pp.png',
      maxWidth: 400,
      quality: 85,
    },
    {
      input: 'public/images/avatars/avatar-1.jpg',
      maxWidth: 160,
      quality: 85,
    },
    {
      input: 'public/images/avatars/avatar-2.jpg',
      maxWidth: 160,
      quality: 85,
    },
    {
      input: 'public/images/avatars/avatar-3.jpg',
      maxWidth: 160,
      quality: 85,
    },
    {
      input: 'public/images/avatars/avatar-4.jpg',
      maxWidth: 160,
      quality: 85,
    },
  ];

  let totalBefore = 0;
  let totalAfter = 0;

  for (const item of filesToOptimize) {
    const fullPath = path.join(process.cwd(), item.input);
    if (!fs.existsSync(fullPath)) {
      console.warn(`File not found: ${item.input}`);
      continue;
    }

    const statBefore = fs.statSync(fullPath);
    totalBefore += statBefore.size;

    // Create webp companion
    const ext = path.extname(fullPath);
    const webpPath = fullPath.slice(0, -ext.length) + '.webp';

    const pipeline = sharp(fullPath);
    const meta = await pipeline.metadata();

    let width = meta.width;
    if (width && width > item.maxWidth) {
      width = item.maxWidth;
    }

    // 1. Generate .webp version
    await sharp(fullPath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: item.quality, effort: 6 })
      .toFile(webpPath);

    const statWebp = fs.statSync(webpPath);

    // 2. Also compress the original PNG/JPG file in-place so fallback is also tiny!
    const tempOriginal = fullPath + '.tmp';
    if (ext.toLowerCase() === '.png') {
      await sharp(fullPath)
        .resize({ width, withoutEnlargement: true })
        .png({ quality: 80, compressionLevel: 9, effort: 7 })
        .toFile(tempOriginal);
    } else {
      await sharp(fullPath)
        .resize({ width, withoutEnlargement: true })
        .jpeg({ quality: 80, mozjpeg: true })
        .toFile(tempOriginal);
    }

    const statTemp = fs.statSync(tempOriginal);
    if (statTemp.size < statBefore.size) {
      fs.renameSync(tempOriginal, fullPath);
    } else {
      fs.unlinkSync(tempOriginal);
    }

    totalAfter += statWebp.size;
    console.log(`✅ ${path.basename(fullPath)}: ${(statBefore.size / 1024).toFixed(1)} KB -> WebP: ${(statWebp.size / 1024).toFixed(1)} KB (Saved ${(((statBefore.size - statWebp.size) / statBefore.size) * 100).toFixed(0)}%)`);
  }

  console.log("\n🎉 Total Size Reduction:");
  console.log(`Before: ${(totalBefore / 1024 / 1024).toFixed(2)} MB`);
  console.log(`After (WebP): ${(totalAfter / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total Bandwidth Saved: ${((totalBefore - totalAfter) / 1024 / 1024).toFixed(2)} MB (${(((totalBefore - totalAfter) / totalBefore) * 100).toFixed(1)}% reduction!)`);
}

optimizeImages().catch(console.error);
