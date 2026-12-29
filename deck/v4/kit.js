/* The drawing kit for the fourth deck: the current site's look (Figtree, navy / blue / yellow / pale blue, rounded
 * panels, the dotted ink from the site's animated backgrounds) on the slide format FBLA winners use: the rubric's
 * own words as the title, centred at the top with one coloured line under it, one idea per slide, big numbers,
 * real photos and real screens, charts for money and attendance.
 *
 * Everything is placed on a 1920 x 1080 canvas (see lib.js). Text stays real text; charts stay real charts. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const L = require('./lib.js');
const { C, F } = L;

const ROOT = path.resolve(__dirname, '..', '..');
const MEDIA = path.join(__dirname, 'media');
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join(MEDIA, f)).toString('base64');
const GREY = '4A5B78', LINE = 'C9D6EA', MIST = 'C9D9F8';

// The site's own icons (js/sw-icons.js), drawn exactly as the site draws them.
const SWI = (() => { const ctx = { window: {} }; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/sw-icons.js'), 'utf8'), ctx); return ctx.window.SWI; })();
const icon = (name, x, y, size, color = C.blue) => ({ name: `Icon: ${name}`, x, y, w: size, h: size,
  art: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SWI[name]}</svg>` });

/* ---------- words ---------- */
// One or more runs: 'plain' or [['Event ', navy], ['Overview', blue]].
const runs = (t, color) => Array.isArray(t) ? t.map(([text, c, more]) => Object.assign({ text, color: c || color }, more || {})) : t;
const text = (t, x, y, w, h, o = {}) => Object.assign({ text: runs(t, o.color || C.navy), x, y, w, h, size: 36, font: F.body, color: C.navy, valign: 'top', lineH: 1.18 }, o);

// The title: the rubric's own words, centred at the top. The second part takes the site's blue.
const title = (a, b, o = {}) => text(b ? [[a + ' ', o.color || C.navy], [b, o.accent || C.blue]] : a, 80, 40, 1760, 130,
  Object.assign({ size: 108, font: F.title, align: 'center', valign: 'middle', spacing: -1.2, name: 'Title' }, o));
// The one coloured line under it: what this slide proves.
const sub = (t, o = {}) => text(t, 120, 172, 1680, 62, Object.assign({ size: 44, font: F.head, color: C.blue, align: 'center', valign: 'middle', name: 'Subtitle' }, o));
// A small heading over a block, and body words.
const label = (t, x, y, w, o = {}) => text(t, x, y, w, 56, Object.assign({ size: 40, font: F.title, color: C.blue, valign: 'middle' }, o));
const body = (t, x, y, w, h, o = {}) => text(t, x, y, w, h, Object.assign({ size: 34, font: F.body }, o));
// A very large number with the words that explain it beside or under it.
const big = (t, x, y, w, h, o = {}) => text(t, x, y, w, h, Object.assign({ size: 150, font: F.black, color: C.blue, valign: 'middle', spacing: -3, lineH: 1 }, o));

/* ---------- shapes ---------- */
const panel = (x, y, w, h, o = {}) => Object.assign({ rect: true, x, y, w, h, fill: C.sky, radius: 28, name: 'Panel' }, o);
const rule = (x, y, w, h, o = {}) => Object.assign({ rule: LINE, x, y, w, h, lineW: 3, name: 'Line' }, o);
// A place for one of the team's real photos: a dashed frame with what the photo should show.
const photo = (what, x, y, w, h) => [
  { rect: true, x, y, w, h, fill: C.sky, line: C.blue, lineW: 3, dash: true, radius: 24, name: `PHOTO: ${what}` },
  text('Photo', x + 30, y + h / 2 - 62, w - 60, 56, { size: 40, font: F.title, color: C.blue, align: 'center', valign: 'middle', name: `PHOTO word: ${what}` }),
  text(what, x + 30, y + h / 2 - 2, w - 60, 90, { size: 29, color: GREY, align: 'center', valign: 'top', lineH: 1.22, name: `PHOTO: what it shows: ${what}` })
];
// A real screenshot with the site's thin border and rounded corners. h follows the picture unless given (then it is cropped from the top).
function shot(file, x, y, w, o = {}) {
  const dim = require('child_process').execFileSync('python3', ['-c', 'import sys;from PIL import Image;i=Image.open(sys.argv[1]);print(i.width,i.height)', path.join(MEDIA, file)], { encoding: 'utf8' }).trim().split(' ').map(Number);
  const h = o.h || Math.round(w * dim[1] / dim[0]);
  return { name: `Screenshot: ${o.name || file}`, x, y, w, h, alt: o.alt || '',
    html: `<div style="width:${w}px;height:${h}px;box-sizing:border-box;border:3px solid #${o.border || LINE};border-radius:${o.radius != null ? o.radius : 22}px;overflow:hidden;background:#fff"><img src="${b64(file)}" style="width:100%;display:block;${o.h ? `height:100%;object-fit:cover;object-position:${o.pos || 'top'}` : ''}"></div>` };
}
// The site's navy panel with its dotted ink (a still frame of the animated background on sparkwrist.xyz).
const ink = (x, y, w, h, o = {}) => ({ name: 'Ink background', x, y, w, h,
  html: `<div style="width:${w}px;height:${h}px;background:#${o.fill || C.navy};border-radius:${o.radius || 0}px;overflow:hidden;position:relative"><img src="${b64('ink.png')}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;transform:scaleX(${o.flip ? -1 : 1});opacity:${o.opacity || 1};-webkit-mask-image:linear-gradient(${o.mask || '90deg, transparent 34%, #000 82%'});mask-image:linear-gradient(${o.mask || '90deg, transparent 34%, #000 82%'})"></div>` });
const logo = (x, y, hgt, color = '#13294B') => ({ name: 'SparkWrist logo', x, y, w: Math.round(hgt * 5.83), h: hgt, html: L.logoHtml(hgt, color), align: 'flex-start' });
// The quiet foot of every content slide: the logo at the left, the address at the right.
const foot = () => [logo(96, 1010, 34), text('sparkwrist.xyz', 1424, 1006, 400, 42, { size: 26, font: F.head, color: C.blue, align: 'right', valign: 'middle', name: 'Site address' })];
// A tick or a numbered dot in front of a line.
const dot = (n, x, y, size = 64, fill = C.blue, color = C.white) => [
  { oval: true, x, y, w: size, h: size, fill, name: `Step ${n} dot` },
  text(String(n), x, y, size, size, { size: size * 0.52, font: F.title, color, align: 'center', valign: 'middle', name: `Step ${n}` })
];

// Chart looks shared by every chart: Figtree, navy words, quiet grid.
const chartLook = (o = {}) => Object.assign({ catAxisLabelFontFace: F.body, valAxisLabelFontFace: F.body, dataLabelFontFace: F.head, legendFontFace: F.body, titleFontFace: F.head,
  catAxisLabelColor: C.navy, valAxisLabelColor: GREY, catAxisLabelFontSize: 15, valAxisLabelFontSize: 13, dataLabelFontSize: 16, dataLabelColor: C.navy,
  valGridLine: { color: 'E3EAF5', size: 1 }, catGridLine: { style: 'none' }, showLegend: false, showValue: true, valAxisLineShow: false, catAxisLineShow: false }, o);

module.exports = { L, C, F, GREY, LINE, MIST, MEDIA, text, title, sub, label, body, big, panel, rule, photo, shot, ink, logo, foot, dot, icon, chartLook, b64 };
