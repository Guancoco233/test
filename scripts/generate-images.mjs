/**
 * Generates lightweight placeholder artwork for the site.
 * Run: npm run images
 * Replace any file in public/images/ with your own asset of the same name.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const imagesDir = path.resolve('public/images');
const brandsDir = path.join(imagesDir, 'brands');
await fs.mkdir(brandsDir, { recursive: true });

const brandNames = [
  ['siemens', 'SIEMENS'], ['abb', 'ABB'], ['schneider-electric', 'Schneider Electric'],
  ['chint', 'CHINT'], ['omron', 'OMRON'], ['mitsubishi-electric', 'MITSUBISHI ELECTRIC'],
  ['delta', 'DELTA'], ['fatek', 'FATEK'], ['ls-electric', 'LS ELECTRIC'],
  ['fuji-electric', 'FUJI ELECTRIC'], ['panasonic', 'Panasonic'], ['yaskawa', 'YASKAWA'],
  ['danfoss', 'DANFOSS'], ['sick', 'SICK'], ['phoenix-contact', 'PHOENIX CONTACT'],
  ['weg', 'WEG'],
];

for (const [slug, label] of brandNames) {
  const width = Math.max(220, label.length * 17 + 60);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="90" viewBox="0 0 ${width} 90" role="img" aria-label="${label} logo placeholder">
  <rect width="100%" height="100%" rx="8" fill="#f4f7fb"/>
  <rect x="1" y="1" width="${width - 2}" height="88" rx="7" fill="none" stroke="#d5deeb" stroke-width="2"/>
  <rect x="18" y="25" width="40" height="40" rx="6" fill="#1f3a5f"/>
  <path d="M28 45h20M38 35v20" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
  <text x="72" y="55" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#1f3a5f">${label}</text>
</svg>`;
  await fs.writeFile(path.join(brandsDir, `${slug}.svg`), svg, 'utf8');
}

const escapeXml = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function industrialSvg(width, height, title, subtitle) {
  const bars = Array.from({ length: 9 }, (_, i) => {
    const x = width * 0.58 + i * (width * 0.045);
    const h = height * (0.18 + ((i * 7) % 5) * 0.07);
    return `<rect x="${x}" y="${height * 0.74 - h}" width="${width * 0.022}" height="${h}" rx="3" fill="#7fa4cf" opacity="${0.35 + i * 0.05}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#142b47"/><stop offset="0.55" stop-color="#1f3a5f"/><stop offset="1" stop-color="#2c5179"/>
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#f59e0b"/><stop offset="1" stop-color="#fbbf24"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <g opacity="0.16" stroke="#ffffff" stroke-width="1">
    ${Array.from({ length: 12 }, (_, i) => `<path d="M0 ${(i + 1) * height / 13}H${width}"/>`).join('')}
  </g>
  <rect x="${width * 0.06}" y="${height * 0.13}" width="${width * 0.008}" height="${height * 0.42}" fill="url(#accent)"/>
  <text x="${width * 0.09}" y="${height * 0.31}" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(height * 0.072)}" font-weight="700" fill="#ffffff">${escapeXml(title)}</text>
  <text x="${width * 0.09}" y="${height * 0.42}" font-family="Arial, Helvetica, sans-serif" font-size="${Math.round(height * 0.036)}" fill="#cbd8e8">${escapeXml(subtitle)}</text>
  <rect x="${width * 0.09}" y="${height * 0.52}" width="${width * 0.16}" height="${Math.max(5, height * 0.012)}" rx="3" fill="url(#accent)"/>
  ${bars}
  <g opacity="0.55" fill="none" stroke="#9fc0e4" stroke-width="${Math.max(2, width * 0.003)}">
    <rect x="${width * 0.57}" y="${height * 0.16}" width="${width * 0.36}" height="${height * 0.5}" rx="6"/>
    <path d="M${width * 0.57} ${height * 0.36}H${width * 0.93}M${width * 0.57} ${height * 0.56}H${width * 0.93}"/>
  </g>
</svg>`;
}

async function webp(name, width, height, title, subtitle) {
  const svg = industrialSvg(width, height, title, subtitle);
  await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(path.join(imagesDir, name));
}

async function picturePair(base, w, h, title, subtitle) {
  await webp(`${base}-${w}.webp`, w, h, title, subtitle);
  await webp(`${base}-${w * 2}.webp`, w * 2, h * 2, title, subtitle);
}

await picturePair('hero-industrial', 960, 540, 'INDUSTRIAL AUTOMATION', 'Genuine parts. Global delivery.');
await picturePair('office-shenzhen', 640, 480, 'HANGNWEN SHENZHEN', 'Office and stockroom');

const categorySlugs = [
  ['contactors', 'CONTACTORS'], ['circuit-breakers', 'CIRCUIT BREAKERS'], ['sensors', 'SENSORS'],
  ['motors', 'ELECTRIC MOTORS'], ['water-pumps', 'WATER PUMPS'], ['plc', 'PLC & CONTROLLERS'],
  ['hmi', 'HMI PANELS'], ['relays', 'RELAYS'], ['transformers', 'TRANSFORMERS'],
  ['inverters', 'VARIABLE FREQUENCY DRIVES'], ['servo-systems', 'SERVO SYSTEMS'],
  ['power-supplies', 'POWER SUPPLIES'], ['push-buttons', 'PUSH BUTTONS'],
  ['terminal-blocks', 'TERMINAL BLOCKS'], ['encoders', 'ENCODERS'],
  ['soft-starters', 'SOFT STARTERS'], ['meters', 'POWER METERS'], ['gearbox', 'GEARBOXES'],
];

for (const [slug, label] of categorySlugs) {
  await picturePair(`category-${slug}`, 400, 300, label, 'HANGNWEN');
}

// Product images are derived from each content/products/*.json `image` field.
const productsDir = path.resolve('content/products');
try {
  const productFiles = (await fs.readdir(productsDir)).filter((file) => file.endsWith('.json'));
  for (const file of productFiles) {
    const product = JSON.parse(await fs.readFile(path.join(productsDir, file), 'utf8'));
    const base = String(product.image || '').replace(/^\/images\//, '');
    if (!base) continue;
    await picturePair(base, 400, 300, product.model, String(product.brand || '').toUpperCase());
  }
} catch {
  console.log('No products found; skipping product placeholders.');
}

await webp('og-default.webp', 1200, 630, 'HANGNWEN', 'Industrial Automation & Electrical Components');

// Clearly-marked placeholder QR artwork — replace with the real WeChat QR.
const modules = Array.from({ length: 21 * 21 }, (_, i) => {
  const x = i % 21;
  const y = Math.floor(i / 21);
  const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
  const solid = finder ? ((x % 7 === 0 || y % 7 === 0 || (x % 7 >= 2 && x % 7 <= 4 && y % 7 >= 2 && y % 7 <= 4))) : ((x * 13 + y * 7 + x * y) % 5 < 2);
  return solid ? `<rect x="${x * 12 + 30}" y="${y * 12 + 30}" width="12" height="12" fill="#10243d"/>` : '';
}).join('');
const qrSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">
  <rect width="320" height="320" fill="#ffffff"/>${modules}
  <rect x="96" y="136" width="128" height="48" rx="6" fill="#ffffff"/>
  <text x="160" y="166" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" font-weight="700" fill="#1f3a5f">WECHAT QR</text>
</svg>`;
await sharp(Buffer.from(qrSvg)).png().toFile(path.join(imagesDir, 'wechat-qr.png'));

const alibabaSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="100" viewBox="0 0 360 100">
  <rect width="360" height="100" rx="10" fill="#ffffff"/>
  <text x="20" y="62" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="700" fill="#ff6a00">Alibaba.com</text>
  <text x="20" y="84" font-family="Arial, Helvetica, sans-serif" font-size="15" fill="#5b6675">TRADE ASSURANCE</text>
</svg>`;
await sharp(Buffer.from(alibabaSvg)).png().toFile(path.join(imagesDir, 'alibaba-logo.png'));

console.log('Placeholder images generated in public/images/');
