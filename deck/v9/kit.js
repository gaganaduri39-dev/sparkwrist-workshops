/* SparkWrist deck, version 9. One big thing on each slide and a handful of words: the talk carries the rest.
 * The look is the title slide's: Archivo Black, slanted panels, flat colour, our own screens. No stickers, no icons, no text boxes in rows. */
const fs = require('fs'), L = require('./lib'); const { C, F, here, url, W, H } = L;
const LEAN = .53;                                   // the panels lean as much as the ones on sparkwrist.xyz
const N = C.navy, BL = C.blue, Y = C.yellow, WH = C.white, SKY = C.sky, P1 = 'DCE8FF', P2 = 'BFD6FF', P3 = '7FABF7', N2 = '1B3766', SOFT = 'C9D9F8';
const m = (f) => url('media/' + f);
const size = (f) => { const b = fs.readFileSync(here('media', f)); if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; for (let i = 2; i < b.length;) { if (b[i] !== 0xFF) { i++; continue; } const k = b[i + 1]; if (k >= 0xC0 && k <= 0xCF && k !== 0xC4 && k !== 0xC8 && k !== 0xCC) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + b.readUInt16BE(i + 2); } throw new Error('no size: ' + f); };

/* real, editable text. text: 'words' or [{ text, color, bold, font, size, br }] */
const T = (text, x, y, w, h, o = {}) => ({ text, x, y, w, h, size: 40, font: F.body, color: N, lh: 1, ...o });
const B = (text, x, y, w, h, o = {}) => T(text, x, y, w, h, { bold: true, ...o });
const X = (text, x, y, w, h, o = {}) => T(text, x, y, w, h, { font: F.black, track: -.6, ...o });       // titles and everything big
const rows = (...list) => list.map((r, i) => ({ ...(typeof r === 'string' ? { text: r } : r), ...(i < list.length - 1 ? { br: true } : {}) }));

/* a slanted panel. Its top edge runs from x to x + w at height y; it leans to the left on its way down. `id` makes it one of the six that glide through the deck. */
const panel = (id, x, w, fill, o = {}) => { const y = o.y || 0, h = o.h || H - y, s = Math.round(LEAN * h); return { para: true, name: 'Panel', morph: id || undefined, x: x - s, y, w: w + s, h, lean: s, fill, fx: o.fx, g: o.g }; };
/* all six, in the order they lie on each other. Each one: [x, w, colour, { y, h }] */
const panels = (p) => ['band', 'blue', 'yellow', 'band 2', 'blue 2', 'yellow 2'].map((id) => { const v = p[id] || { band: [-900, 250, WH], blue: [-1200, 420, BL], yellow: [-950, 60, Y], 'band 2': [2800, 250, WH], 'blue 2': [3100, 520, BL], 'yellow 2': [2850, 60, Y] }[id]; return panel(id, v[0], v[1], v[2], v[3]); });

/* the title: same size and same place on slides 2 to 12, in two colours, always in the judges' own words */
const INK = { day: [N, BL], night: [WH, Y], blue: [WH, Y] };
const head = (mode, one, two) => [X([one && { text: one + (two ? ' ' : ''), color: INK[mode][0] }, two && { text: two, color: INK[mode][1] }].filter(Boolean), 110, 52, 1700, 104, { size: 92, align: 'center', track: -1, name: 'Title' })];

/* one of our own screens or flyers, as a flat picture with a plain edge. h: how much of it to show */
const screen = (f, x, y, w, o = {}) => { const [iw, ih] = size(f), b = o.edge == null ? 6 : o.edge, full = Math.round((w - 2 * b) * ih / iw), h = o.h || full + 2 * b;
  return { name: o.name || 'Our website', alt: o.alt || 'A screen from sparkwrist.xyz', html: `<div style="position:absolute;inset:0;border:${b}px solid #${o.edgeColor || N};border-radius:${o.r == null ? 10 : o.r}px;overflow:hidden;background:#fff"><img src="${m(f)}" style="width:100%;margin-top:-${o.from || 0}px;margin-left:${o.dx || 0}px"></div>`, x, y, w, h, k: o.k || 1.6, fx: o.fx, g: o.g }; };
/* a place for one of our photos */
const photo = (what, x, y, w, h, o = {}) => [{ box: true, name: 'Photo place', x, y, w, h, fill: P1, g: o.g, fx: o.fx }, T(rows({ text: '[Our photo]', font: F.black, color: BL, size: o.size || 54 }, { text: what, bold: true }), x + 20, y, w - 40, h, { size: o.small || 40, align: 'center', valign: 'middle', lh: 1.14, g: o.g, name: 'Photo words' })];
const bar = (x, y, w, h, fill, o = {}) => ({ box: true, name: 'Bar', x, y, w, h, fill, ...o });
const dot = (cx, cy, d, fill, o = {}) => ({ oval: true, name: 'Person', x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill, ...o });
const sample = (x, y, w, o = {}) => T(o.text || '[Sample numbers. Put ours in.]', x, y, w, 36, { size: 26, color: C.grey, name: 'Reminder', ...o, text: o.text || '[Sample numbers. Put ours in.]' });
module.exports = { ...L, N, BL, Y, WH, SKY, P1, P2, P3, N2, SOFT, INK, m, size, T, B, X, rows, panel, panels, head, screen, photo, sample, bar, dot, LEAN };
