const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function generateFavicons() {
  try {
    const inputPath = path.join(process.cwd(), 'public', 'riskfreetech_logo.png');
    const sizes = [16, 32, 48, 64, 128, 192, 256];

    // Create a black circle background
    const createCircleBackground = async (size) => {
      const circle = Buffer.from(
        `<svg><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="black"/></svg>`
      );
      return sharp(circle)
        .resize(size, size)
        .png()
        .toBuffer();
    };

    for (const size of sizes) {
      const outputPath = path.join(process.cwd(), 'public', `favicon-${size}x${size}.png`);
      const background = await createCircleBackground(size);
      const logoSize = Math.floor(size * 0.9); // Increased from 0.8 to 0.9
      
      await sharp(background)
        .composite([{
          input: await sharp(inputPath)
            .resize(logoSize, logoSize, {
              fit: 'contain',
              background: { r: 0, g: 0, b: 0, alpha: 0 }
            })
            .toBuffer(),
          gravity: 'center',
          blend: 'over'
        }])
        .toFile(outputPath);
      console.log(`Generated ${size}x${size} favicon`);
    }

    // Generate favicon.ico with multiple sizes
    const pngBuffers = await Promise.all(
      [16, 32, 48].map(async size => {
        const background = await createCircleBackground(size);
        const logoSize = Math.floor(size * 0.9); // Increased from 0.8 to 0.9
        return sharp(background)
          .composite([{
            input: await sharp(inputPath)
              .resize(logoSize, logoSize, {
                fit: 'contain',
                background: { r: 0, g: 0, b: 0, alpha: 0 }
              })
              .toBuffer(),
            gravity: 'center',
            blend: 'over'
          }])
          .toBuffer();
      })
    );

    fs.writeFileSync(
      path.join(process.cwd(), 'public', 'favicon.ico'),
      Buffer.concat(pngBuffers)
    );
    console.log('Generated favicon.ico');
  } catch (error) {
    console.error('Error generating favicons:', error);
  }
}

generateFavicons(); 