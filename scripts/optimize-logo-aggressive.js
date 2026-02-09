const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../public/logo-original.png');
const outputPngPath = path.join(__dirname, '../public/logo.png');
const outputWebpPath = path.join(__dirname, '../public/logo.webp');

async function optimizeLogo() {
  try {
    console.log('Starting aggressive logo optimization...');

    // Get original dimensions
    const metadata = await sharp(inputPath).metadata();
    const originalSize = fs.statSync(inputPath).size;
    console.log(`Original size: ${(originalSize / 1024 / 1024).toFixed(2)}MB`);
    console.log(`Dimensions: ${metadata.width}x${metadata.height}`);

    // Target max width for web usage (logos rarely need to be larger than 500px)
    const maxWidth = 500;

    // Optimize PNG with resize and compression
    await sharp(inputPath)
      .resize(maxWidth, null, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .png({
        quality: 85,
        compressionLevel: 9,
        palette: true,
      })
      .toFile(outputPngPath);

    const pngStats = fs.statSync(outputPngPath);
    console.log(`✓ Optimized PNG created: ${(pngStats.size / 1024).toFixed(2)}KB`);

    // Generate WebP version (better compression)
    await sharp(inputPath)
      .resize(maxWidth, null, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({
        quality: 80,
        effort: 6,
      })
      .toFile(outputWebpPath);

    const webpStats = fs.statSync(outputWebpPath);
    console.log(`✓ WebP version created: ${(webpStats.size / 1024).toFixed(2)}KB`);

    // Generate blur placeholder
    const blurBuffer = await sharp(outputPngPath)
      .resize(10, 10, { fit: 'inside' })
      .blur(1)
      .toBuffer();

    const blurDataUrl = `data:image/png;base64,${blurBuffer.toString('base64')}`;

    // Get new dimensions
    const newMetadata = await sharp(outputPngPath).metadata();

    console.log(`\n✓ New dimensions: ${newMetadata.width}x${newMetadata.height}`);
    console.log(`✓ Compression ratio: ${((1 - pngStats.size / originalSize) * 100).toFixed(1)}%`);
    console.log(`\n✓ Blur placeholder (copy this to your Image components):`);
    console.log(`blurDataURL="${blurDataUrl}"`);

    if (pngStats.size > 100 * 1024) {
      console.log(`\n⚠️  Warning: PNG is still ${(pngStats.size / 1024).toFixed(2)}KB (target: <100KB)`);
      console.log(`   Recommendation: Use the WebP version (${(webpStats.size / 1024).toFixed(2)}KB) as primary with PNG fallback`);
    }

  } catch (error) {
    console.error('Error optimizing logo:', error);
    process.exit(1);
  }
}

optimizeLogo();
