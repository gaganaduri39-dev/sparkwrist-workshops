/* SparkWrist deck, fifth version (the layout of a nationals-placing deck, in SparkWrist's own elements): the shared kit.
 *
 * A slide is a flat list of things placed by hand on a 1920 x 1080 canvas, drawn in the order given:
 *   { art: '<svg ...>', x, y, w, h, name }      a drawing we made (SVG). It may hang off the slide's edge.
 *   { html: '<span ...>', x, y, w, h, name }    a snippet drawn by the browser (used for the logo). Becomes a picture.
 *   { text: 'WORDS' | [{ text, color, bold, font, size, italic, breakLine }], x, y, w, h, size, font, color, align, ... }
 *                                                real, editable text
 *   { chart: 'bar' | 'line' | 'pie' | 'doughnut', data: [{ name, labels, values }], x, y, w, h, opts: {...pptxgenjs chart options} }
 *                                                a real chart with editable numbers
 *   { img: '/path/to/picture.png', x, y, w, h }  a picture file as it is (a real screenshot, a photo). Give w and h in the picture's own proportions.
 *   { rect: true, x, y, w, h, fill, line, lineW } a plain rectangle (square corners)
 * build() writes the .pptx, checks it, and renders every slide to a PNG so it can be looked at.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

// pptxgenjs lives beside the first deck's build scripts; playwright is installed on the machine.
const need = (name) => require(require.resolve(name, { paths: [__dirname, path.join(__dirname, '..', 'v4'), path.join(__dirname, '..', 'build'), process.env.NODE_PATH || '', '/opt/node22/lib/node_modules'].filter(Boolean) }));

const W = 1920, H = 1080;
const inch = (px) => px / 144;          // 1920 px across a 13.333 inch slide
const pt = (px) => px / 2;              // so 100 px of type is 50 pt

// The website's colours. No others.
const C = {
  blue: '2F6FEB', blueDark: '2459C4', navy: '13294B', navyDeep: '0F2140', yellow: 'FFD23F', yellowDark: 'D9A300',
  coral: 'FF6B57', sky: 'EAF2FF', skyMid: 'BFD6FF', white: 'FFFFFF', green: '17703D'
};
// The website's type. TITLE is the heavy wide cut used for headings on the site.
// The website's type: Figtree for everything, JetBrains Mono only for real code.
const F = { title: 'Figtree ExtraBold', head: 'Figtree SemiBold', body: 'Figtree', medium: 'Figtree Medium', black: 'Figtree Black', mono: 'JetBrains Mono' };
const INK = '#' + C.navy;

/* ---------- drawings every slide shares ---------- */

