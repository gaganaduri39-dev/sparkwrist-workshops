/* SparkWrist deck, version 8. The layouts are the ones from version 5 (centred capital titles in two colours, outlined cards on a flat
 * block, the climbing planning steps, the room plan, pale blue then navy). The look is the new title slide's: Archivo Black, slanted
 * panels in the corners, our own screens. No stickers, no icons, no marker behind words. */
const fs = require('fs'), L = require('./lib'); const { C, F, here, url, W, H } = L;
const LEAN = .53;                                   // the panels lean as much as the ones on sparkwrist.xyz
const N = C.navy, BL = C.blue, Y = C.yellow, WH = C.white, SOFT = 'C9D9F8';
const m = (f) => url('media/' + f);
const size = (f) => { const b = fs.readFileSync(here('media', f)); if (b[0] === 0x89) return [b.readUInt32BE(16), b.readUInt32BE(20)]; for (let i = 2; i < b.length;) { if (b[i] !== 0xFF) { i++; continue; } const k = b[i + 1]; if (k >= 0xC0 && k <= 0xCF && k !== 0xC4 && k !== 0xC8 && k !== 0xCC) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; i += 2 + b.readUInt16BE(i + 2); } throw new Error('no size: ' + f); };

/* the two backgrounds */
const TONE = { day: { bg: C.sky, ink: N, accent: BL, body: N, card: WH, line: N, block: Y, band: WH }, night: { bg: N, ink: WH, accent: Y, body: WH, card: '1B3766', line: WH, block: BL, band: '1B3766' } };

/* real, editable text. text: 'words' or [{ text, color, bold, font, size, br }] */
const T = (text, x, y, w, h, o = {}) => ({ text, x, y, w, h, size: 40, font: F.body, color: N, lh: 1, ...o });
const B = (text, x, y, w, h, o = {}) => T(text, x, y, w, h, { bold: true, ...o });
const X = (text, x, y, w, h, o = {}) => T(text, x, y, w, h, { font: F.black, track: -.6, ...o });       // titles, headings and big numbers
const rows = (...list) => list.map((r, i) => ({ ...(typeof r === 'string' ? { text: r } : r), ...(i < list.length - 1 ? { br: true } : {}) }));

/* a slanted panel. Its top edge runs from x to x + w at height y; it leans to the left on its way down. */
const panel = (x, w, fill, o = {}) => { const y = o.y || 0, h = o.h || H - y, s = Math.round(LEAN * h);
  return { name: o.name || 'Panel', html: `<div style="position:absolute;inset:0;background:#${fill};clip-path:polygon(${s}px 0,${s + w}px 0,${w}px 100%,0 100%)"></div>`, x: x - s, y, w: w + s, h, k: o.k || 1, fx: o.fx, g: o.g }; };
/* the title slide's panels, small, in two corners of every other slide */
const corners = (mode, o = {}) => { const t = TONE[mode], out = [];
  if (o.left !== false) out.push(panel(-400, 400 + 176, BL, { h: 560 }), panel(200, 34, Y, { h: 560 })); if (o.left !== false && o.band !== false) out.push(panel(258, 96, t.band, { h: 720 }));
  if (o.right !== false) { const at = (x) => x + LEAN * 1080; out.push(panel(at(1660), 72, t.band, { y: 0 }), panel(at(1752), 30, Y, { y: 0 }), panel(at(1802), 500, BL, { y: 0 })); }
  return out.map((p) => ({ ...p, name: 'Corner panel' })); };

/* the title: capitals, centred, the second part in the accent colour, and the judges' own wording under it */
const head = (mode, one, two, sub, o = {}) => { const t = TONE[mode], n = (one + ' ' + two).trim().length, s = o.size || (n < 10 ? 142 : n < 15 ? 136 : n < 17 ? 124 : n < 18 ? 118 : n < 22 ? 100 : 94), y = o.y || (n < 10 ? 40 : 46), h = Math.round(s * 1.09);
  return [X([one && { text: one + (two ? ' ' : ''), color: t.ink }, two && { text: two, color: t.accent }].filter(Boolean), 150, y, 1620, h, { size: s, align: 'center', track: -s / 90, name: 'Title', fx: o.fx || { do: 'fade', at: 0, ms: 350 } }),
    sub && B(sub, 160, y + h + 2, 1600, 56, { size: o.sub || 44, align: 'center', color: mode === 'day' ? N : WH, name: 'Subtitle', fx: o.fxSub || { do: 'fade', at: 200, ms: 350 } })].filter(Boolean); };

/* an outlined card on its flat block. `g` joins it to the words put on it, so they move as one. */
const card = (x, y, w, h, mode, o = {}) => { const t = TONE[mode]; return [
  o.block === false ? null : { box: true, name: 'Block behind', x: x + 16, y: y + 16, w, h, fill: o.block || t.block, radius: 20, g: o.g, rot: o.rot, fx: o.g ? undefined : o.fxBlock || o.fx },
  { box: true, name: 'Card', x, y, w, h, fill: o.fill || t.card, line: o.line || t.line, lineW: o.lineW || 5, radius: 18, g: o.g, rot: o.rot, dash: o.dash, fx: o.fx }].filter(Boolean); };

