const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputPath = path.join(__dirname, '../public/logo.png');
const outputPngPath = path.join(__dirname, '../public/logo-optimized.png');
const outputWebpPath = path.join(__dirname, '../public/logo.webp');
const backupPath = path.join(__dirname, '../public/logo-original.png');

async function optimizeLogo() {
  try {
    console.log('Starting logo optimization...');

    // Backup original
    fs.copyFileSync(inputPath, backupPath);
    console.log('✓ Original logo backed up to logo-original.png');

    // Get original dimensions
    const metadata = await sharp(inputPath).metadata();
    console.log(`Original size: ${(metadata.size / 1024 / 1024).toFixed(2)}MB`);
    console.log(`Dimensions: ${metadata.width}x${metadata.height}`);

    // Optimize PNG with compression
    await sharp(inputPath)
      .png({
        quality: 90,
        compressionLevel: 9,
        palette: true,
      })
      .toFile(outputPngPath);

    const pngStats = fs.statSync(outputPngPath);
    console.log(`✓ Optimized PNG created: ${(pngStats.size / 1024).toFixed(2)}KB`);

    // Generate WebP version
    await sharp(inputPath)
      .webp({
        quality: 85,
        effort: 6,
      })
      .toFile(outputWebpPath);

    const webpStats = fs.statSync(outputWebpPath);
    console.log(`✓ WebP version created: ${(webpStats.size / 1024).toFixed(2)}KB`);

    // Replace original with optimized
    fs.copyFileSync(outputPngPath, inputPath);
    fs.unlinkSync(outputPngPath);
    console.log('✓ Replaced logo.png with optimized version');

    // Generate blur placeholder
    const blurBuffer = await sharp(inputPath)
      .resize(10, 10, { fit: 'inside' })
      .blur(1)
      .toBuffer();

    const blurDataUrl = `data:image/png;base64,${blurBuffer.toString('base64')}`;
    console.log('\n✓ Blur placeholder generated:');
    console.log(blurDataUrl.substring(0, 100) + '...');

    const finalStats = fs.statSync(inputPath);
    console.log(`\n✓ Final logo.png size: ${(finalStats.size / 1024).toFixed(2)}KB`);
    console.log(`✓ Compression ratio: ${((1 - finalStats.size / metadata.size) * 100).toFixed(1)}%`);

  } catch (error) {
    console.error('Error optimizing logo:', error);
    process.exit(1);
  }
}

optimizeLogo();