// The spark that stands in for the W in the logo.
const SPARK_POINTS = '44,51 58,107 93,39 103,108 138,55 107,140 85,140 79,109 64,140 41,140';
const spark = (fill = '#' + C.coral) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="39 37 101 104"><polygon points="${SPARK_POINTS}" fill="${fill}"/></svg>`;

// The logo: the folded S mark and the name, from the site's own file (assets/logo.svg). size = its height in px.
// On white or pale slides the mark is blue and the name takes `color`; pass `mark` to set the mark's colour yourself
// (the flyer's yellow strip uses navy for both). A white `color` makes the whole logo white.
const LOGO_SVG = require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'assets', 'logo.svg'), 'utf8');
const logoHtml = (size, color = '#FFFFFF', mark) => LOGO_SVG
  .replace('<svg ', `<svg style="height:${size}px;width:auto;display:block" `)
  .replace('fill="#2F6FEB"', `fill="${mark || (/^#fff/i.test(color) ? color : '#2F6FEB')}"`)
  .replace('fill="#13294B"', `fill="${color}"`);

// The ground: a wristband running along the bottom of every slide, with 8 marks. lit = how many are lit (0 to 8).
// Draw it at x 0, y 976, w 1920, h 104 on every slide. It never changes apart from the lit marks.
const BAND = { x: 0, y: 976, w: 1920, h: 104 };
function band(lit = 0) {
  let marks = '';
  for (let i = 0; i < 8; i++) {
    const cx = 120 + i * 240, on = i < lit;
    marks += on
      ? `<circle cx="${cx}" cy="56" r="31" fill="#${C.yellow}" stroke="#${C.navyDeep}" stroke-width="5"/><g transform="translate(${cx - 16} ${56 - 17}) scale(0.32)"><polygon transform="translate(-39 -37)" points="${SPARK_POINTS}" fill="${INK}"/></g>`
      : `<circle cx="${cx}" cy="56" r="27" fill="#${C.navyDeep}" stroke="#3D5A8C" stroke-width="6"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 104">
    <rect x="-10" y="6" width="1940" height="110" fill="#${C.navy}"/>
    <rect x="-10" y="0" width="1940" height="12" fill="#${C.navyDeep}"/>
    <path d="M0 24 H1920 M0 92 H1920" stroke="#3D5A8C" stroke-width="4" stroke-dasharray="18 14" fill="none"/>
    ${marks}</svg>`;
}
// How many marks are lit on each slide (slide 1 is index 0).
const LIT = [0, 0, 1, 2, 3, 4, 5, 6, 7, 7, 8, 8, 8];

// The website's own drawings (Sparky the robot and friends), loaded from the site's code so they match exactly.
function siteUI() {
  const root = path.resolve(__dirname, '..', '..');
  const ctx = { window: {}, document: { querySelector: () => null }, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  for (const f of ['js/content.js', 'deck/icons.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
  vm.runInContext('var SPARK = window.SPARK;' + fs.readFileSync(path.join(root, 'js/ui.js'), 'utf8') + ';window.__UI = UI;', ctx);
  return ctx.window.__UI;
}

/* ---------- building ---------- */

const SKILL = '/root/.claude/skills/synced/0aec5dea-4816-4343-937d-1559e9b72ce2_a8ae585c-f5fa-4dbe-8ce2-261d44a790da/pptx';

async function withBrowser(fn) {
  const { chromium } = need('playwright');
  const b = await chromium.launch();
  try { return await fn(b); } finally { await b.close(); }
}

// Width in px of a line of text at a size, in one of our fonts. Use it to make a title fill the slide.
async function measure(items) {
  return withBrowser(async (b) => {
    const p = await b.newPage();
    return p.evaluate(async (items) => {
      await document.fonts.ready;
      const c = document.createElement('canvas').getContext('2d');
      return items.map(({ text, font, size, italic }) => { c.font = `${italic ? 'italic ' : ''}${size}px "${font}"`; return Math.round(c.measureText(text).width); });
    }, items);
  });
}

async function build({ out, name = 'deck', slides, title = 'SparkWrist Workshops' }) {
  const PptxGenJS = need('pptxgenjs');
  fs.mkdirSync(path.join(out, 'art'), { recursive: true });

  // 1. every drawing becomes a PNG with a clear background, at twice its size on the slide.
  //    A drawing that runs past the slide edge (a sun in a corner, a card cut off by the bottom) is saved
  //    as only the part that shows, placed flush with the edge: the slide looks the same, and nothing
  //    hangs off the page for Canva or PowerPoint to show outside it.
  await withBrowser(async (b) => {
    const ctx = await b.newContext({ deviceScaleFactor: 2 });
    const p = await ctx.newPage();
    for (const s of slides) for (const el of s.items) {
      const src = el.art || el.html;
      if (!src) continue;
      const cx = Math.max(0, -el.x), cy = Math.max(0, -el.y);
      const cw = Math.min(el.w, W - el.x) - cx, ch = Math.min(el.h, H - el.y) - cy;
      if (cw <= 0 || ch <= 0) { el._skip = true; continue; }                  // wholly off the slide
      const crop = { x: cx, y: cy, width: cw, height: ch };
      el._box = { x: el.x + cx, y: el.y + cy, w: cw, h: ch };
      const file = path.join(out, 'art', crypto.createHash('md5').update(src + el.w + 'x' + el.h + JSON.stringify(crop)).digest('hex').slice(0, 12) + '.png');
      el._file = file;
      if (fs.existsSync(file)) continue;
      await p.setViewportSize({ width: Math.ceil(el.w), height: Math.ceil(el.h) });
      const body = el.art
        ? el.art.replace('<svg ', `<svg width="${el.w}" height="${el.h}" style="display:block" `)
        : `<div style="width:${el.w}px;height:${el.h}px;display:flex;align-items:${el.valign || 'center'};justify-content:${el.align || 'center'}">${el.html}</div>`;
      await p.setContent(`<html><body style="margin:0;background:transparent">${body}</body></html>`);
      await p.evaluate(() => document.fonts.ready);
      if (src.includes('<script>')) await p.waitForTimeout(150);                // a marker stroke draws itself: give it a moment
      await p.screenshot({ path: file, omitBackground: true, clip: crop });
    }
  });

  // 1b. clean edges: every see-through pixel takes the colour of the nearest solid one, so no program can draw a dark
  //     hairline around a sticker when it scales the picture
  execFileSync('python3', ['-c', `
