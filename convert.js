const sharp = require('sharp');
const fs = require('fs');

async function processIcon() {
  try {
    // Read the generated image, convert to standard PNG at 256x256
    await sharp('build/icon.png')
      .resize(256, 256)
      .toFormat('png')
      .toFile('build/icon_sharp.png');
    
    console.log('Successfully created standard PNG');

    // Convert PNG to ICO
    const pngToIcoModule = await import('png-to-ico');
    const pngToIco = pngToIcoModule.default || pngToIcoModule;
    const buf = await pngToIco('build/icon_sharp.png');
    fs.writeFileSync('build/icon.ico', buf);
    console.log('Successfully created ICO');
  } catch (err) {
    console.error('Error:', err);
  }
}

processIcon();
