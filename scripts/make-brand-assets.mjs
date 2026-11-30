// Generates the favicon, Apple touch icon and the link-preview (Open Graph) image from the
// "LE" monogram. Re-run with `npm run brand` after changing the name or colors below.
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

const ink = '#18181b';
const accent = '#60a5fa';

// The monogram drawn as paths (no font needed, so it looks the same everywhere).
const mark = (fill) =>
  `<path fill="${fill}" d="M7 8h3.5v12.5H15V24H7zM17 8h8v3.5h-4.5v2.7H24v3.5h-3.5v2.8H25V24h-8z"/>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="7" fill="${ink}"/>${mark('#fafafa')}</svg>`;
writeFileSync('public/favicon.svg', icon);

const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png();
writeFileSync('public/favicon.ico', await png(icon, 32).toBuffer()); // PNG data works in .ico
await png(icon, 180).toFile('public/apple-touch-icon.png');

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${ink}"/>
  <rect x="0" y="0" width="1200" height="8" fill="${accent}"/>
  <g transform="translate(90 90) scale(7)">
    <rect width="32" height="32" rx="7" fill="#27272a"/>${mark('#fafafa')}
  </g>
  <text x="90" y="400" font-family="Arial, Helvetica, sans-serif" font-size="84" font-weight="700" fill="#fafafa">Lance Kyle F. Ebue</text>
  <text x="90" y="468" font-family="Arial, Helvetica, sans-serif" font-size="36" fill="${accent}">Aspiring Software Engineer</text>
  <text x="90" y="520" font-family="Arial, Helvetica, sans-serif" font-size="30" fill="#a1a1aa">BSIT-SE @ Aklan State University</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-image.png');
console.log('Wrote favicon.svg, favicon.ico, apple-touch-icon.png and og-image.png in public/');
