/* The kit for the sixth deck, the final copy.
 *
 * LAYOUT: copied, slide type by slide type, from a deck that placed 2nd at the 2026 FBLA nationals (Introduction to
 * Programming): a huge capital title centred at the top with a second part picked out in colour, a short line under
 * it that changes from slide to slide, the same scenery in the same places on every slide (one thing in each top
 * corner, a strip along the bottom, one large thing standing on the strip and cut off by the slide's edge), a short
 * list on one side and a real picture in a frame on the other, full-screen title cards, and slides that repeat with
 * one more thing added.
 *
 * ELEMENTS: flat, and none of them drawn by us.
 *   - Stickers: OpenMoji (github.com/hfg-gmuend/openmoji, CC BY-SA 4.0), recoloured to the site's blue, yellow and
 *     navy and given a white cut-out edge. Originals in media/openmoji/.
 *   - Marker strokes (the yellow highlight behind a title word, circles, underlines): rough-notation
 *     (github.com/rough-stuff/rough-notation, MIT), drawn at build time. vendor/rough-notation.iife.js.
 *   - The strip along the bottom: a Hero Patterns pattern (heropatterns.com by Steve Schoger, CC BY 4.0; from the
 *     hero-patterns package, MIT). vendor/hero-patterns.cjs.js.
 *   - Hand-drawn arrows and underlines: Handy Arrows by DaryaKro (github.com/eronred/handy-arrows, CC BY 4.0),
 *     recoloured. media/handy/.
 *   - Colours, type (Figtree) and the logo are the website's. Screenshots are the real site.
 *
 * Everything is placed on a 1920 x 1080 canvas (lib.js). Everything the team has to change stays real text. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const L = require('./lib.js');
const { C, F } = L;

const MEDIA = path.join(__dirname, 'media');
const W = 1920, H = 1080, GROUND = 62, GY = H - GROUND;      // the strip is as tall as the studied deck's (5.7% of the slide)
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.isAbsolute(f) ? f : path.join(MEDIA, f)).toString('base64');
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % 2147483647 || 7; };

/* ---------- the three backgrounds ---------- */
const T = {
  day:   { bg: 'EAF2FF', ink: C.navy,  accent: C.blue,   body: C.navy,  soft: '4A5B78', card: 'FFFFFF', line: C.navy,  block: C.yellow },
  blue:  { bg: C.blue,   ink: 'FFFFFF', accent: C.yellow, body: 'FFFFFF', soft: 'DCE8FF', card: 'FFFFFF', line: C.navy,  block: C.yellow },
  night: { bg: C.navy,   ink: 'FFFFFF', accent: C.yellow, body: 'FFFFFF', soft: 'C9D9F8', card: '1B3766', line: 'FFFFFF', block: C.blue }
};

/* ---------- words ---------- */
const runs = (t, color) => Array.isArray(t) ? t.map(([s, c, more]) => Object.assign({ text: s, color: c || color }, more || {})) : t;
const text = (t, x, y, w, h, o = {}) => Object.assign({ text: runs(t, o.color || C.navy), x, y, w, h, size: 40, font: F.body, color: C.navy, valign: 'top', lineH: 1.12 }, o);

// How wide a line of type is, in px on the slide (from the font file itself). Letter spacing is in points, as lib.js takes it.
const FONT_FILE = { 'Figtree Black': 'Figtree-Black.ttf', 'Figtree ExtraBold': 'Figtree-ExtraBold.ttf', 'Figtree SemiBold': 'Figtree-SemiBold.ttf', 'Figtree Medium': 'Figtree-Medium.ttf', Figtree: 'Figtree-Regular.ttf' };
const MEAS_FILE = path.join(__dirname, 'out', '.measure.json');
let MEAS = {}; try { MEAS = JSON.parse(fs.readFileSync(MEAS_FILE, 'utf8')); } catch (e) { /* first run */ }
function width(str, font, size, spacing = 0) {
  const key = font + '|' + str;
  if (!(key in MEAS)) {
    MEAS[key] = Number(execFileSync('python3', ['-c', 'import sys;from PIL import ImageFont;print(ImageFont.truetype(sys.argv[1],1000).getlength(sys.argv[2]))', path.join(__dirname, 'fonts', FONT_FILE[font]), str], { encoding: 'utf8' }));
    fs.mkdirSync(path.dirname(MEAS_FILE), { recursive: true }); fs.writeFileSync(MEAS_FILE, JSON.stringify(MEAS));
  }
  return MEAS[key] * size / 1000 + str.length * spacing * 2;
}

