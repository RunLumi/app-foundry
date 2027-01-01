/**
 * Draws Rollstone's icons: a bone twenty-sided die resting in a dark slate tray, a terracotta six-sided die tipped
 * behind it. Our own geometry, nothing traced or bought; the "20" is drawn as strokes, not set in a font.
 * Run: npm run art -w @foundry/rollstone
 */
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const place = (path) => fileURLToPath(new URL(path, import.meta.url));
const [GROUND, TRAY, RIM, BONE, BONE_SHADE, BONE_DEEP, INK, CLAY, CLAY_DARK] =
  ['#1A2024', '#232A2F', '#343D44', '#F4EEDF', '#DCD3BE', '#BDB39C', '#1E2226', '#A63D26', '#7E2D1B'];
const svg = (w, h, inside) =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${inside}</svg>`);

/** "2" and "0" as strokes in a 60 × 100 box. */
const two = (c) => `<path d="M8 28Q10 6 30 6Q52 6 52 28Q52 44 8 94H54" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
const zero = (c) => `<rect x="7" y="7" width="46" height="86" rx="23" fill="none" stroke="${c}" stroke-width="14"/>`;

/**
 * A d20 seen face-on, centred on 0,0 with radius r: the hexagon outline, the front triangle with "20", and the six
 * facets around it in three shades of bone so it reads as a solid.
 */
const d20 = (r) => {
  const hex = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  const tri = [[0, -r * 0.58], [r * 0.5, r * 0.29], [-r * 0.5, r * 0.29]];
  const pt = (p) => p.map((v) => v.toFixed(1)).join(' ');
  const facet = (a, b, c, fill) => `<path d="M${pt(a)}L${pt(b)}L${pt(c)}Z" fill="${fill}" stroke="${BONE_DEEP}" stroke-width="${r * 0.02}" stroke-linejoin="round"/>`;
  const [h0, h1, h2, h3, h4, h5] = hex;
  const [t0, t1, t2] = tri;
  return [
    facet(h0, h1, t0, BONE_SHADE), facet(h1, t1, t0, BONE_SHADE), facet(h1, h2, t1, BONE_DEEP),
    facet(h2, h3, t1, BONE_DEEP), facet(h3, t2, t1, BONE_DEEP), facet(h3, h4, t2, BONE_SHADE),
    facet(h4, h5, t2, BONE_SHADE), facet(h5, t0, t2, BONE), facet(h5, h0, t0, BONE),
    `<path d="M${pt(t0)}L${pt(t1)}L${pt(t2)}Z" fill="${BONE}" stroke="${BONE_DEEP}" stroke-width="${r * 0.02}" stroke-linejoin="round"/>`,
    `<g transform="translate(${-r * 0.3} ${-r * 0.17}) scale(${r / 330})">${two(INK)}<g transform="translate(70 0)">${zero(INK)}</g></g>`,
  ].join('');
};

/** A d6 tipped on an edge, centred on 0,0, side s: top, left and right faces, pips on the visible faces. */
const d6 = (s) => {
  const h = s * 0.5;
  const top = `M0 ${-s}L${s * 0.87} ${-h}L0 0L${-s * 0.87} ${-h}Z`;
  const left = `M${-s * 0.87} ${-h}L0 0L0 ${s}L${-s * 0.87} ${h}Z`;
  const right = `M${s * 0.87} ${-h}L0 0L0 ${s}L${s * 0.87} ${h}Z`;
  const pip = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="${s * 0.1}" ry="${s * 0.07}" fill="${BONE}"/>`;
  return `<path d="${top}" fill="${CLAY}"/><path d="${left}" fill="${CLAY_DARK}"/><path d="${right}" fill="#8F3320"/>
    ${pip(0, -h)}${pip(-s * 0.43, h * 0.2)}${pip(s * 0.3, h * 0.05)}${pip(s * 0.57, h * 0.55)}`;
};

const scene = () => `
  <ellipse cx="40" cy="300" rx="330" ry="42" fill="#000" opacity=".35"/>
  <g transform="translate(250 -150) rotate(16)">${d6(160)}</g>
  <g transform="translate(-50 20) rotate(-8)">${d20(300)}</g>`;

const png = (image, path) => image.png({ compressionLevel: 9 }).toFile(place(path));
const icon = svg(1024, 1024, `<rect width="1024" height="1024" fill="${GROUND}"/>
  <defs><radialGradient id="well" cx="50%" cy="46%" r="60%"><stop offset="0" stop-color="${RIM}"/><stop offset=".7" stop-color="${TRAY}"/><stop offset="1" stop-color="${GROUND}"/></radialGradient></defs>
  <rect width="1024" height="1024" fill="url(#well)"/>
  <g transform="translate(512 540)">${scene()}</g>`);
await png(sharp(icon).flatten({ background: GROUND }), '../assets/icon.png');
// Android may cut away the outer third: the dice are drawn smaller on a clear ground (background colour in app.json).
await png(sharp(svg(1024, 1024, `<g transform="translate(500 548) scale(.6)">${scene()}</g>`)), '../assets/icon-adaptive-foreground.png');
// Android's notification icon: a white d20 outline on clear ground (the system tints it).
await png(sharp(svg(96, 96, `<path d="M48 8L83 28V68L48 88L13 68V28Z" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
  <path d="M48 26L66 58H30Z" fill="#fff"/>`)), '../assets/notification-icon.png');
console.log('icons drawn');