/* one of our own screens, as a flat picture with a plain edge. h: how much of it to show */
const screen = (f, x, y, w, o = {}) => { const [iw, ih] = size(f), b = o.edge == null ? 6 : o.edge, full = Math.round((w - 2 * b) * ih / iw), h = o.h || full + 2 * b;
  return { name: o.name || 'Our website', alt: o.alt || 'A screen from sparkwrist.xyz', html: `<div style="position:absolute;inset:0;border:${b}px solid #${o.edgeColor || N};border-radius:${o.r == null ? 10 : o.r}px;overflow:hidden;background:#fff"><img src="${m(f)}" style="width:100%;margin-top:-${o.from || 0}px;margin-left:${o.dx || 0}px"></div>`, x, y, w, h, k: o.k || 1.6, rot: o.rot, fx: o.fx, g: o.g }; };
/* a place for one of our photos */
const photo = (what, x, y, w, h, mode, o = {}) => [...card(x, y, w, h, mode, { ...o, fill: WH, line: N, dash: true }),
  T(rows({ text: '[Our photo]', font: F.black, color: BL, size: 42 }, ...what), x + 24, y, w - 48, h, { size: 36, align: 'center', valign: 'middle', lh: 1.1, g: o.g, rot: o.rot, name: 'Photo place: ' + what.join(' ') })];
const rule = (x, y, w, o = {}) => ({ box: true, name: 'Line', x, y, w, h: o.h || 4, fill: o.fill || N, fx: o.fx, g: o.g });
const sample = (x, y, w, o = {}) => T('[Sample numbers. Put ours in.]', x, y, w, 36, { size: 26, color: C.grey, name: 'Reminder', ...o });
const bar = (x, y, w, h, fill, o = {}) => ({ box: true, name: 'Bar', x, y, w, h, fill, ...o });
const dot = (cx, cy, d, fill, o = {}) => ({ oval: true, name: 'Person', x: cx - d / 2, y: cy - d / 2, w: d, h: d, fill, ...o });

/* hand-drawn arrows (Handy Arrows by DaryaKro, CC BY 4.0), in our colours */
function doodle(file, x, y, w, o = {}) { const s = fs.readFileSync(here('media', 'handy', file + '.svg'), 'utf8'), v = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), vw = +v[1], vh = +v[2], col = '#' + (o.color || N);
  const inner = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/fill="(black|currentColor)"/g, `fill="${col}"`), h = o.h || w * vh / vw, rot = o.rot || 0, r = rot * Math.PI / 180, c = Math.abs(Math.cos(r)), n = Math.abs(Math.sin(r)), bw = w * c + h * n, bh = w * n + h * c;
  return { name: 'Arrow', html: `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 ${bw.toFixed(1)} ${bh.toFixed(1)}"><g ${o.fat ? `stroke="${col}" stroke-width="${o.fat}" stroke-linejoin="round" ` : ''}transform="translate(${(bw / 2).toFixed(1)} ${(bh / 2).toFixed(1)}) rotate(${rot}) scale(${((o.flip ? -1 : 1) * w / vw).toFixed(4)} ${(h / vh).toFixed(4)}) translate(${-vw / 2} ${-vh / 2})">${inner}</g></svg>`,
    x: Math.round(x - (bw - w) / 2), y: Math.round(y - (bh - h) / 2), w: Math.round(bw), h: Math.round(bh), k: 2, fx: o.fx, g: o.g }; }
const ENDS = { 'curve-4': [[2, 80], [149, 46]], 'curve-31': [[40, 2], [106, 172]] };                       // where each drawing's tail and tip are
function swoop(file, from, to, o = {}) { const v = fs.readFileSync(here('media', 'handy', file + '.svg'), 'utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), vw = +v[1], vh = +v[2], [a, b] = ENDS[file];
  const k = Math.hypot(to[0] - from[0], to[1] - from[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]), r = Math.atan2(to[1] - from[1], to[0] - from[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]), ax = (a[0] - vw / 2) * k, ay = (a[1] - vh / 2) * k;
  const cx = from[0] - (ax * Math.cos(r) - ay * Math.sin(r)), cy = from[1] - (ax * Math.sin(r) + ay * Math.cos(r)); return doodle(file, cx - vw * k / 2, cy - vh * k / 2, vw * k, { rot: r * 180 / Math.PI, ...o }); }
const go = (x, y, w, o = {}) => doodle('arrow-38', x, y, w, { rot: 45, fat: 2.4, ...o });                    // a short one that points to the right
module.exports = { ...L, N, BL, Y, WH, SOFT, TONE, m, size, T, B, X, rows, panel, corners, head, card, screen, photo, rule, sample, bar, dot, doodle, swoop, go, LEAN };