/* ---------- marker strokes (rough-notation) ---------- */
// A hand-drawn mark over the box (x, y, w, h): 'highlight' (a marker stroke to sit BEHIND words), 'underline',
// 'circle', 'box' or 'bracket'. It is drawn by the rough-notation library when the deck is built, from a fixed
// seed, so the same mark comes out the same every time. Put a highlight before its words in the slide's list.
const RN = fs.readFileSync(path.join(__dirname, 'vendor', 'rough-notation.iife.js'), 'utf8');
function mark(type, x, y, w, h, o = {}) {
  const room = o.room != null ? o.room : 44;
  const cfg = Object.assign({ type, animate: false, color: '#' + (o.color || C.yellow), padding: o.pad != null ? o.pad : 0 },
    o.sw ? { strokeWidth: o.sw } : {}, o.iterations ? { iterations: o.iterations } : {}, o.brackets ? { brackets: o.brackets } : {});
  const seed = o.seed || hash([type, x, y, w, h].join(','));
  const html = `<div style="position:relative;width:${w + room * 2}px;height:${h + room * 2}px"><div id="t" style="position:absolute;left:${room}px;top:${room}px;width:${w}px;height:${h}px"></div></div>` +
    `<script>(function(){var s=${seed};Math.random=function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();${RN};RoughNotation.annotate(document.getElementById('t'),${JSON.stringify(cfg)}).show();</script>`;
  return { html, x: Math.round(x - room), y: Math.round(y - room), w: Math.round(w + room * 2), h: Math.round(h + room * 2), name: o.name || `Marker: ${type}`, alt: 'Marker stroke' };
}

// One line of words with a marker highlight behind it, centred on cx. Returns [stroke, words].
function hl(str, cx, y, size, o = {}) {
  const font = o.font || F.black, sp = o.spacing != null ? o.spacing : -size / 50, w = width(str, font, size, sp), h = Math.round(size * 1.16);
  return [
    mark('highlight', cx - w / 2 - size * 0.12, y + h / 2 - size * 0.44, w + size * 0.24, size * 0.96, { color: o.stroke || C.yellow, name: 'Marker behind: ' + str }),
    text(str, cx - w / 2 - 30, y, w + 60, h, { size, font, color: o.color || C.navy, spacing: sp, align: 'center', valign: 'middle', lineH: 1, name: o.name || str })
  ];
}

/* ---------- titles ---------- */
// The title: capitals, centred at the top. `plain` is in the slide's ink; `marked` gets the yellow marker behind it.
// Either may be left out. It shrinks to stay on one line.
function title(mode, plain, marked, o = {}) {
  const full = [plain, marked].filter(Boolean).join(' ');
  let size = o.size || (full.length <= 9 ? 176 : full.length <= 16 ? 136 : 112), sp, wa, wb, gap;
  const fit = () => { sp = -size / 50; gap = plain && marked ? size * 0.27 : 0; wa = plain ? width(plain, F.black, size, sp) : 0; wb = marked ? width(marked, F.black, size, sp) : 0; return wa + gap + wb; };
  while (fit() > (o.max || 1460)) size -= 4;                 // leaves the top-right corner to its sticker
  const h = Math.round(size * 1.16), y = o.y != null ? o.y : Math.round(26 + (176 - size) * 0.18), x0 = (o.cx || W / 2) - (wa + gap + wb) / 2, out = [];
  if (marked) out.push(mark('highlight', x0 + wa + gap - size * 0.12, y + h / 2 - size * 0.44, wb + size * 0.24, size * 0.96, { color: C.yellow, name: 'Marker behind the title' }));
  if (plain) out.push(text(plain, x0, y, wa + 40, h, { size, font: F.black, color: T[mode].ink, spacing: sp, valign: 'middle', lineH: 1, name: 'Title' }));
  if (marked) out.push(text(marked, x0 + wa + gap, y, wb + 50, h, { size, font: F.black, color: C.navy, spacing: sp, valign: 'middle', lineH: 1, name: plain ? 'Title (marked word)' : 'Title' }));
  out.bottom = y + h;
  return out;
}
// The line under the title that changes from slide to slide.
const sub = (mode, t, y, o = {}) => text(t, 160, y, 1600, 70, Object.assign({ size: 52, font: F.title, color: T[mode].accent, align: 'center', valign: 'middle', spacing: -0.5, name: 'Subtitle' }, o));
// Title and subtitle together, as most slides use them. Returns the items; .bottom is where the content can start.
function head(mode, plain, marked, subtitle, o = {}) {
  const t = title(mode, plain, marked, o), items = [t];
  let bottom = t.bottom;
  if (subtitle) { items.push(sub(mode, subtitle, bottom - 8, o.subSize ? { size: o.subSize } : {})); bottom += 62; }
  items.bottom = bottom;
  return items;
}

