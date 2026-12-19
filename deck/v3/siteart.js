/* SparkWrist deck v3: the shared kit. The ONLY shared drawing code; slides must not import draw.js.
 *
 * Three kinds of picture go on a slide, and nothing else:
 *   1. The website's own art (art/<name>.svg), through art() / artItem() / sparky().
 *   2. Real screenshots of the website (media/site/*.png), cropped with crop(), shown big in browser() or phone().
 *   3. Crisp, flat scenery and marks made here: desk(), sun(), moon(), cloud(), pills(), twinkle(), star(), check(),
 *      arrow(), bracket(), speechBubble(), browserFrame(), phoneFrame().
 *
 * Everything is in slide px on the 1920 x 1080 canvas. Functions that make an "item" return an object you can put
 * straight into a slide's items list: { art, x, y, w, h, name } (or { img, ... }). Functions ending in Svg or Frame
 * return { art, w, h, ... } that you place yourself with { ...thing, x, y, name }.
 * The look: flat fills, navy #13294B outlines (about 6 px), rounded joins and caps. No roughness, no hatching,
 * no gradients, no shadows. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const L = require('./lib.js');
const { C, F } = L;

const HEX = {
  blue: '#2F6FEB', blueDark: '#2459C4', navy: '#13294B', navyDeep: '#0F2140', yellow: '#FFD23F', yellowDark: '#D9A300',
  coral: '#FF6B57', sky: '#EAF2FF', skyMid: '#BFD6FF', white: '#FFFFFF', pill: '#4C8DFF'
};
const NAVY = HEX.navy;
const INK_W = 6;                                   // the outline width, in px on the slide
const hex = (c) => (c == null ? c : (c[0] === '#' ? c : '#' + c));
const r1 = (v) => Math.round(v * 10) / 10;

/* ---------- type scale (px on the 1920 canvas; pt = px / 2) ---------- */
const SIZE = {
  title: 120,        // slide titles 104 to 130; one line where possible
  title2: 108,       // a two-line title: 110 at most
  subline: 42,       // the coloured line under a title: 38 to 46
  statement: 170,    // cover WORKSHOPS and statement lines (NOT EVEN CLOSE., 192 CANS): 150 to 180
  big: 150,          // big numbers (37%, 60, 180, 4.8, chart callouts): 120 to 170
  body: 34,          // body text, bullets, labels: 30 to 36
  small: 26,         // captions, sources, chart labels: 24 to 28, never below 24
  chartLabel: 24     // chart data labels: 22 to 26 (pptx size in pt is half: 12)
};

/* =========================================================================================================
 * 1. THE SITE'S ART
 * ========================================================================================================= */
