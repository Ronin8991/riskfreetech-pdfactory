const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function convertToIco() {
  try {
    const inputPath = path.join(process.cwd(), 'public', 'riskfreetech_logo.png');
    const outputPath = path.join(process.cwd(), 'public', 'favicon.ico');

    // Read the PNG file
    const inputBuffer = fs.readFileSync(inputPath);

    // Convert to ICO format (16x16, 32x32, and 48x48 sizes)
    const sizes = [16, 32, 48];
    const pngBuffers = await Promise.all(
      sizes.map(size =>
        sharp(inputBuffer)
          .resize(size, size)
          .toBuffer()
      )
    );

    // Write the ICO file
    fs.writeFileSync(outputPath, Buffer.concat(pngBuffers));
    console.log('Successfully converted PNG to ICO');
  } catch (error) {
    console.error('Error converting PNG to ICO:', error);
  }
}

convertToIco(); 