/* ---------- stickers (OpenMoji, recoloured) ---------- */
// OpenMoji draws with a small fixed palette, so each of its colours maps to one of ours.
const PAL = { '#000': '#13294B', '#000000': '#13294B', '#FFF': '#FFFFFF', '#FFFFFF': '#FFFFFF', '#D0CFCE': '#C6DAFE', '#9B9B9A': '#8FB3F5', '#3F3F3F': '#24447A',
  '#FCEA2B': '#FFD23F', '#F1B31C': '#F0B400', '#F4AA41': '#FFD23F', '#E27022': '#F0B400', '#EA5A47': '#2F6FEB', '#D22F27': '#1E56C8', '#92D3F5': '#A9C8FF', '#61B2E4': '#2F6FEB', '#1E50A0': '#1E56C8',
  '#5C9E31': '#1E56C8', '#B1CC33': '#2F6FEB', '#A57939': '#24447A', '#6A462F': '#13294B', '#FFA7C0': '#A9C8FF', '#E67A94': '#2F6FEB', '#8967AA': '#2F6FEB', '#B399C8': '#A9C8FF' };
const NAMES = { spark: '2728', star: '2B50', glow: '1F31F', bolt: '26A1', burst: '1F4A5', can: '1F96B', ticket: '1F3AB', laptop: '1F4BB', lock: '1F512', lockkey: '1F510', key: '1F511', shield: '1F6E1',
  calendar: '1F4C5', pad: '1F5D3', megaphone: '1F4E3', camera: '1F4F7', chart: '1F4CA', trend: '1F4C8', clipboard: '1F4CB', pin: '1F4CD', pushpin: '1F4CC', clip: '1F4CE', school: '1F3EB', bulb: '1F4A1',
  rocket: '1F680', trophy: '1F3C6', target: '1F3AF', mail: '2709', email: '1F4E7', alarm: '23F0', clock: '1F552', timer: '23F1', backpack: '1F392', pencil: '270F', memo: '1F4DD', check: '2714', checkbox: '2705',
  bubble: '1F4AC', box: '1F4E6', bag: '1F6CD', phone: '1F4F1', screen: '1F5A5', keyboard: '2328', books: '1F4DA', hands: '1F91D', wave: '1F44B', search: '1F50D', news: '1F4F0', page: '1F4C4', folder: '1F5C2',
  money: '1F4B5', moneybag: '1F4B0', receipt: '1F9FE', gift: '1F381', heart: '1F499', warning: '26A0', question: '2753', bang: '2757', right: '27A1', up: '2B06', turn: '21AA', again: '1F504', flag: '1F3C1',
  pizza: '1F355', donut: '1F369', cup: '1F964', umbrella: '2602', bandage: '1FA79', idcard: '1FAAA', notepad: '1F5D2', sign: '270D', thumb: '1F44D', vote: '1F5F3', house: '1F3E0', pennant: '1F6A9', globe: '1F310',
  cap: '1F393', door: '1F6AA', car: '1F697', bus: '1F68C', brain: '1F9E0', party: '1F389', apple: '1F34E', ruler: '1F4D0', abacus: '1F9EE', cone: '1F6A7' };
// The door is brown in OpenMoji. Navy would vanish on the navy slides, so it is blue.
const ONLY = { '1F6AA': { '#A57939': '#2F6FEB', '#6A462F': '#A9C8FF' } };
const recolour = (s, own = {}) => s.replace(/(fill|stroke)="(#[0-9A-Fa-f]{3,6})"/g, (m, k, v) => `${k}="${own[v.toUpperCase()] || PAL[v.toUpperCase()] || v}"`);
// The same drawing in solid white and a little fatter: put behind the sticker it gives the white cut-out edge of a real sticker.
const edge = (inner, by) => `<g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="${by}" stroke-linejoin="round" stroke-linecap="round">` +
  inner.replace(/\s(id|class)="[^"]*"/g, '').replace(/fill="(?!none)[^"]*"/g, 'fill="#FFFFFF"').replace(/stroke="(?!none)[^"]*"/g, 'stroke="#FFFFFF"').replace(/stroke-width="([\d.]+)"/g, (m, v) => `stroke-width="${Number(v) + by}"`) + '</g>';
// A sticker `size` px wide with its top-left at (x, y); rot turns it (degrees), flip mirrors it. It may hang off the slide.
function sticker(name, x, y, size, o = {}) {
  const code = NAMES[name] || name, file = path.join(MEDIA, 'openmoji', code + '.svg');
  if (!fs.existsSync(file)) throw new Error('No sticker ' + name + ' (' + file + ')');
  const inner = recolour(fs.readFileSync(file, 'utf8'), ONLY[code]).replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/stroke-width="2"/g, 'stroke-width="2.3"');
  const rot = o.rot || 0, r = rot * Math.PI / 180, k = Math.abs(Math.cos(r)) + Math.abs(Math.sin(r)), pad = 5, D = (72 + pad * 2) * k;
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${D.toFixed(2)} ${D.toFixed(2)}"><g transform="translate(${(D / 2).toFixed(2)} ${(D / 2).toFixed(2)}) rotate(${rot}) ${o.flip ? 'scale(-1 1) ' : ''}translate(-36 -36)">${o.edge === false ? '' : edge(inner, o.edgeW || 5)}<g fill="#13294B">${inner}</g></g></svg>`;    // a shape with no colour of its own would come out black
  const px = size * D / 72;
  return { art, x: Math.round(x - (px - size) / 2), y: Math.round(y - (px - size) / 2), w: Math.round(px), h: Math.round(px), name: o.name || `Sticker: ${name}`, alt: o.alt || o.name || name };
}