const ART_DIR = path.join(__dirname, 'art');
const TRIM = JSON.parse(fs.readFileSync(path.join(ART_DIR, 'trim.json'), 'utf8'));   // tight boxes, viewBox units
const BANNED_ART = ['v1-01', 'home-02'];   // people the students said look AI-made: never on a slide
const SPARKY = ['home-04', 'learn-02', 'learn-04', 'food-03', 'parents-03'];          // all the same Sparky drawing
const cache = {};
function source(name) {
  if (BANNED_ART.includes(name)) throw new Error(`art ${name} shows people; the deck uses no people art (only Sparky).`);
  if (!cache[name]) {
    const f = path.join(ART_DIR, name + '.svg');
    if (!fs.existsSync(f)) throw new Error(`no art called ${name} (see art/index.json)`);
    cache[name] = fs.readFileSync(f, 'utf8');
  }
  return cache[name];
}
const rgbOf = (h) => { const n = parseInt(hex(h).slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
// every way a colour is written in the site's SVGs: #2F6FEB, #2f6feb, rgb(47, 111, 235), rgb(47,111,235)
function colourPattern(h) {
  const [r, g, b] = rgbOf(h);
  return new RegExp(`(${hex(h).slice(1)}|rgb\\(\\s*${r}\\s*,\\s*${g}\\s*,\\s*${b}\\s*\\))`.replace(/^\(/, '(#'), 'gi');
}

/* The box (viewBox units) an art() call will use: opts.crop, else the tight box if opts.trim, else the file's viewBox. */
function artBox(name, opts = {}) {
  const t = TRIM[name];
  if (!t) throw new Error(`no art called ${name}`);
  if (opts.crop) return opts.crop.slice();
  if (opts.trim) { const p = opts.trim === true ? 2 : opts.trim; const [x, y, w, h] = t.trim; return [x - p, y - p, w + 2 * p, h + 2 * p]; }
  return t.viewBox.slice();
}

/* art(name, opts) -> SVG string for an { art } item. The item's w:h should match artBox(name, opts) (use artItem to
 * get that for free).
 *   crop:  [x, y, w, h]  a new viewBox in the drawing's own units (show part of it)
 *   trim:  true | pad    use the tight box around what is drawn (+ pad units; true = 2)
 *   swap:  { '#FFD23F': '#FF6B57', ... }   recolour fills AND strokes (every way the colour is written)
 *   fill:  { from: to }  recolour fills only;  ink: '#EAF2FF'  recolour the navy OUTLINES only (strokes), e.g. at night
 *   sw:    1.4           multiply every stroke width (thicker or thinner outlines)
 *   flip:  true          mirror left to right
 *   edit:  (svg) => svg  any other change, on the string */
function art(name, opts = {}) {
  let s = source(name).trim();
  const [vx, vy, vw, vh] = artBox(name, opts);
  // the root tag: keep the namespace, drop its size, class and aria so the item decides the size
  s = s.replace(/^<svg[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r1(vx)} ${r1(vy)} ${r1(vw)} ${r1(vh)}" preserveAspectRatio="xMidYMid meet" fill="none" stroke="none" stroke-linecap="round" stroke-linejoin="round">`);
  if (opts.swap) for (const [a, b] of Object.entries(opts.swap)) s = s.replace(colourPattern(a), hex(b));
  if (opts.fill) for (const [a, b] of Object.entries(opts.fill)) {
    const re = colourPattern(a);
    s = s.replace(/fill="([^"]*)"/g, (m, v) => `fill="${v.replace(re, hex(b))}"`);
  }
  if (opts.ink) { const re = colourPattern(NAVY); s = s.replace(/stroke="([^"]*)"/g, (m, v) => `stroke="${v.replace(re, hex(opts.ink))}"`); }
  if (opts.sw) s = s.replace(/stroke-width="([\d.]+)(px)?"/g, (m, v) => `stroke-width="${r1(Number(v) * opts.sw)}"`);
  if (opts.flip) s = s.replace(/^(<svg[^>]*>)([\s\S]*)(<\/svg>\s*)$/, (m, a, body, z) => `${a}<g transform="translate(${r1(2 * vx + vw)} 0) scale(-1 1)">${body}</g>${z}`);
  if (opts.edit) s = opts.edit(s);
  return s.trim();
}

/* artItem(name, place, opts) -> a ready item { art, x, y, w, h, name }.
 *   place: { x, y, w } or { x, y, h } (the other side follows the drawing's proportions), or both w and h.
 *          Use bottom instead of y to stand it on something: { x: 1300, bottom: STAND, h: 560 }.
 *          Use cx instead of x to centre it on an x.
 *   opts: as art(), plus outline: px  -> scale the strokes so the drawing's usual navy outline is that many px on the
 *         slide (the site art's outlines grow with its size: Sparky at 600 px tall has 17 px outlines; outline: 10
 *         keeps big art in step with the desk and the kit). Its name defaults to the art's label. */
function artItem(name, place, opts = {}) {
  const [, , vw, vh] = artBox(name, opts);
  let { w, h } = place;
  if (w == null && h == null) throw new Error('artItem needs w or h');
  if (w == null) w = h * vw / vh;
  if (h == null) h = w * vh / vw;
  if (opts.outline) opts = Object.assign({}, opts, { sw: opts.outline / (mainStroke(name) * w / vw) });
  const x = place.cx != null ? place.cx - w / 2 : place.x;
  const y = place.bottom != null ? place.bottom - h : place.y;
  return { art: art(name, opts), x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), name: place.name || opts.name || labelOf(name), alt: place.alt };
}
/* the drawing's usual navy outline width, in its own units (the most common one) */
function mainStroke(name) {
  const n = {};
  for (const m of source(name).matchAll(/stroke="(#13294B|rgb\(19, ?41, ?75\))"[^>]*?stroke-width="([\d.]+)/gi)) n[m[2]] = (n[m[2]] || 0) + 1;
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
  return best ? Number(best[0]) : 5;
}
let INDEX;
function labelOf(name) {
  INDEX = INDEX || JSON.parse(fs.readFileSync(path.join(ART_DIR, 'index.json'), 'utf8'));
  const e = INDEX.find((a) => a.name === name);
  return (e && e.label && e.label.length > 4 ? e.label : 'Site art ' + name).slice(0, 80);
}

/* Sparky the robot, trimmed tight so bottom: puts his feet exactly on a line. He waves with the hand on our right;
 * flip: true puts the waving hand on our left. Outlines are kept at 9 px at most however big he is (outline: n
 * to set them).
 * sparky({ x, bottom: STAND, h: 560 }) */
function sparky(place, opts = {}) {
  const [, , vw, vh] = artBox('learn-02', { trim: 1 });
  const scale = place.w ? place.w / vw : place.h / vh;              // slide px per drawing unit
  const outline = opts.outline || Math.min(9, mainStroke('learn-02') * scale);   // thin big ones, never thicken small ones
  return Object.assign(artItem('learn-02', place, Object.assign({ trim: 1 }, opts, { outline })), { name: place.name || 'Sparky the robot (site art)' });
}

/* =========================================================================================================
 * 2. SCREENSHOTS
 * ========================================================================================================= */
const MEDIA = path.join(__dirname, 'media');
const SITE = path.join(MEDIA, 'site');
const CROPS = path.join(MEDIA, 'crops');

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.toString('ascii', 1, 4) !== 'PNG') throw new Error(file + ' is not a PNG');
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}
function resolveShot(src) {
  const f = path.isAbsolute(src) ? src : (fs.existsSync(path.join(SITE, src)) ? path.join(SITE, src) : (fs.existsSync(path.join(SITE, src + '.png')) ? path.join(SITE, src + '.png') : path.join(MEDIA, src)));
  if (/hub-class/.test(f)) throw new Error('hub-class.png shows the real class code: never use it.');
  if (!fs.existsSync(f)) throw new Error('no screenshot ' + src);
  return f;
}

/* shot('home') -> { path, w, h } for a whole screenshot in media/site (or media/). */
function shot(src) { const f = resolveShot(src); return Object.assign({ path: f }, pngSize(f)); }

/* crop(src, box, name, opts) -> { path, w, h }: writes media/crops/<name>.png and returns it.
 *   src:  'app-playground' (media/site/<src>.png), 'shot-editor.png' (media/), or an absolute path
 *   box:  [x, y, w, h] in the screenshot's own pixels (the site shots are 2x: 2880 x 1800 for a 1440 wide page)
 *   opts.width: scale the crop to this many px wide (default: keep, but never wider than 2600)
 *   opts.cut:   [[y0, y1], ...] take these rows (source pixels, inside the box) out, to drop an empty middle
 *               (e.g. the blank lines of the code editor) so what matters can be shown bigger
 *   opts.blank: [[x, y, w, h, '#FFFFFF'], ...] paint over a part first (source pixels), ONLY to hide a demo name
 *               such as Nova7; never to change what the site shows. */
function crop(src, box, name, opts = {}) {
  const file = resolveShot(src);
  fs.mkdirSync(CROPS, { recursive: true });
  const out = path.join(CROPS, name.replace(/\.png$/, '') + '.png');
  const key = crypto.createHash('md5').update(JSON.stringify([file, fs.statSync(file).mtimeMs, box, opts.width || 0, opts.blank || [], opts.cut || []])).digest('hex');
  const stamp = out + '.key';
  if (!(fs.existsSync(out) && fs.existsSync(stamp) && fs.readFileSync(stamp, 'utf8') === key)) {
    const tmp = out + '.' + process.pid + '.tmp.png';
    execFileSync('python3', ['-I', '-c', `
import sys, json
from PIL import Image, ImageDraw
src, out, box, width, blank = sys.argv[1], sys.argv[2], json.loads(sys.argv[3]), int(sys.argv[4]), json.loads(sys.argv[5])
im = Image.open(src).convert('RGB')
d = ImageDraw.Draw(im)
for b in blank:
    d.rectangle([b[0], b[1], b[0] + b[2] - 1, b[1] + b[3] - 1], fill=b[4])
x, y, w, h = box
cut = sorted(json.loads(sys.argv[6]))
keep, top = [], y
for c0, c1 in cut:
    keep.append((top, c0)); top = c1
keep.append((top, y + h))
parts = [im.crop((x, a, x + w, b)) for a, b in keep if b > a]
im = Image.new('RGB', (w, sum(p.height for p in parts)))
yy = 0
for p in parts:
    im.paste(p, (0, yy)); yy += p.height
if not width and im.width > 2600: width = 2600
if width and width != im.width:
    im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
im.save(out, optimize=True)
`, file, tmp, JSON.stringify(box), String(opts.width || 0), JSON.stringify(opts.blank || []), JSON.stringify(opts.cut || [])]);
    fs.renameSync(tmp, out);
    fs.writeFileSync(stamp, key);
  }
  return Object.assign({ path: out }, pngSize(out));
}

/* =========================================================================================================
 * 3. SCENERY AND MARKS (crisp, flat, the site's look)
 * ========================================================================================================= */
const svgWrap = (w, h, body, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb || `0 0 ${r1(w)} ${r1(h)}`}" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const place = (thing, x, y, name) => Object.assign({}, thing, { x: Math.round(x), y: Math.round(y), name });

/* ---------- THE DESK: the ground on every slide ----------
 * Two classroom desks pushed together, seen from the front: yellow top, dark-yellow front edge, navy outline,
 * navy legs. Its left end is at x 176 (with the end's slant and two legs, so it reads as a desk); it runs off the
 * right edge. Put it in exactly like this on every slide, after the things that stand behind it:
 *     desk()                      day and sunset (navy legs)
 *     desk({ night: true })       night slides: blue legs so they show on navy
 * Geometry (slide px): top surface from y 940 (back edge) to y 980 (front edge); front edge face 980 to 1012;
 * legs from 1012 down off the slide. STAND = 970: put the bottom of anything standing on the desk there
 * (y = STAND - h, or artItem(..., { bottom: STAND })). Things standing on the desk go AFTER desk() in items and
 * cover its back edge. Things behind the desk (a big screen, a chart) go BEFORE it with their bottom between y 950 and 975. */
const DESK = { x: 0, y: 930, w: 1920, h: 150 };
const DESK_TOP = { back: 940, front: 980, face: 1012, left: 176 };
const STAND = 970;
function desk(opts = {}) {
  const Y = (v) => v - DESK.y;                                  // slide y -> local y
  const legs = hex(opts.legs || (opts.night ? HEX.blue : NAVY));
  const ink = hex(opts.ink || NAVY);
  const top = hex(opts.top || HEX.yellow), face = hex(opts.face || HEX.yellowDark);
  const L0 = DESK_TOP.left, BK = Y(DESK_TOP.back), FR = Y(DESK_TOP.front), FC = Y(DESK_TOP.face);
  const leg = (x, w, y1, foot) => `<rect x="${x}" y="${FC - 4}" width="${w}" height="${y1 - FC + 4}" rx="${foot ? w / 2 : 0}" fill="${legs}" stroke="${ink}" stroke-width="${INK_W}"/>`;
  let b = '';
  // back legs (further away, so their feet are higher), then front legs
  b += leg(L0 + 64, 20, Y(1058), true) + leg(1118, 20, Y(1058), true) + leg(1868, 20, Y(1058), true);
  b += leg(L0 + 20, 30, 200) + leg(1020, 30, 200) + leg(1068, 30, 200);
  // the front edge (a face with rounded lower-left corner) and the top surface (slanted at the end)
  b += `<path d="M ${L0} ${FR} H 1960 V ${FC} H ${L0 + 10} Q ${L0} ${FC} ${L0} ${FC - 10} Z" fill="${face}" stroke="${ink}" stroke-width="${INK_W}"/>`;
  b += `<path d="M ${L0} ${FR} L ${L0 + 40} ${BK} H 1960 V ${FR} Z" fill="${top}" stroke="${ink}" stroke-width="${INK_W}"/>`;
  // where the two desks meet
  b += `<path d="M 1058 ${BK} L 1056 ${FR} V ${FC}" stroke="${ink}" stroke-width="${INK_W - 1}"/>`;
  return { art: svgWrap(DESK.w, DESK.h, b), x: DESK.x, y: DESK.y, w: DESK.w, h: DESK.h, name: 'Desk (ground)' };
}

/* ---------- sun ----------
 * sunSvg(d, opts) -> { art, w, h } (w = h = d, rays included). sun({ x, y, d, ... }) -> item.
 *   rays: 0 (default, a plain disc like the site) or a number of short rays; outline: true (navy, default) | false */
function sunSvg(d, opts = {}) {
  const rays = opts.rays || 0, sw = opts.outline === false ? 0 : (opts.sw || INK_W);
  const c = d / 2, R = rays ? d * 0.34 : c - sw / 2 - 1;
  const fill = hex(opts.fill || HEX.yellow), ink = hex(opts.ink || NAVY);
  let b = '';
  for (let i = 0; i < rays; i++) {
    const a = (i / rays) * 360 + (opts.turn || 0);
    const len = d * 0.1, wd = d * 0.055;
    b += `<rect x="${r1(c - wd / 2)}" y="${r1(c - R - len - d * 0.05)}" width="${r1(wd)}" height="${r1(len)}" rx="${r1(wd / 2)}" fill="${fill}" ${sw ? `stroke="${ink}" stroke-width="${sw}"` : ''} transform="rotate(${r1(a)} ${r1(c)} ${r1(c)})"/>`;
  }
  b += `<circle cx="${r1(c)}" cy="${r1(c)}" r="${r1(R)}" fill="${fill}" ${sw ? `stroke="${ink}" stroke-width="${sw}"` : ''}/>`;
  return { art: svgWrap(d, d, b), w: Math.round(d), h: Math.round(d) };
}
const sun = (o) => place(sunSvg(o.d, o), o.x, o.y, o.name || 'Sun');

/* ---------- moon: a crescent ----------
 * moonSvg(d, opts) -> { art, w, h }; moon({ x, y, d, fill, outline, phase }) -> item.
 * fill yellow by default; outline false by default (at night a navy outline would vanish); phase 0.3 to 0.7 (thinner as it grows). */
function moonSvg(d, opts = {}) {
  const sw = opts.outline ? (opts.sw || INK_W) : 0;
  const R = d / 2 - sw / 2 - 1, c = d / 2;
  const ph = opts.phase || 0.5;
  // inner circle: same size, moved up-right; the crescent is the outer circle minus it
  const dx = R * ph * 1.1, dy = -R * ph * 0.7, r = R * 0.92;
  const D = Math.hypot(dx, dy);
  const a = (R * R - r * r + D * D) / (2 * D), hh = Math.sqrt(Math.max(R * R - a * a, 0));
  const mx = c + a * dx / D, my = c + a * dy / D;
  const p1 = [mx + hh * dy / D, my - hh * dx / D], p2 = [mx - hh * dy / D, my + hh * dx / D];
  const P = (p) => `${r1(p[0])} ${r1(p[1])}`;
  const dpath = `M ${P(p1)} A ${r1(R)} ${r1(R)} 0 1 0 ${P(p2)} A ${r1(r)} ${r1(r)} 0 0 1 ${P(p1)} Z`;
  const b = `<path d="${dpath}" fill="${hex(opts.fill || HEX.yellow)}" ${sw ? `stroke="${hex(opts.ink || NAVY)}" stroke-width="${sw}"` : ''}/>`;
  return { art: svgWrap(d, d, b), w: Math.round(d), h: Math.round(d) };
}
const moon = (o) => place(moonSvg(o.d, o), o.x, o.y, o.name || 'Moon');

/* ---------- clouds ----------
 * cloudSvg(w, opts) -> { art, w, h } with h = w / 2: a rounded puffy cloud, white with a navy outline (the site's
 *   way of drawing things). opts: fill, ink, outline (false = no outline, e.g. a pale cloud at sunset), flip.
 * cloud({ x, y, w, ... }) -> item.
 * pillsSvg(w, opts) / pills({ x, y, w, fill, n }) -> the site's floating "pill" clouds: 2 or 3 rounded bars, flat,
 *   no outline (#BFD6FF by day; white at sunset; #2459C4 at night). */
function cloudSvg(w, opts = {}) {
  const h = w / 2, k = w / 200, sw = opts.outline === false ? 0 : (opts.sw || INK_W);
  const shapes = [
    `<rect x="${16 * k}" y="${52 * k}" width="${168 * k}" height="${40 * k}" rx="${20 * k}"/>`,
    `<circle cx="${62 * k}" cy="${58 * k}" r="${28 * k}"/>`,
    `<circle cx="${106 * k}" cy="${46 * k}" r="${36 * k}"/>`,
    `<circle cx="${148 * k}" cy="${62 * k}" r="${24 * k}"/>`
  ].join('');
  // outline trick: every shape stroked twice as thick underneath, then every shape filled on top -> one outline round the union
  let b = sw ? `<g stroke="${hex(opts.ink || NAVY)}" stroke-width="${sw * 2}" fill="${hex(opts.ink || NAVY)}">${shapes}</g>` : '';
  b += `<g fill="${hex(opts.fill || HEX.white)}">${shapes}</g>`;
  if (opts.flip) b = `<g transform="translate(${w} 0) scale(-1 1)">${b}</g>`;
  return { art: svgWrap(w, h, b, `${-sw} ${-sw} ${r1(w + 2 * sw)} ${r1(h + 2 * sw)}`), w: Math.round(w + 2 * sw), h: Math.round(h + 2 * sw) };
}
const cloud = (o) => place(cloudSvg(o.w, o), o.x, o.y, o.name || 'Cloud');
function pillsSvg(w, opts = {}) {
  const n = opts.n || 2, k = w / 150, ph = 28 * k;
  const fill = hex(opts.fill || HEX.skyMid);
  const rows = [[0, 0, 88], [56, 50, 62], [18, 100, 74]].slice(0, n);
  const b = rows.map(([x, y, len]) => `<rect x="${r1(x * k)}" y="${r1(y * k)}" width="${r1(len * k)}" height="${r1(ph)}" rx="${r1(ph / 2)}" fill="${fill}"/>`).join('');
  const h = (n === 1 ? 28 : n === 2 ? 78 : 128) * k;
  return { art: svgWrap(w, h, b), w: Math.round(w), h: Math.round(h) };
}
const pills = (o) => place(pillsSvg(o.w, o), o.x, o.y, o.name || 'Clouds');

/* ---------- twinkle: a simple 4-point star for night skies ----------
 * twinkleSvg(d, { fill, outline }) / twinkle({ x, y, d }) */
function twinkleSvg(d, opts = {}) {
  const sw = opts.outline ? (opts.sw || INK_W * 0.7) : 0, p = sw / 2 + 1, s = d - 2 * p, c = d / 2, q = s * 0.09;
  const b = `<path d="M ${c} ${p} Q ${c + q} ${c - q} ${d - p} ${c} Q ${c + q} ${c + q} ${c} ${d - p} Q ${c - q} ${c + q} ${p} ${c} Q ${c - q} ${c - q} ${c} ${p} Z" fill="${hex(opts.fill || HEX.yellow)}" ${sw ? `stroke="${hex(opts.ink || NAVY)}" stroke-width="${sw}"` : ''}/>`;
  return { art: svgWrap(d, d, b), w: Math.round(d), h: Math.round(d) };
}
const twinkle = (o) => place(twinkleSvg(o.d, o), o.x, o.y, o.name || 'Twinkle');

/* ---------- bullets: star and check (the only bullets) ----------
 * starSvg(d, { fill, ink }) -> 5-point star, yellow with a navy outline.  checkSvg(d, { color }) -> a fat check mark.
 * star({ x, y, d }) / check({ x, y, d }) -> items. Size them about 0.9 x the text size; top them about 0.08 x size
 * below the text box top. */
function starSvg(d, opts = {}) {
  const sw = opts.outline === false ? 0 : (opts.sw || Math.max(3, d * 0.09)), c = d / 2, R = c - sw / 2 - 0.5, r = R * 0.48;
  let pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; pts.push(`${r1(c + rr * Math.cos(a))},${r1(c + 0.06 * R + rr * Math.sin(a))}`); }
  const b = `<polygon points="${pts.join(' ')}" fill="${hex(opts.fill || HEX.yellow)}" ${sw ? `stroke="${hex(opts.ink || NAVY)}" stroke-width="${r1(sw)}"` : ''}/>`;
  return { art: svgWrap(d, d, b), w: Math.round(d), h: Math.round(d) };
}
const star = (o) => place(starSvg(o.d, o), o.x, o.y, o.name || 'Star bullet');
function checkSvg(d, opts = {}) {
  const sw = opts.sw || d * 0.2, p = sw / 2 + 1;
  const b = `<path d="M ${r1(p)} ${r1(d * 0.55)} L ${r1(d * 0.38)} ${r1(d - p - d * 0.06)} L ${r1(d - p)} ${r1(p + d * 0.06)}" stroke="${hex(opts.color || NAVY)}" stroke-width="${r1(sw)}"/>`;
  return { art: svgWrap(d, d, b), w: Math.round(d), h: Math.round(d) };
}
const check = (o) => place(checkSvg(o.d, o), o.x, o.y, o.name || 'Check bullet');

/* ---------- arrow ----------
 * arrow(points, opts) -> item. points are SLIDE px, [[x, y], ...]: 2 points = straight, 3 to 5 = a smooth curve
 * through them. The head is at the last point. opts: color (default navy), sw (default 8), head (length, default 28),
 * name. Start just clear of the note's text; stop the head 12 to 20 px short of what it points at. */
function arrow(points, opts = {}) {
  const sw = opts.sw || 8, head = opts.head || 28, col = hex(opts.color || NAVY);
  const pad = head + sw;
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, x1 = Math.max(...xs) + pad, y1 = Math.max(...ys) + pad;
  const P = points.map(([x, y]) => [x - x0, y - y0]);
  let d = `M ${r1(P[0][0])} ${r1(P[0][1])}`;
  let tan;
  if (P.length === 2) { d += ` L ${r1(P[1][0])} ${r1(P[1][1])}`; tan = [P[1][0] - P[0][0], P[1][1] - P[0][1]]; }
  else {
    // Catmull-Rom through the points, as cubic Beziers
    for (let i = 0; i < P.length - 1; i++) {
      const p0 = P[i - 1] || P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C ${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
      if (i === P.length - 2) tan = [p2[0] - c2[0], p2[1] - c2[1]];
    }
  }
  const e = P[P.length - 1], len = Math.hypot(tan[0], tan[1]) || 1, u = [tan[0] / len, tan[1] / len];
  const ang = 0.5;   // half-angle of the head, radians
  const rot = (v, a) => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
  const back = [-u[0] * head, -u[1] * head], h1 = rot(back, ang), h2 = rot(back, -ang);
  const hd = `M ${r1(e[0] + h1[0])} ${r1(e[1] + h1[1])} L ${r1(e[0])} ${r1(e[1])} L ${r1(e[0] + h2[0])} ${r1(e[1] + h2[1])}`;
  const b = `<path d="${d}" stroke="${col}" stroke-width="${sw}"/><path d="${hd}" stroke="${col}" stroke-width="${sw}"/>`;
  return { art: svgWrap(x1 - x0, y1 - y0, b), x: Math.round(x0), y: Math.round(y0), w: Math.round(x1 - x0), h: Math.round(y1 - y0), name: opts.name || 'Arrow' };
}

/* ---------- bracket: a curly brace ----------
 * bracket({ x, y, len, point, depth, color, sw }) -> item. (x, y) is where the brace starts; it runs len px down
 * (point 'left' or 'right') or across (point 'up' or 'down'); its middle nub points the way 'point' says. */
function bracket(o) {
  const len = o.len, dp = o.depth || 30, sw = o.sw || 7, col = hex(o.color || NAVY), pt = o.point || 'right';
  const q = Math.min(dp, len / 6), half = dp / 2, pad = sw;
  // drawn vertical, nub to the right, in a (dp + 2pad) x (len + 2pad) box
  const p = `M ${pad} ${pad} Q ${pad + half} ${pad} ${pad + half} ${pad + q} L ${pad + half} ${pad + len / 2 - q} Q ${pad + half} ${pad + len / 2} ${pad + dp} ${pad + len / 2} Q ${pad + half} ${pad + len / 2} ${pad + half} ${pad + len / 2 + q} L ${pad + half} ${pad + len - q} Q ${pad + half} ${pad + len} ${pad} ${pad + len}`;
  const W = dp + 2 * pad, H = len + 2 * pad;
  let g = `<path d="${p}" stroke="${col}" stroke-width="${sw}"/>`, w = W, h = H;
  if (pt === 'left') g = `<g transform="translate(${W} 0) scale(-1 1)">${g}</g>`;
  if (pt === 'down') { g = `<g transform="translate(${H} 0) rotate(90)">${g}</g>`; w = H; h = W; }
  if (pt === 'up') { g = `<g transform="translate(0 ${W}) rotate(-90)">${g}</g>`; w = H; h = W; }
  const vertical = pt === 'left' || pt === 'right';
  return { art: svgWrap(w, h, g), x: Math.round(o.x - (vertical ? pad : 0) - (pt === 'left' ? dp : 0)), y: Math.round(o.y - (vertical ? 0 : pad) - (pt === 'up' ? dp : 0) - (vertical ? pad : 0)), w: Math.round(w), h: Math.round(h), name: o.name || 'Bracket' };
}

/* ---------- speech bubble ----------
 * speechBubble(w, h, tail) -> { art, w, h, body, tip }: a white rounded bubble with a navy outline in a w x h box.
 *   tail: { side: 'bottom' | 'top' | 'left' | 'right' (default bottom), at: 0..1 along that side (default 0.3),
 *           len: tail length px (default 0.22 x the box's depth that way), lean: px the tip leans sideways (default -20),
 *           base: width of the tail where it joins (default 56) }
 *   body: the bubble's rectangle inside the box; put the text in body inset by about 8% each way.
 *   tip:  where the tail ends, in the box. Place the bubble so the tip is close to the speaker.
 * Opts on tail: fill, ink, sw, r (corner radius, default 36). */
function speechBubble(w, h, tail = {}) {
  const side = tail.side || 'bottom', sw = tail.sw || INK_W, r = tail.r || 36, pad = sw / 2 + 1;
  const vertical = side === 'bottom' || side === 'top';
  const len = tail.len || (vertical ? h : w) * 0.22, base = tail.base || 56, lean = tail.lean != null ? tail.lean : -20, at = tail.at != null ? tail.at : 0.3;
  const body = { x: pad, y: pad, w: w - 2 * pad, h: h - 2 * pad };
  if (side === 'bottom') body.h -= len; if (side === 'top') { body.y += len; body.h -= len; }
  if (side === 'right') body.w -= len; if (side === 'left') { body.x += len; body.w -= len; }
  const X0 = body.x, Y0 = body.y, X1 = body.x + body.w, Y1 = body.y + body.h;
  let d = `M ${X0 + r} ${Y0}`, tip;
  // clockwise: top edge, right edge, bottom edge, left edge; the tail goes in on its side
  if (side === 'top') { const bx = X0 + body.w * at; tip = [bx + lean, Y0 - len]; d += ` H ${bx - base / 2} L ${tip[0]} ${tip[1]} L ${bx + base / 2} ${Y0}`; }
  d += ` H ${X1 - r} Q ${X1} ${Y0} ${X1} ${Y0 + r}`;
  if (side === 'right') { const by = Y0 + body.h * at; tip = [X1 + len, by + lean]; d += ` V ${by - base / 2} L ${tip[0]} ${tip[1]} L ${X1} ${by + base / 2}`; }
  d += ` V ${Y1 - r} Q ${X1} ${Y1} ${X1 - r} ${Y1}`;
  if (side === 'bottom') { const bx = X0 + body.w * at; tip = [bx + lean, Y1 + len]; d += ` H ${bx + base / 2} L ${tip[0]} ${tip[1]} L ${bx - base / 2} ${Y1}`; }
  d += ` H ${X0 + r} Q ${X0} ${Y1} ${X0} ${Y1 - r}`;
  if (side === 'left') { const by = Y0 + body.h * at; tip = [X0 - len, by + lean]; d += ` V ${by + base / 2} L ${tip[0]} ${tip[1]} L ${X0} ${by - base / 2}`; }
  d += ` V ${Y0 + r} Q ${X0} ${Y0} ${X0 + r} ${Y0} Z`;
  const b = `<path d="${d}" fill="${hex(tail.fill || HEX.white)}" stroke="${hex(tail.ink || NAVY)}" stroke-width="${sw}"/>`;
  return { art: svgWrap(w, h, b), w: Math.round(w), h: Math.round(h), body: { x: Math.round(body.x), y: Math.round(body.y), w: Math.round(body.w), h: Math.round(body.h) }, tip: tip.map(Math.round) };
}

/* ---------- browser window frame ----------
 * browserFrame(w, h, opts) -> { art, w, h, inner }: a navy window (rounded corners, a title bar with three dots and a
 *   short title, a navy border). Put the frame first in items, then the screenshot as an img at frame.x + inner.x,
 *   frame.y + inner.y, inner.w x inner.h.  opts: title ('sparkwrist.xyz'), bar (title bar height, 58), border (12),
 *   color (navy by day and at sunset; on a navy night slide use HEX.blue so it shows), r (corner radius, 22),
 *   titleSize (26, never below 24).
 * browser({ x, y, w, shot, title, name, alt }) -> { items: [frame, img], x, y, w, h, inner }: the same, with the
 *   height worked out from the screenshot's shape (shot = crop(...) or shot(...)), inner in SLIDE px.
 *   Spread it: items.push(...b.items). Give h instead of w to fit a height. */
function browserFrame(w, h, opts = {}) {
  const bar = opts.bar || 58, bd = opts.border != null ? opts.border : 12, r = opts.r || 22, col = hex(opts.color || NAVY);
  const ts = Math.max(24, opts.titleSize || 26);
  const title = opts.title == null ? 'sparkwrist.xyz' : opts.title;
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  let b = `<rect x="0" y="0" width="${w}" height="${h}" rx="${r}" fill="${col}"/>`;
  [HEX.coral, HEX.yellow, HEX.skyMid].forEach((c, i) => { b += `<circle cx="${bd + 22 + i * 32}" cy="${bar / 2}" r="9" fill="${c}"/>`; });
  if (title) b += `<text x="${bd + 22 + 3 * 32 + 14}" y="${bar / 2 + ts * 0.36}" font-family="Mona Sans" font-weight="700" font-size="${ts}" fill="${HEX.sky}">${esc(title)}</text>`;
  return { art: svgWrap(w, h, b), w: Math.round(w), h: Math.round(h), inner: { x: bd, y: bar, w: Math.round(w - 2 * bd), h: Math.round(h - bar - bd) } };
}
function browser(o) {
  const bar = o.bar || 58, bd = o.border != null ? o.border : 12;
  let w = o.w, h;
  if (w == null) { h = o.h; w = (h - bar - bd) * o.shot.w / o.shot.h + 2 * bd; }
  else h = (w - 2 * bd) * o.shot.h / o.shot.w + bar + bd;
  const fr = browserFrame(w, h, o);
  const inner = { x: Math.round(o.x + fr.inner.x), y: Math.round(o.y + fr.inner.y), w: fr.inner.w, h: fr.inner.h };
  const frame = place(fr, o.x, o.y, (o.name || 'Browser window') + ' frame');
  const img = { img: o.shot.path, ...inner, name: o.name || 'Screenshot', alt: o.alt || o.name || 'A screenshot of the SparkWrist website' };
  return { items: [frame, img], x: Math.round(o.x), y: Math.round(o.y), w: fr.w, h: fr.h, inner };
}

/* ---------- phone frame ----------
 * phoneFrame(w, h, opts) -> { art, w, h, inner }: a navy phone with rounded corners, a speaker slot and camera at the
 *   top and a home button at the bottom. Frame first, then the screenshot img in inner.
 * phone({ x, y, w, shot, name, alt }) -> { items, x, y, w, h, inner } (height from the screenshot's shape, or give h). */
const PHONE = { side: 0.055, top: 0.16, bottom: 0.2 };   // bezels as a share of the phone's width
function phoneFrame(w, h, opts = {}) {
  const col = hex(opts.color || NAVY), sd = w * PHONE.side, tp = w * PHONE.top, bt = w * PHONE.bottom, r = w * 0.13;
  let b = `<rect x="0" y="0" width="${r1(w)}" height="${r1(h)}" rx="${r1(r)}" fill="${col}"/>`;
  b += `<rect x="${r1(w * 0.36)}" y="${r1(tp * 0.42)}" width="${r1(w * 0.28)}" height="${r1(w * 0.035)}" rx="${r1(w * 0.0175)}" fill="${HEX.blueDark}"/>`;
  b += `<circle cx="${r1(w * 0.27)}" cy="${r1(tp * 0.42 + w * 0.0175)}" r="${r1(w * 0.022)}" fill="${HEX.blueDark}"/>`;
  b += `<circle cx="${r1(w / 2)}" cy="${r1(h - bt / 2)}" r="${r1(bt * 0.27)}" fill="none" stroke="${HEX.blueDark}" stroke-width="${r1(Math.max(4, w * 0.014))}"/>`;
  return { art: svgWrap(w, h, b), w: Math.round(w), h: Math.round(h), inner: { x: Math.round(sd), y: Math.round(tp), w: Math.round(w - 2 * sd), h: Math.round(h - tp - bt) } };
}
function phone(o) {
  let w = o.w, h;
  if (w == null) { h = o.h; w = (h) / ((1 - 2 * PHONE.side) * o.shot.h / o.shot.w + PHONE.top + PHONE.bottom); }
  h = w * (1 - 2 * PHONE.side) * o.shot.h / o.shot.w + w * (PHONE.top + PHONE.bottom);
  const fr = phoneFrame(w, h, o);
  const inner = { x: Math.round(o.x + fr.inner.x), y: Math.round(o.y + fr.inner.y), w: fr.inner.w, h: fr.inner.h };
  return { items: [place(fr, o.x, o.y, (o.name || 'Phone') + ' frame'), { img: o.shot.path, ...inner, name: o.name || 'Phone screenshot', alt: o.alt || o.name || 'The SparkWrist website on a phone' }], x: Math.round(o.x), y: Math.round(o.y), w: fr.w, h: fr.h, inner };
}

module.exports = {
  HEX, NAVY, INK_W, SIZE,
  // the site's art
  art, artItem, artBox, sparky, TRIM, SPARKY, BANNED_ART,
  // screenshots
  shot, crop, pngSize, SITE, CROPS,
  // ground and scenery
  DESK, DESK_TOP, STAND, desk,
  sunSvg, sun, moonSvg, moon, cloudSvg, cloud, pillsSvg, pills, twinkleSvg, twinkle,
  // marks
  starSvg, star, checkSvg, check, arrow, bracket, speechBubble,
  // frames
  browserFrame, browser, phoneFrame, phone, PHONE
};
