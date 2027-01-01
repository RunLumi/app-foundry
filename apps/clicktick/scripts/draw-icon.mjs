/**
 * Draws Clicktick's icons: the face of a hand tally counter, brass on a deep ground, with four digit windows and the
 * thumb plunger. Our own drawing, nothing traced or bought; the numerals are drawn as strokes, not set in a font.
 * Run: npm run art -w @foundry/clicktick
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const place = (path) => fileURLToPath(new URL(path, import.meta.url));
const [GROUND, BRASS, BRASS_DARK, BODY, WINDOW, NUMERAL, DIM] = ['#1C1A16', '#C9A227', '#8E7118', '#2A2620', '#0E0C09', '#F6EEDC', '#6E6656'];
const svg = (w, h, inside) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inside}</svg>`);

/** One numeral, drawn in a 60 × 100 box, top-left at 0,0. */
const numeral = (d, color) => {
  const s = `fill="none" stroke="${color}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"`;
  switch (d) {
    case '0': return `<rect x="6" y="6" width="48" height="88" rx="24" ${s}/>`;
    case '1': return `<path d="M14 24L36 8V94" ${s}/>`;
    case '2': return `<path d="M8 28Q10 6 30 6Q52 6 52 28Q52 44 8 94H54" ${s}/>`;
    case '7': return `<path d="M6 8H54L24 94" ${s}/>`;
    default: return '';
  }
};

/** The counter face, centred on 0,0: a brass ring, the dark body, four windows reading 0017, the plunger. */
const face = () => {
  const windows = ['0', '0', '1', '7']
    .map((d, i) => {
      const x = -232 + i * 120;
      const color = i < 2 ? DIM : NUMERAL;
      return `<rect x="${x}" y="-86" width="104" height="160" rx="18" fill="${WINDOW}"/>
        <rect x="${x}" y="-7" width="104" height="3" fill="#000" opacity=".55"/>
        <g transform="translate(${x + 22} -56)">${numeral(d, color)}</g>`;
    })
    .join('');
  return `
    <rect x="-44" y="-372" width="88" height="80" rx="16" fill="${BRASS_DARK}"/>
    <rect x="-70" y="-420" width="140" height="70" rx="30" fill="${BRASS}"/>
    <circle r="300" fill="${BRASS}"/>
    <circle r="300" fill="none" stroke="${BRASS_DARK}" stroke-width="14"/>
    <circle r="252" fill="${BODY}"/>
    <rect x="-252" y="-104" width="504" height="196" rx="28" fill="#15120E"/>
    ${windows}`;
};

const png = (image, path) => image.png({ compressionLevel: 9 }).toFile(place(path));
const icon = svg(1024, 1024, `<rect width="1024" height="1024" fill="${GROUND}"/>
  <circle cx="512" cy="540" r="420" fill="#25221D"/>
  <g transform="translate(512 560)">${face()}</g>`);
await png(sharp(icon).flatten({ background: GROUND }), '../assets/icon.png');
// Android may cut away the outer third: the face is drawn smaller on a clear ground (background colour in app.json).
await png(sharp(svg(1024, 1024, `<g transform="translate(512 548) scale(.62)">${face()}</g>`)), '../assets/icon-adaptive-foreground.png');
// Android's notification icon: a white silhouette on clear ground (the system tints it).
await png(sharp(svg(96, 96, `<circle cx="48" cy="52" r="34" fill="none" stroke="#fff" stroke-width="9"/>
  <rect x="38" y="6" width="20" height="14" rx="5" fill="#fff"/><rect x="24" y="44" width="48" height="18" rx="4" fill="#fff"/>`)),
  '../assets/notification-icon.png');
console.log('icons drawn');