import sys, os, glob
import numpy as np
from PIL import Image
for f in glob.glob(os.path.join(sys.argv[1], '*.png')):
    done = f[:-4] + '.ok'
    if os.path.exists(done): continue
    a = np.array(Image.open(f).convert('RGBA')); full = a[..., 3] > 250
    if full.any() and not full.all():
        rgb = a[..., :3].copy(); known = full.copy()
        for step in range(14):
            for ax, d in ((0, 1), (0, -1), (1, 1), (1, -1)):
                k = np.roll(known, d, ax); take = k & ~known
                rgb[take] = np.roll(rgb, d, ax)[take]; known = known | take
        rgb[~known] = np.median(rgb[full], axis=0).astype('uint8')
        a[..., :3] = rgb; Image.fromarray(a).save(f)
    open(done, 'w').close()`, path.join(out, 'art')]);

  // 2. the PowerPoint file
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.title = title;
  pres.author = 'Gagan Aduri, Krishay Kondapalli and Woody Liu'; pres.company = 'Bridgeland High School FBLA'; pres.subject = 'FBLA Event Planning';
  pres.theme = { headFontFace: F.title, bodyFontFace: F.body };
  slides.forEach((s, si) => {
    const slide = pres.addSlide();
    slide.background = { color: s.bg || C.blue };
    s.items.forEach((el, i) => {
      if (el._skip) return;
      const b = el._box || el;
      const box = { x: inch(b.x), y: inch(b.y), w: inch(b.w), h: inch(b.h) };
      if (!el._box && (b.x < 0 || b.y < 0 || b.x + b.w > W || b.y + b.h > H)) console.warn(`Slide ${si + 1}: "${el.name || i}" runs past the slide edge`);
      const objectName = el.name || `Slide ${si + 1} item ${i + 1}`;
      // pictures keep their item name in PowerPoint's Selection Pane (so 'PHOTO: ...' stand-ins can be found and swapped)
      const turn = el.rot ? { rotate: el.rot } : {};
      if (el._file) slide.addImage(Object.assign({ path: el._file, altText: el.alt || el.name || '', objectName }, box, turn));
      else if (el.img) slide.addImage(Object.assign({ path: el.img, altText: el.alt || el.name || '', objectName }, box, turn, el.flipH ? { flipH: true } : {}));
      else if (el.text != null) {
        const run = (r) => ({ text: r.text, options: Object.assign({ fontFace: r.font || el.font || F.body, fontSize: pt(r.size || el.size || 40), color: r.color || el.color || C.white, bold: r.bold != null ? r.bold : !!el.bold },
          r.italic || el.italic ? { italic: true } : {}, r.underline ? { underline: { style: 'sng' } } : {}, r.breakLine ? { breakLine: true } : {}) });
        const runs = Array.isArray(el.text) ? el.text.map(run) : [run({ text: el.text })];
        slide.addText(runs, Object.assign({ margin: 0, isTextBox: true, valign: el.valign || 'top', align: el.align || 'left', fit: 'none', objectName,
          fontFace: el.font || F.body, fontSize: pt(el.size || 40), color: el.color || C.white }, el.lineH ? { lineSpacingMultiple: el.lineH } : {}, el.spacing != null ? { charSpacing: el.spacing } : {}, el.rot ? { rotate: el.rot } : {}, el.inset != null ? { margin: el.inset } : {}, el.fill ? { shape: pres.ShapeType.roundRect, rectRadius: inch(el.radius || 0), fill: { color: el.fill } } : {}, box));
      } else if (el.chart) {
        const type = { bar: pres.charts.BAR, line: pres.charts.LINE, pie: pres.charts.PIE, doughnut: pres.charts.DOUGHNUT, area: pres.charts.AREA }[el.chart];
        slide.addChart(type, el.data, Object.assign({ objectName, altText: el.alt || objectName }, box, el.opts || {}));
      } else if (el.rect) {
        // a rectangle; radius (px) rounds the corners, dash makes the outline dashed (a place for a photo)
        const shape = el.radius ? pres.ShapeType.roundRect : pres.ShapeType.rect;
        slide.addShape(shape, Object.assign({ objectName }, box, el.rot ? { rotate: el.rot } : {}, el.radius ? { rectRadius: inch(el.radius) } : {},
          el.fill ? { fill: { color: el.fill, transparency: el.alpha != null ? 100 - el.alpha : 0 } } : { fill: { type: 'none' } },
          el.line ? { line: { color: el.line, width: el.lineW || 3, dashType: el.dash ? 'dash' : 'solid' } } : { line: { type: 'none' } }));
      } else if (el.shape) {
        // any PowerPoint preset shape by name: 'wedgeRoundRectCallout' (speech bubble), 'rightArrow', 'roundRect' ...
        slide.addShape(el.shape, Object.assign({ objectName }, box, el.rot ? { rotate: el.rot } : {}, el.flipH ? { flipH: true } : {}, el.flipV ? { flipV: true } : {}, el.radius ? { rectRadius: inch(el.radius) } : {},
          el.fill ? { fill: { color: el.fill } } : { fill: { type: 'none' } }, el.line ? { line: { color: el.line, width: el.lineW || 3 } } : { line: { type: 'none' } }));
      } else if (el.oval) {
        slide.addShape(pres.ShapeType.ellipse, Object.assign({ objectName }, box, el.fill ? { fill: { color: el.fill } } : { fill: { type: 'none' } }, el.line ? { line: { color: el.line, width: el.lineW || 3 } } : { line: { type: 'none' } }));
      } else if (el.rule) {
        // a straight line from (x, y) across w and down h
        slide.addShape(pres.ShapeType.line, Object.assign({ objectName }, box, { line: { color: el.rule, width: el.lineW || 3, dashType: el.dash ? 'dash' : 'solid', endArrowType: el.arrow ? 'triangle' : 'none' } }));
      }
    });
    if (s.notes) slide.addNotes(s.notes);
  });
  const file = path.join(out, name + '.pptx');
  await pres.writeFile({ fileName: file });
  try { execFileSync('zip', ['-dq', file, '*/'], { stdio: 'ignore' }); } catch (e) { /* no folder entries */ }
  // every slide fades in (PowerPoint and Keynote play it; Canva and a PDF ignore it)
  execFileSync('python3', ['-c', `