// A sticker stood on a line: its drawing is o.h px tall (or o.w px wide), centred on cx, with its foot on `foot`.
// Where the drawing sits inside each sticker is measured once by tools/bbox.js (media/openmoji/bbox.json).
let BB = null;
function place(name, cx, foot, o = {}) {
  if (!BB) BB = JSON.parse(fs.readFileSync(path.join(MEDIA, 'openmoji', 'bbox.json'), 'utf8'));
  const code = NAMES[name] || name, key = o.rot ? `${code}@${o.rot}` : code, raw = BB[key];
  if (!raw) throw new Error(`Sticker ${key} is not measured yet: node tools/bbox.js ${name}@${o.rot || 0}`);
  const b = o.flip ? [72 - raw[2], raw[1], 72 - raw[0], raw[3]] : raw, size = o.h ? o.h * 72 / (b[3] - b[1]) : o.w * 72 / (b[2] - b[0]), k = size / 72;
  const x = cx - (b[0] + b[2]) / 2 * k, y = foot - b[3] * k;
  // .vis is where the drawing itself ended up on the slide: aim arrows at it
  return Object.assign(sticker(name, Math.round(x), Math.round(y), Math.round(size), o), { vis: { l: x + b[0] * k, t: y + b[1] * k, r: x + b[2] * k, b: foot } });
}

/* ---------- hand-drawn arrows, underlines and circles (Handy Arrows, by DaryaKro) ---------- */
// `file` is a name in media/handy (without .svg). Drawn `w` px wide with its top-left at (x, y); its height follows
// the drawing unless o.h is given (then it is stretched to fit, which suits underlines). rot turns it, flip mirrors it.
// The pack's arrows all point up and to the right: rot 45 points one to the right, 135 points it down.
function doodle(file, x, y, w, o = {}) {
  const s = fs.readFileSync(path.join(MEDIA, 'handy', file + '.svg'), 'utf8');
  const m = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), vw = Number(m[1]), vh = Number(m[2]);
  const inner = s.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/fill="(black|currentColor)"/g, `fill="#${o.color || C.navy}"`);
  const h = o.h || w * vh / vw, rot = o.rot || 0, r = rot * Math.PI / 180, c = Math.abs(Math.cos(r)), sn = Math.abs(Math.sin(r));
  const bw = w * c + h * sn, bh = w * sn + h * c;
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${bw.toFixed(1)} ${bh.toFixed(1)}"><g ${o.fat ? `stroke="#${o.color || C.navy}" stroke-width="${o.fat}" stroke-linejoin="round" ` : ''}transform="translate(${(bw / 2).toFixed(1)} ${(bh / 2).toFixed(1)}) rotate(${rot}) scale(${((o.flip ? -1 : 1) * w / vw).toFixed(4)} ${((o.flipV ? -1 : 1) * h / vh).toFixed(4)}) translate(${-vw / 2} ${-vh / 2})">${inner}</g></svg>`;
  return { art, x: Math.round(x - (bw - w) / 2), y: Math.round(y - (bh - h) / 2), w: Math.round(bw), h: Math.round(bh), name: o.name || `Hand-drawn: ${file}`, alt: o.alt || 'Hand-drawn mark' };
}

