/**
 * Draws Loanrail's icons: equal monthly payments as bars on a deep green ground. In each bar the cream principal
 * grows and the ochre interest shrinks, which is what an amortization schedule is. Our own geometry, no text.
 * Run: npm run art -w @foundry/loanrail
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const place = (path) => fileURLToPath(new URL(path, import.meta.url));
const [GROUND, GROUND_LIGHT, CREAM, OCHRE, RAIL] = ['#173F34', '#1F5C4A', '#F5EFE2', '#D99A32', '#F5EFE2'];
const svg = (w, h, inside) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inside}</svg>`);

/** Six equal bars, centred on 0,0, total width w, height h. Interest falls 56 % → 12 % of each bar. */
const bars = (w, h) => {
  const n = 6;
  const gap = w * 0.05;
  const bw = (w - gap * (n - 1)) / n;
  const r = bw * 0.22;
  return Array.from({ length: n }, (_, i) => {
    const x = -w / 2 + i * (bw + gap);
    const interest = h * (0.56 - (0.44 * i) / (n - 1));
    const clip = `c${i}`;
    return `<clipPath id="${clip}"><rect x="${x}" y="${-h / 2}" width="${bw}" height="${h}" rx="${r}"/></clipPath>
      <g clip-path="url(#${clip})"><rect x="${x}" y="${-h / 2}" width="${bw}" height="${interest}" fill="${OCHRE}"/>
      <rect x="${x}" y="${-h / 2 + interest}" width="${bw}" height="${h - interest}" fill="${CREAM}"/></g>`;
  }).join('');
};

/** The rail: a line along the top of the bars, the payment that never changes. */
const rail = (w, h) => `<rect x="${-w / 2 - w * 0.04}" y="${-h / 2 - h * 0.11}" width="${w * 1.08}" height="${h * 0.05}" rx="${h * 0.025}" fill="${RAIL}"/>`;

const scene = (w, h) => `${rail(w, h)}${bars(w, h)}`;
const png = (image, path) => image.png({ compressionLevel: 9 }).toFile(place(path));

const icon = svg(1024, 1024, `<defs><radialGradient id="g" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="${GROUND_LIGHT}"/><stop offset="1" stop-color="${GROUND}"/></radialGradient></defs>
  <rect width="1024" height="1024" fill="url(#g)"/><g transform="translate(512 548)">${scene(640, 540)}</g>`);
await png(sharp(icon).flatten({ background: GROUND }), '../assets/icon.png');
// Android may cut away the outer third: drawn smaller on a clear ground (background colour in app.json).
await png(sharp(svg(1024, 1024, `<g transform="translate(512 540)">${scene(420, 360)}</g>`)), '../assets/icon-adaptive-foreground.png');
console.log('icons drawn');
