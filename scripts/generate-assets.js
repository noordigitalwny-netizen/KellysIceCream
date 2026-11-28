import sharp from "sharp";
import fs from "fs";
import path from "path";

async function generateAssets() {
  const logoPath = path.resolve("public/kellys-logo.png");
  if (!fs.existsSync(logoPath)) {
    console.error("Logo file not found at", logoPath);
    return;
  }

  // 1. Generate circular masked version of the logo
  const logoMetadata = await sharp(logoPath).metadata();
  const size = Math.min(logoMetadata.width || 1000, logoMetadata.height || 1000);
  const radius = size / 2;

  const circleMask = Buffer.from(
    `<svg width="${size}" height="${size}"><circle cx="${radius}" cy="${radius}" r="${radius}" fill="#fff" /></svg>`
  );

  const circularLogoBuffer = await sharp(logoPath)
    .resize(size, size, { fit: "cover" })
    .composite([
      {
        input: circleMask,
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  // Save circular logo as public/kellys-logo-circle.png as well for flexible usage
  await sharp(circularLogoBuffer).toFile("public/kellys-logo-circle.png");

  // App icons
  await sharp(circularLogoBuffer).resize(32, 32).toFile("public/favicon-32x32.png");
  await sharp(circularLogoBuffer).resize(192, 192).toFile("public/icon-192.png");
  await sharp(circularLogoBuffer).resize(512, 512).toFile("public/icon-512.png");
  await sharp(circularLogoBuffer).resize(180, 180).toFile("public/apple-touch-icon.png");

  // Next.js App Router metadata icons
  await sharp(circularLogoBuffer).resize(64, 64).toFile("app/icon.png");
  await sharp(circularLogoBuffer).resize(180, 180).toFile("app/apple-icon.png");

  // 2. OpenGraph Social Share Image (1200 x 630)
  const ogWidth = 1200;
  const ogHeight = 630;
  const logoOgSize = 470;

  const resizedCircularLogo = await sharp(circularLogoBuffer)
    .resize(logoOgSize, logoOgSize)
    .toBuffer();

  const svgOverlay = `
    <svg width="${ogWidth}" height="${ogHeight}" viewBox="0 0 ${ogWidth} ${ogHeight}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="grad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stop-color="#FAF7F0"/>
          <stop offset="100%" stop-color="#ECE5D4"/>
        </radialGradient>
        <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#2D3633" flood-opacity="0.16"/>
        </filter>
      </defs>

      <!-- Background -->
      <rect width="100%" height="100%" fill="url(#grad)"/>
      <rect x="24" y="24" width="${ogWidth - 48}" height="${ogHeight - 48}" rx="28" fill="none" stroke="#2F5748" stroke-width="3" stroke-opacity="0.3"/>
      <rect x="36" y="36" width="${ogWidth - 72}" height="${ogHeight - 72}" rx="20" fill="none" stroke="#888958" stroke-width="1.5" stroke-dasharray="6,6" stroke-opacity="0.5"/>

      <!-- Circle under logo with shadow -->
      <circle cx="${65 + logoOgSize / 2}" cy="${80 + logoOgSize / 2}" r="${logoOgSize / 2}" fill="#FAF7F0" filter="url(#shadow)"/>

      <!-- Right Column Typography -->
      <text x="580" y="195" font-family="Georgia, serif" font-size="52" font-weight="bold" fill="#2D3633" letter-spacing="-1">
        Kelly's Ice Cream
      </text>
      <text x="580" y="240" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#888958" letter-spacing="3">
        EST. 1990 • MOUNT BETHEL, PA
      </text>
      <text x="580" y="305" font-family="Georgia, serif" font-size="28" font-style="italic" fill="#2F5748">
        "Homemade here. Worth the stop."
      </text>
      <text x="580" y="365" font-family="Arial, sans-serif" font-size="19" fill="#43504C">
        50+ Hard Flavors Made On-Site • Grill &amp; Sandwiches
      </text>
      <text x="580" y="405" font-family="Arial, sans-serif" font-size="17" fill="#43504C" fill-opacity="0.85">
        Serving Sundaes &amp; Smiles on Scenic Route 611!
      </text>

      <!-- Badge Pill -->
      <rect x="580" y="460" width="310" height="46" rx="23" fill="#2F5748"/>
      <text x="735" y="489" font-family="Arial, sans-serif" font-size="15" font-weight="bold" fill="#FAF7F0" text-anchor="middle" letter-spacing="1.5">
        ROUTE 611 • MT BETHEL, PA
      </text>
    </svg>
  `;

  await sharp(Buffer.from(svgOverlay))
    .composite([
      {
        input: resizedCircularLogo,
        top: 80,
        left: 65,
      },
    ])
    .jpeg({ quality: 95 })
    .toFile("public/og-image.jpg");

  console.log("Successfully regenerated circular icons and refined og-image.jpg!");
}

generateAssets().catch(console.error);
