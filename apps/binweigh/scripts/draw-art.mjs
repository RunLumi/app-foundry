/**
 * Draws Binweigh's pictures from code with no dependencies: a ruled log sheet with a bin on it.
 * Original artwork. Run: npm run art -w @foundry/binweigh
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { crc32, deflateSync } from 'node:zlib';

const out = fileURLToPath(new URL('../assets/', import.meta.url));
const SAMPLES = 3;

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** A shape is a test of a point on the 1024 grid plus a colour. Later shapes cover earlier ones. */
const rect = (x, y, w, h, color) => ({
  color,
  has: (px, py) => px >= x && px < x + w && py >= y && py < y + h,
});
/** A trapezoid, wider at the top: the bin's body. */
const taper = (y, h, top, bottom, color) => ({
  color,
  has: (px, py) => {
    if (py < y || py >= y + h) return false;
    const half = (top + (bottom - top) * ((py - y) / h)) / 2;
    return Math.abs(px - 512) <= half;
  },
});

/** The sheet, its rules, and the bin whose body is the three-part bin bar. */
const mark = ({ sheet, rule, ink, a, b, c }) => [
  rect(212, 132, 600, 760, sheet),
  ...[232, 312, 792].map((y) => rect(262, y, 500, 12, rule)),
  rect(452, 342, 120, 44, ink),
  rect(322, 386, 380, 52, ink),
  taper(462, 100, 340, 320, a),
  taper(562, 70, 320, 306, b),
  taper(632, 110, 306, 284, c),
];

const DAY = {
  sheet: '#F6F4EF',
  rule: '#D9D4C7',
  ink: '#1B1D1F',
  a: '#B4460F',
  b: '#3F7A48',
  c: '#2F6AA3',
};
const NIGHT = {
  sheet: '#1F2226',
  rule: '#30353B',
  ink: '#F2EFE8',
  a: '#FF8A4C',
  b: '#8FCB98',
  c: '#8DBDE8',
};
/** Android's status bar shows the shape only, in white. */
const BIN = [
  rect(412, 172, 200, 90, '#FFFFFF'),
  rect(182, 262, 660, 110, '#FFFFFF'),
  taper(422, 440, 590, 490, '#FFFFFF'),
];

function colourAt(shapes, x, y) {
  for (let i = shapes.length - 1; i >= 0; i -= 1) if (shapes[i].has(x, y)) return shapes[i].color;
  return null;
}

/** One pixel, averaged over a grid of samples for smooth edges. */
function pixel(shapes, ground, scale, size, col, row) {
  const sum = [0, 0, 0];
  let covered = 0;
  for (let i = 0; i < SAMPLES * SAMPLES; i += 1) {
    const x = ((col + ((i % SAMPLES) + 0.5) / SAMPLES) * 1024) / size;
    const y = ((row + (Math.floor(i / SAMPLES) + 0.5) / SAMPLES) * 1024) / size;
    const colour = colourAt(shapes, (x - 512) / scale + 512, (y - 512) / scale + 512) ?? ground;
    if (!colour) continue;
    rgb(colour).forEach((v, k) => (sum[k] += v));
    covered += 1;
  }
  const colour = covered ? sum.map((v) => Math.round(v / covered)) : [0, 0, 0];
  return [...colour, Math.round((covered * 255) / (SAMPLES * SAMPLES))];
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const head = Buffer.alloc(4);
  head.writeUInt32BE(data.length);
  const tail = Buffer.alloc(4);
  tail.writeUInt32BE(crc32(body));
  return Buffer.concat([head, body, tail]);
}

/** An 8-bit PNG, RGB when there is a ground (the App Store refuses alpha in icons), else RGBA. */
function png(shapes, { size = 1024, ground = null, scale = 1 }) {
  const channels = ground ? 3 : 4;
  const raw = Buffer.alloc(size * (size * channels + 1));
  for (let row = 0; row < size; row += 1) {
    for (let col = 0; col < size; col += 1) {
      const at = row * (size * channels + 1) + 1 + col * channels;
      raw.set(pixel(shapes, ground, scale, size, col, row).slice(0, channels), at);
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, ground ? 2 : 6, 0, 0, 0], 8);
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const save = (name, shapes, options) => writeFileSync(`${out}${name}`, png(shapes, options));

mkdirSync(out, { recursive: true });
save('icon.png', mark(DAY), { ground: '#1B1D1F' });
// Launchers cut an adaptive icon down to its middle.
save('icon-adaptive-foreground.png', mark(DAY), { scale: 0.7 });
save('splash.png', mark(DAY), { size: 600 });
save('splash-dark.png', mark(NIGHT), { size: 600 });
save('notification-icon.png', BIN, { size: 96 });
console.log('drawn: icon, adaptive foreground, splash for both themes, notification icon');
