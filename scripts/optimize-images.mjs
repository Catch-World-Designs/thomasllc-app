import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const imagesDir = path.resolve("public/images");

const imageMappings = [
  {
    src: "WhatsApp Image 2026-08-25 at 4.26.17 AM.jpeg",
    destWebp: "thomas-everette-jr-navy-suit-office.webp",
    destJpg: "thomas-everette-jr-navy-suit-office.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-24 at 6.14.40 PM (2).jpeg",
    destWebp: "thomas-everette-jr-tan-blazer.webp",
    destJpg: "thomas-everette-jr-tan-blazer.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-24 at 6.14.41 PM (1).jpeg",
    destWebp: "thomas-everette-jr-development-site-blueprints.webp",
    destJpg: "thomas-everette-jr-development-site-blueprints.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-24 at 6.14.40 PM (1).jpeg",
    destWebp: "thomas-everette-jr-commercial-balcony.webp",
    destJpg: "thomas-everette-jr-commercial-balcony.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-24 at 6.14.41 PM (2).jpeg",
    destWebp: "thomas-everette-jr-approachable-polo.webp",
    destJpg: "thomas-everette-jr-approachable-polo.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-24 at 6.14.41 PM.jpeg",
    destWebp: "thomas-everette-jr-brick-portrait.webp",
    destJpg: "thomas-everette-jr-brick-portrait.jpg",
    maxWidth: 1600,
  },
  {
    src: "WhatsApp Image 2026-08-26 at 5.33.55 PM.jpeg",
    destWebp: "thomas-everette-jr-chicago-board-of-trade.webp",
    destJpg: "thomas-everette-jr-chicago-board-of-trade.jpg",
    maxWidth: 1600,
  },
];

async function run() {
  console.log("Optimizing client images in:", imagesDir);
  for (const item of imageMappings) {
    const srcPath = path.join(imagesDir, item.src);
    if (!fs.existsSync(srcPath)) {
      console.warn("Source image not found:", srcPath);
      continue;
    }

    const webpPath = path.join(imagesDir, item.destWebp);
    const jpgPath = path.join(imagesDir, item.destJpg);

    await sharp(srcPath)
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(webpPath);
    console.log(`Generated: ${item.destWebp}`);

    await sharp(srcPath)
      .resize({ width: item.maxWidth, withoutEnlargement: true })
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(jpgPath);
    console.log(`Generated: ${item.destJpg}`);
  }
  console.log("Image optimization complete.");
}

run().catch((err) => {
  console.error("Error optimizing images:", err);
  process.exit(1);
});
