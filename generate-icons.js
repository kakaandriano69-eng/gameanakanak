// generate-icons.js — Buat semua icon PNG pakai Jimp (pure JS, no canvas)
// Run: node generate-icons.js

const fs = require('fs');
const path = require('path');

// Jimp tidak tersedia? Fallback ke HTML canvas via node-canvas
// Kita pakai metode paling simpel: generate SVG lalu convert

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.join(__dirname, 'icons');

if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });

// Try jimp
let Jimp;
try {
  Jimp = require('jimp');
} catch (e) {}

async function generateWithJimp() {
  for (const size of sizes) {
    const img = new Jimp(size, size);
    // Gradient background (approximate with solid color)
    img.scan(0, 0, size, size, function (x, y, idx) {
      // Gradient from #FF6B6B to #FFE66D
      const t = y / size;
      const r = Math.round(255);
      const g = Math.round(107 + (230 - 107) * t);
      const b = Math.round(107 + (109 - 107) * t);
      this.bitmap.data[idx]     = r;
      this.bitmap.data[idx + 1] = g;
      this.bitmap.data[idx + 2] = b;
      this.bitmap.data[idx + 3] = 255;
    });

    // Draw "🌈" as text approximation with circles
    const cx = Math.floor(size / 2);
    const cy = Math.floor(size / 2);
    const r = Math.floor(size * 0.3);

    // White circle in center
    for (let px = 0; px < size; px++) {
      for (let py = 0; py < size; py++) {
        const dist = Math.sqrt((px - cx) ** 2 + (py - cy) ** 2);
        if (dist < r) {
          const idx = (py * size + px) * 4;
          img.bitmap.data[idx]     = 255;
          img.bitmap.data[idx + 1] = 255;
          img.bitmap.data[idx + 2] = 255;
          img.bitmap.data[idx + 3] = 255;
        }
      }
    }

    await img.writeAsync(path.join(iconsDir, `icon-${size}.png`));
    console.log(`✓ icon-${size}.png`);
  }
}

// Fallback: generate SVG-based PNG via pure pixel
async function generateSimple() {
  // Check if sharp is available
  let sharp;
  try { sharp = require('sharp'); } catch (e) {}

  for (const size of sizes) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#FF6B6B;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#FFE66D;stop-opacity:1" />
        </linearGradient>
        <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4ECDC4;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#A78BFA;stop-opacity:1" />
        </linearGradient>
      </defs>
      <!-- Background rounded rect -->
      <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#grad)" />
      <!-- White circle -->
      <circle cx="${size/2}" cy="${size/2}" r="${size*0.33}" fill="white" opacity="0.95"/>
      <!-- Rainbow arcs -->
      <path d="M ${size*0.25} ${size*0.55} Q ${size*0.5} ${size*0.2} ${size*0.75} ${size*0.55}" fill="none" stroke="#E74C3C" stroke-width="${size*0.045}" stroke-linecap="round"/>
      <path d="M ${size*0.28} ${size*0.6} Q ${size*0.5} ${size*0.28} ${size*0.72} ${size*0.6}" fill="none" stroke="#F39C12" stroke-width="${size*0.04}" stroke-linecap="round"/>
      <path d="M ${size*0.31} ${size*0.65} Q ${size*0.5} ${size*0.36} ${size*0.69} ${size*0.65}" fill="none" stroke="#2ECC71" stroke-width="${size*0.035}" stroke-linecap="round"/>
      <path d="M ${size*0.34} ${size*0.7} Q ${size*0.5} ${size*0.44} ${size*0.66} ${size*0.7}" fill="none" stroke="#3498DB" stroke-width="${size*0.03}" stroke-linecap="round"/>
      <!-- Stars -->
      <text x="${size*0.72}" y="${size*0.3}" font-size="${size*0.18}" text-anchor="middle">⭐</text>
      <text x="${size*0.28}" y="${size*0.3}" font-size="${size*0.14}" text-anchor="middle">🌟</text>
      <!-- App name -->
      <text x="${size/2}" y="${size*0.82}" font-family="Arial,sans-serif" font-weight="900" font-size="${size*0.1}" fill="white" text-anchor="middle" opacity="0.9">BELAJAR</text>
    </svg>`;

    if (sharp) {
      await sharp(Buffer.from(svg)).png().toFile(path.join(iconsDir, `icon-${size}.png`));
      console.log(`✓ icon-${size}.png (via sharp)`);
    } else {
      // Just save SVG as placeholder
      fs.writeFileSync(path.join(iconsDir, `icon-${size}.svg`), svg);
      console.log(`✓ icon-${size}.svg (SVG fallback - install sharp for PNG)`);
    }
  }
}

(async () => {
  if (Jimp) {
    await generateWithJimp();
  } else {
    await generateSimple();
  }
  console.log('\n✅ Icons generated in ./icons/');
})();
