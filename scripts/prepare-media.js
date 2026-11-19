const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function processImages() {
  const publicImages = path.join(__dirname, '..', 'public', 'images');
  const projectMediaSource = path.join(publicImages, 'Thomas-Everette-Jr-Project-Media (1)');
  const projectMediaDest = path.join(publicImages, 'project-media');

  if (!fs.existsSync(projectMediaDest)) {
    fs.mkdirSync(projectMediaDest, { recursive: true });
  }

  // 1. Process Executive Office photo
  const uploadedPhoto = 'C:/Users/dell/.gemini/antigravity-ide/brain/e24fc44d-ba24-4a3b-8839-9123f4a4c030/.user_uploaded/media_1788554209299.jpg';
  const execJpg = path.join(publicImages, 'thomas-everette-jr-executive-office.jpg');
  const execWebp = path.join(publicImages, 'thomas-everette-jr-executive-office.webp');
  const execMobileWebp = path.join(publicImages, 'thomas-everette-jr-executive-office-mobile.webp');

  fs.copyFileSync(uploadedPhoto, execJpg);
  console.log('Copied executive office jpg');

  // Convert to full-width webp
  await sharp(uploadedPhoto)
    .webp({ quality: 90 })
    .toFile(execWebp);
  console.log('Generated executive office webp');

  // Create mobile responsive crop:
  // Original is 1024x561.
  // Prioritize: 1. Thomas Everette Jr. 2. His hands 3. Wall signature.
  // Aquarium is on the far left. We crop left ~220px to remove aquarium and center Thomas + hands + signature.
  await sharp(uploadedPhoto)
    .extract({ left: 220, top: 0, width: 804, height: 561 })
    .webp({ quality: 90 })
    .toFile(execMobileWebp);
  console.log('Generated executive office mobile webp crop');

  // 2. Optimize and copy project media into project-media folder
  const files = fs.readdirSync(projectMediaSource).filter(f => f.endsWith('.png'));
  for (const file of files) {
    const srcPath = path.join(projectMediaSource, file);
    const destPng = path.join(projectMediaDest, file);
    const destWebp = path.join(projectMediaDest, file.replace(/\.png$/, '.webp'));
    fs.copyFileSync(srcPath, destPng);
    await sharp(srcPath)
      .webp({ quality: 85 })
      .toFile(destWebp);
    console.log(`Processed ${file} -> webp`);
  }

  console.log('Media preparation complete!');
}

processImages().catch(err => {
  console.error(err);
  process.exit(1);
});