import sys, zipfile, shutil, re
src = sys.argv[1]; tmp = src + '.tmp'
with zipfile.ZipFile(src) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if re.fullmatch(r'ppt/slides/slide\\d+\\.xml', item.filename) and b'<p:transition' not in data:
            data = data.replace(b'</p:clrMapOvr>', b'</p:clrMapOvr><p:transition spd="med"><p:fade/></p:transition>', 1)
        zout.writestr(item, data)
shutil.move(tmp, src)`, file]);

  // 3. check the file, then render each slide to a picture with LibreOffice (the fonts are installed on this machine)
  let valid = '';
  try { valid = execFileSync('python3', [path.join(SKILL, 'scripts/office/validate.py'), file], { encoding: 'utf8' }).trim().split('\n').pop(); } catch (e) { valid = 'VALIDATION FAILED: ' + String(e.stdout || e.message).slice(-600); }
  execFileSync('python3', [path.join(SKILL, 'scripts/office/soffice.py'), '--headless', '--convert-to', 'pdf:impress_pdf_Export:{"UseLosslessCompression":{"type":"boolean","value":"true"},"ReduceImageResolution":{"type":"boolean","value":"false"}}', '--outdir', out, file], { stdio: 'ignore' });
  for (const f of fs.readdirSync(out)) if (/^slide-\d+\.png$/.test(f)) fs.unlinkSync(path.join(out, f));
  execFileSync('pdftoppm', ['-png', '-scale-to-x', '1280', '-scale-to-y', '720', path.join(out, name + '.pdf'), path.join(out, 'slide')]);
  const pngs = fs.readdirSync(out).filter((f) => /^slide-\d+\.png$/.test(f)).sort().map((f) => path.join(out, f));
  console.log(valid + '\n' + pngs.join('\n'));
  return { file, pngs, valid };
}

module.exports = { W, H, C, F, INK, BAND, LIT, inch, pt, spark, SPARK_POINTS, logoHtml, band, siteUI, measure, build };