// A curved hand-drawn arrow run from one point to another: the drawing is scaled and turned so that its tail
// sits on `from` and its tip on `to`. ENDS says where each drawing's tail and tip are, in its own units.
const ENDS = { 'curve-4': [[2, 80], [149, 46]], 'curve-31': [[40, 2], [106, 172]] };   // more are added by hand when used
function swoop(file, from, to, o = {}) {
  const m = fs.readFileSync(path.join(MEDIA, 'handy', file + '.svg'), 'utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), vw = Number(m[1]), vh = Number(m[2]), [a, b] = ENDS[file];
  const k = Math.hypot(to[0] - from[0], to[1] - from[1]) / Math.hypot(b[0] - a[0], b[1] - a[1]);
  const r = Math.atan2(to[1] - from[1], to[0] - from[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]), ax = (a[0] - vw / 2) * k, ay = (a[1] - vh / 2) * k;
  const cx = from[0] - (ax * Math.cos(r) - ay * Math.sin(r)), cy = from[1] - (ax * Math.sin(r) + ay * Math.cos(r));
  return doodle(file, cx - vw * k / 2, cy - vh * k / 2, vw * k, Object.assign({ rot: r * 180 / Math.PI, name: 'Hand-drawn arrow' }, o));
}

/* ---------- scenery: the same places on every slide ---------- */
// The strip along the bottom (the studied deck's strip of grass): navy, with a circuit board pattern.
const HP = require('./vendor/hero-patterns.cjs.js');
function ground(mode = 'day', o = {}) {
  const night = mode === 'night', bg = night ? '0C1B36' : C.navy, ink = o.ink || '2F6FEB';
  return { name: 'Ground strip', x: 0, y: GY, w: W, h: GROUND, alt: 'Pattern strip',
    html: `<div style="width:${W}px;height:${GROUND}px;box-sizing:border-box;border-top:5px solid #${night ? '2F6FEB' : C.navy};background-color:#${bg};background-image:${HP[o.pattern || 'circuitBoard']('#' + ink, o.alpha != null ? o.alpha : 0.75)};background-size:${o.tile || 190}px;background-position:${o.shift || 0}px -14px"></div>` };
}
// One sticker in each top corner, in the same place every time (theirs are a cloud and a sun).
function sky(mode = 'day', o = {}) {
  const out = [];
  const size = o.size || 330;
  if (o.right !== false) out.push(sticker(o.right || 'spark', Math.round(W - size * 0.76), Math.round(-size * 0.2), size, { rot: o.rot != null ? o.rot : 10, name: 'Corner sticker' }));
  if (o.left) out.push(sticker(o.left, -70, -50, 250, { rot: -12, name: 'Corner sticker' }));
  return out;
}
// The usual scenery in one go.
const scene = (mode = 'day', o = {}) => [sky(mode, o), ground(mode, o.ground)];

/* ---------- pieces ---------- */
// A card: white with a navy outline by day, lit navy with a white outline at night.
const box = (x, y, w, h, mode = 'day', o = {}) => Object.assign({ rect: true, x, y, w, h, fill: T[mode].card, line: T[mode].line, lineW: 4, radius: 18, name: 'Card' }, o);
// The flat colour block that sits behind a card or a picture, pushed down and to the right.
const block = (x, y, w, h, mode = 'day', o = {}) => Object.assign({ rect: true, x: x + (o.dx != null ? o.dx : 16), y: y + (o.dy != null ? o.dy : 16), w, h, fill: o.fill || T[mode].block, radius: o.radius != null ? o.radius : 20, name: 'Block behind' }, o.rot ? { rot: o.rot } : {});
// A real picture (a screenshot, the flyer) in a frame: a thick outline, rounded corners, a flat block behind.
function frame(file, x, y, w, mode = 'day', o = {}) {
  const dim = execFileSync('python3', ['-c', 'import sys;from PIL import Image;i=Image.open(sys.argv[1]);print(i.width,i.height)', path.isAbsolute(file) ? file : path.join(MEDIA, file)], { encoding: 'utf8' }).trim().split(' ').map(Number);
  const h = o.h || Math.round(w * dim[1] / dim[0]);
  return [
    o.block === false ? null : block(x, y, w, h, mode, { fill: o.blockFill }),
    { name: `Picture: ${o.name || file}`, x, y, w, h, alt: o.alt || o.name || '',
      html: `<div style="width:${w}px;height:${h}px;box-sizing:border-box;border:${o.lineW || 6}px solid #${o.line || C.navy};border-radius:${o.radius != null ? o.radius : 20}px;overflow:hidden;background:#${o.bg || 'FFFFFF'}"><img src="${b64(file)}" style="width:100%;display:block;${o.h ? `height:100%;object-fit:${o.fit || 'cover'};object-position:${o.pos || 'top'}` : ''}"></div>` }
  ];
}
// A place for one of the team's own photos: a dashed frame that says what the photo should show.
const photo = (what, x, y, w, h, mode = 'day', o = {}) => { const k = h < 330 ? 0.74 : 1; return [
  o.block === false ? null : block(x, y, w, h, mode, { fill: o.blockFill, rot: o.rot }),
  Object.assign({ rect: true, x, y, w, h, fill: 'FFFFFF', line: C.navy, lineW: 5, dash: true, radius: 20, name: `PHOTO: ${what}` }, o.rot ? { rot: o.rot } : {}),
  sticker('camera', x + w / 2 - 55 * k, y + h / 2 - 118 * k, 110 * k, { edge: false, name: 'Camera' }),
  text('Your photo', x + 20, y + h / 2 - 2 * k, w - 40, 50 * k, { size: Math.round(36 * k + 2), font: F.title, color: C.blue, align: 'center', valign: 'middle', lineH: 1, name: `PHOTO word: ${what}` }),
  text(what, x + 24, y + h / 2 + 50 * k, w - 48, 84 * k, { size: Math.round(28 * k + 3), color: '4A5B78', align: 'center', valign: 'top', lineH: 1.18, name: `PHOTO: what it shows: ${what}` })
]; };
// A list with a sticker (a star or a tick) in front of each line. A line is 'words' or [['bold part', true], ['rest']].
function list(lines, x, y, w, mode = 'day', o = {}) {
  const size = o.size || 42, gap = o.gap || Math.round(size * 2), icon = o.icon || 'star', is = o.iconSize || Math.round(size * 1.5);
  return lines.map((ln, i) => {
    const parts = Array.isArray(ln) ? ln : [[ln, true]];
    const tl = parts.map(([t, strong, more]) => [t, (more && more.color) || T[mode].body, Object.assign({ font: strong ? F.title : F.medium }, more && more.u ? { underline: true } : {}, more && more.br ? { breakLine: true } : {})]);
    return [
      sticker(icon, x - Math.round(is * 0.12), y + i * gap - Math.round(is * 0.06), is, { edge: mode !== 'day', name: icon === 'star' ? 'Star bullet' : 'Tick bullet' }),
      text(tl, x + Math.round(is * 0.92), y + i * gap, w - Math.round(is * 0.92), gap, { size, valign: 'top', lineH: 1.12, name: 'List line' })
    ];
  });
}
// The tab that grows out of the strip at bottom centre and points a judge to the proof
// ("Pages 1 - 12 on Documentation" in the studied deck).
const tab = (t, mode = 'day', o = {}) => { const size = o.size || 32, w = o.w || Math.round(width(t, F.title, size) + 90), x = o.x != null ? o.x : Math.round((W - w) / 2), h = 78; return [
  { shape: 'round2SameRect', x, y: GY - h + 4, w, h, fill: C.yellow, line: C.navy, lineW: 5, name: 'Tab' },
  text(t, x + 10, GY - h + 4, w - 20, h - 2, { size, font: F.title, color: C.navy, align: 'center', valign: 'middle', lineH: 1, name: 'Tab words' })
]; };
// A small flag for slides that still hold sample numbers: easy to spot, easy to delete.
const sample = (o = {}) => { const w = o.w || 304, x = o.x != null ? o.x : 1880 - w, y = o.y != null ? o.y : 958; return [
  { rect: true, x, y, w, h: 42, fill: 'FFFFFF', line: C.navy, lineW: 3, dash: true, radius: 10, name: 'SAMPLE flag (delete me)' },
  text(o.t || 'Sample numbers: replace', x, y, w, 42, { size: 21, font: F.title, color: C.navy, align: 'center', valign: 'middle', lineH: 1, name: 'SAMPLE flag words (delete me)' })
]; };
// A solid arrow between two boxes.
const arrow = (x, y, w, h, color = C.navy, o = {}) => Object.assign({ shape: 'rightArrow', x, y, w, h, fill: color, name: 'Arrow' }, o);
const logo = (x, y, hgt, color = '#13294B') => ({ name: 'SparkWrist logo', x, y, w: Math.round(hgt * 5.83), h: hgt, html: L.logoHtml(hgt, color), align: 'flex-start' });
const logoMark = (x, y, size, fill = '#2F6FEB') => ({ name: 'SparkWrist mark', x, y, w: size, h: size, art: fs.readFileSync(path.join(__dirname, '..', '..', 'assets', 'logo-mark.svg'), 'utf8').replace('#2F6FEB', fill) });


/* ---------- pieces that survive a Canva import ----------
 * Canva swaps Figtree for a plain font, drops the names under a chart's bars, and tilts straight lines. So here:
 *   - titles, their marker and the line under them are one sharp picture each (they never change: they are the rating sheet's words)
 *   - charts are plain rectangles with real text, so a bar is dragged to its new length and its number typed over
 *   - lines are thin rectangles
 *   - every text box has room for the plain font too (tools/fit.js checks both) */
const cssText = (t, x, y, size, font, color, sp, extra = '') => `<span style="position:absolute;left:${x}px;top:${y}px;white-space:pre;font:${size}px/1 '${font}';letter-spacing:${sp * 2}px;color:#${color};z-index:2;${extra}">${t.replace(/&/g, '&amp;')}</span>`;
const RNRUN = (seed, ids, cfg) => `<script>(function(){var s=${seed};Math.random=function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}})();${RN};${ids.map((i) => `RoughNotation.annotate(document.getElementById('${i}'),${JSON.stringify(cfg)}).show();`).join('')}</script>`;
// The title of a slide: capitals, centred, the second part on a yellow marker stroke, a line under it. One picture.
function heading(mode, plain, marked, subtitle, o = {}) {
  const full = [plain, marked].filter(Boolean).join(' '), sizeS = o.subSize || 46, cx = o.cx || W / 2;
  let size = o.size || (full.length <= 16 ? 128 : 112), sp, wa, wb, gap, total;
  do { sp = -size / 50; gap = plain && marked ? size * 0.27 : 0; wa = plain ? width(plain, F.black, size, sp) : 0; wb = marked ? width(marked, F.black, size, sp) : 0; total = wa + gap + wb; if (total > (o.max || 1450)) size -= 2; } while (total > (o.max || 1450));
  const spS = -0.4, ws = subtitle ? width(subtitle, F.title, sizeS, spS) : 0;
  const w = Math.ceil(Math.max(total + size * 0.5, ws) + 24), h = o.h || 224, x = Math.round(cx - w / 2), y = o.y != null ? o.y : 16;
  const mid = 80, top = mid - size * 0.5, x0 = (w - total) / 2;
  const html = `<div style="position:relative;width:${w}px;height:${h}px">` +
    (marked ? `<div id="t" style="position:absolute;left:${x0 + wa + gap - size * 0.12}px;top:${mid - size * 0.46}px;width:${wb + size * 0.24}px;height:${size * 0.94}px"></div>` : '') +
    (plain ? cssText(plain, x0, top, size, F.black, T[mode].ink, sp) : '') + (marked ? cssText(marked, x0 + wa + gap, top, size, F.black, C.navy, sp) : '') +
    (subtitle ? cssText(subtitle, (w - ws) / 2, 158, sizeS, F.title, T[mode].accent, spS) : '') + '</div>' +
    (marked ? RNRUN(hash(full), ['t'], { type: 'highlight', animate: false, color: '#' + C.yellow, padding: 0 }) : '');
  return { html, x, y, w, h, name: 'Title: ' + full, alt: full + (subtitle ? '. ' + subtitle : ''), title: full };
}
// A few words in the heavy font as one picture, with or without the marker behind them. (x, y) is the top left; cx centres it.
function wordmark(str, x, y, size, o = {}) {
  const font = o.font || F.black, sp = o.spacing != null ? o.spacing : -size / 50, ww = width(str, font, size, sp), pad = Math.round(size * 0.24), w = Math.ceil(ww + pad * 2), h = Math.round(size * 1.3);
  const html = `<div style="position:relative;width:${w}px;height:${h}px">` + (o.marker === false ? '' : `<div id="t" style="position:absolute;left:${pad - size * 0.12}px;top:${h / 2 - size * 0.46}px;width:${ww + size * 0.24}px;height:${size * 0.94}px"></div>`) +
    cssText(str, pad, h / 2 - size * 0.5, size, font, o.color || C.navy, sp) + '</div>' + (o.marker === false ? '' : RNRUN(hash(str), ['t'], { type: 'highlight', animate: false, color: '#' + (o.stroke || C.yellow), padding: 0 }));
  return { html, x: Math.round(o.cx != null ? o.cx - w / 2 : x - pad), y: Math.round(y), w, h, name: 'Words: ' + str, alt: str };
}
// A straight line, as a thin rectangle.
const rule = (x, y, w, color = C.navy, t = 5) => ({ rect: true, x, y, w, h: t, fill: color, name: 'Line' });
// A place for one of the team's photos: one picture, so in Canva a photo is dropped straight onto it and in PowerPoint it is
// right-click, Change Picture. `say` tells the team what to photograph.
function spot(say, x, y, w, h, o = {}) {
  const k = Math.min(1, w / 460, h / 300), px = Math.round(118 * k);
  const cam = sticker('camera', 0, 0, px, { edge: false }).art.replace('<svg ', `<svg width="${Math.round(px * 1.14)}" height="${Math.round(px * 1.14)}" style="display:block" `);
  return Object.assign({ x, y, w, h, name: 'PHOTO: ' + say, alt: 'Your photo: ' + say,
    html: `<div style="width:${w}px;height:${h}px;box-sizing:border-box;background:#DCE8FF;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;color:#13294B">${cam}<div style="font:${Math.round(34 * k)}px/1.1 '${F.black}';margin-top:${Math.round(2 * k)}px">Drop your photo here</div><div style="font:${Math.round(26 * k + 1)}px/1.24 '${F.medium}';margin-top:${Math.round(8 * k)}px;padding:0 ${Math.round(26 * k)}px">${say}</div></div>` }, o.rot ? { rot: o.rot } : {});
}
// An instant photo: a white card, the photo, a caption under it, a pin through the top.
function polaroid(say, caption, x, y, w, h, o = {}) {
  const m = 18, foot = 82, rot = o.rot || 0, r = rot * Math.PI / 180, cx = x + w / 2, cy = y + h / 2;
  const at = (px, py, pw, ph) => { const dx = px + pw / 2 - cx, dy = py + ph / 2 - cy; return { x: Math.round(cx + dx * Math.cos(r) - dy * Math.sin(r) - pw / 2), y: Math.round(cy + dx * Math.sin(r) + dy * Math.cos(r) - ph / 2), w: pw, h: ph, rot }; };
  const cap = at(x + m, y + h - foot, w - m * 2, foot);
  return [
    Object.assign({ rect: true, fill: o.back || C.blue, radius: 10, name: 'Photo card, behind' }, at(x + 14, y + 14, w, h)),
    Object.assign({ rect: true, fill: 'FFFFFF', radius: 10, name: 'Photo card' }, at(x, y, w, h)),
    Object.assign(spot(say, 0, 0, w - m * 2, h - m - foot), at(x + m, y + m, w - m * 2, h - m - foot)),
    Object.assign(text(caption, 0, 0, 0, 0, { size: o.capSize || 31, font: F.title, color: C.navy, align: 'center', valign: 'middle', lineH: 1.05, name: 'Photo caption' }), cap),
    o.pin === false ? null : sticker('pushpin', Math.round(cx + (h / 2) * Math.sin(r) - 46), Math.round(cy - (h / 2) * Math.cos(r) - 56), 92, { rot: rot * 2, name: 'Pin' })
  ];
}
// The tag that says a slide still holds made-up numbers. It sits on the strip, in the same place on every slide. One picture: one thing to delete.
const tag = (t = 'Sample numbers: put in yours') => { const w = Math.round(width(t, F.title, 25) + 44), h = 42; return { name: 'SAMPLE tag (delete me)', alt: t, x: W - 28 - w, y: GY + 11, w, h,
  html: `<div style="width:${w}px;height:${h}px;box-sizing:border-box;background:#${C.yellow};border-radius:8px;color:#${C.navy};font:25px/42px '${F.title}';text-align:center;white-space:nowrap">${t}</div>` }; };
// A speech bubble as one picture: white, navy outline, a tail on the left ('left'), or under it ('down'). The words go on top as real text.
function bubble(x, y, w, h, o = {}) {
  const t = o.tail || 'left', L0 = t === 'left' ? 46 : 0, D = t === 'down' ? 44 : 0, r = 26, lw = 5, k = lw / 2, ty = o.at != null ? o.at : h * 0.42, tx = o.at != null ? o.at : w * 0.2;
  const X0 = L0 + k, Y0 = k, X1 = L0 + w - k, Y1 = h - k;
  let d = `M${X0 + r} ${Y0}H${X1 - r}Q${X1} ${Y0} ${X1} ${Y0 + r}V${Y1 - r}Q${X1} ${Y1} ${X1 - r} ${Y1}`;
  d += t === 'down' ? `H${tx + 56}L${tx + 4} ${Y1 + D - 6}L${tx + 12} ${Y1}` : '';
  d += `H${X0 + r}Q${X0} ${Y1} ${X0} ${Y1 - r}`;
  d += t === 'left' ? `V${ty + 30}L${k + 4} ${ty + 34}L${X0} ${ty - 14}` : '';
  d += `V${Y0 + r}Q${X0} ${Y0} ${X0 + r} ${Y0}Z`;
  return { art: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w + L0} ${h + D}"><path d="${d}" fill="#${o.fill || 'FFFFFF'}" stroke="#${o.line || C.navy}" stroke-width="${lw}" stroke-linejoin="round"/></svg>`, x: Math.round(x - L0), y: Math.round(y), w: w + L0, h: h + D, name: o.name || 'Speech bubble', alt: 'Speech bubble' };
}
// A sheet of paper pinned up a little crooked: a flat block behind it, the sheet, and a pin (or a clip).
function paper(x, y, w, h, o = {}) {
  const rot = o.rot || 0, r = rot * Math.PI / 180, cx = x + w / 2, cy = y + h / 2, ps = o.pinSize || 92;
  return [
    o.behind === false ? null : Object.assign({ rect: true, x: x + 14, y: y + 14, w, h, fill: o.behind || C.blue, radius: 8, name: 'Paper, behind' }, rot ? { rot } : {}),
    Object.assign({ rect: true, x, y, w, h, fill: o.fill || 'FFFFFF', radius: 8, name: 'Paper' }, rot ? { rot } : {}),
    o.pin === false ? null : sticker(o.pin || 'pushpin', Math.round(cx + (o.pinDx || 0) + (h / 2) * Math.sin(r) - ps / 2), Math.round(cy - (h / 2) * Math.cos(r) - ps * (o.pinUp != null ? o.pinUp : 0.62)), ps, { rot: rot * 2 + (o.pinRot || 0), name: 'Pin' })
  ];
}

// Chart looks shared by every chart: Figtree, navy words, a quiet grid.
const chartLook = (o = {}) => Object.assign({ catAxisLabelFontFace: F.body, valAxisLabelFontFace: F.body, dataLabelFontFace: F.head, legendFontFace: F.body, titleFontFace: F.head,
  catAxisLabelColor: C.navy, valAxisLabelColor: '4A5B78', catAxisLabelFontSize: 16, valAxisLabelFontSize: 13, dataLabelFontSize: 18, dataLabelColor: C.navy,
  valGridLine: { color: 'E3EAF5', size: 1 }, catGridLine: { style: 'none' }, showLegend: false, showValue: true, valAxisLineShow: false, catAxisLineShow: false }, o);

module.exports = { cssText, RNRUN, hash, heading, wordmark, rule, spot, polaroid, tag, bubble, paper, L, C, F, T, W, H, GY, GROUND, MEDIA, b64, text, width, mark, hl, title, sub, head, sticker, place, doodle, swoop, NAMES, ground, sky, scene, box, block, frame, photo, list, tab, sample, arrow, logo, logoMark, chartLook };
