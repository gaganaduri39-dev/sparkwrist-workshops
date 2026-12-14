// Builds deck/SparkWrist-FBLA.pptx from deck/index.html, so the PowerPoint matches the web deck.
// Run it with:  node deck/build/pptx.js        (after  node deck/build/build.js)
//
// What ends up in the PowerPoint file:
//   every piece of text      an editable text box, in the website's two fonts
//   the three charts         real PowerPoint charts (right-click, Edit Data)
//   the room plan, timeline  editable shapes, grouped
//   the photo frames         editable rounded rectangles (fill them with your photos)
//   the drawings             pictures (made from the website's own artwork)
//   the wristband strip      part of each layout; the lit marks are one small picture per slide
//   speaker notes            under every slide (from notes.js)
//   the fonts                embedded in the file (Baloo 2 ExtraBold, Atkinson Hyperlegible Next)
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const PptxGenJS = require('pptxgenjs');
const JSZip = require('jszip');
const ttf2eot = require('ttf2eot');
const { NOTES, forPowerPoint } = require('./notes.js');

const DECK = path.join(__dirname, '..', 'index.html');
const OUT = path.join(__dirname, '..', 'SparkWrist-FBLA.pptx');
const FONTS = path.join(__dirname, '..', 'fonts');

/* The website's colours, as a PowerPoint theme. Text and shapes point at these theme colours,
   so changing the theme in PowerPoint restyles the whole deck. */
const THEME = {
  name: 'SparkWrist',
  headFontFace: 'Baloo 2 ExtraBold',
  bodyFontFace: 'Atkinson Hyperlegible Next',
  colors: {
    dk1: '13294B',      // navy: all text and every outline
    lt1: 'FFFFFF',
    dk2: '2459C4',      // dark blue: links
    lt2: 'EAF2FF',      // sky: quiet areas
    accent1: '2F6FEB',  // blue: the main colour
    accent2: 'FFD23F',  // yellow: highlights
    accent3: 'FF6B57',  // coral: small accents
    accent4: '4C8DFF',  // the waves
    accent5: 'BFD6FF',  // pale blue from the artwork
    accent6: '17703D',  // the website's green
    hlink: '2459C4', folHlink: '13294B'
  }
};
const HEAD = '+mj-lt';                 // the theme's heading font (Baloo 2 ExtraBold)
const PX = 1 / 144;                    // one slide pixel in inches (1920 px = 13.333 in)
const inch = (px) => Math.round(px * PX * 10000) / 10000;
const pt = (px) => Math.round(px * 50) / 100;      // 1 px = 0.5 pt
const num = (v) => { const n = parseFloat(String(v).replace(/[^0-9.\-]/g, '')); return isNaN(n) ? 0 : n; };
const isSample = (v) => /\[/.test(String(v));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* ------------------------------------------------------------------------------------------
   1. Read the web deck: where every piece of text, drawing, shape and chart sits on each slide.
   This function runs inside the page.
   ------------------------------------------------------------------------------------------ */
function readSlide(n) {
  const slide = document.querySelector('.slide[data-n="' + n + '"]');
  const S = slide.getBoundingClientRect(), k = S.width / 1920;
  const R = (r) => ({ x: (r.left - S.left) / k, y: (r.top - S.top) / k, w: r.width / k, h: r.height / k });
  const colour = (c) => {
    if (!c || c === 'none' || c === 'transparent') return null;
    if (c[0] === '#') return { hex: c.slice(1).toUpperCase(), a: 1 };
    const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat), a = p.length > 3 ? p[3] : 1;
    if (a === 0) return null;
    return { hex: p.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase(), a };
  };
  // how far above and below the baseline each font reaches, per pixel of font size
  const cv = document.createElement('canvas').getContext('2d');
  const metric = (font) => { cv.font = font; const m = cv.measureText('Hg'); return { asc: m.fontBoundingBoxAscent / 100, desc: m.fontBoundingBoxDescent / 100 }; };
  const M = { head: metric("800 100px 'Baloo 2'"), body: metric("400 100px 'Atkinson Hyperlegible Next'") };
  const fontOf = (cs) => (/Baloo/.test(cs.fontFamily) ? 'head' : 'body');
  const items = [], groups = [];
  let picNo = 0;

  // The words of one block, as paragraphs of runs, plus where each line of it sits.
  function readText(el) {
    const paras = [[]], rects = [];
    (function walk(node) {
      node.childNodes.forEach((c) => {
        if (c.nodeType === 3) {
          const t = c.textContent.replace(/\s+/g, ' ');
          if (!t) return;
          const cs = getComputedStyle(c.parentElement), font = fontOf(cs), size = parseFloat(cs.fontSize) / k;
          paras[paras.length - 1].push({ text: t, font, size, bold: font === 'body' && +cs.fontWeight >= 600, italic: cs.fontStyle === 'italic', color: colour(cs.color) });
          const rg = document.createRange(); rg.selectNodeContents(c);
          [...rg.getClientRects()].forEach((r) => { if (r.width < 0.5) return; const q = R(r); rects.push({ base: q.y + M[font].asc * size, asc: M[font].asc * size, desc: M[font].desc * size, l: q.x, r: q.x + q.w, top: q.y, h: q.h }); });
        } else if (c.nodeType === 1) {
          if (c.tagName === 'BR') paras.push([]);
          else if (!c.classList.contains('sr')) walk(c);
        }
      });
    })(el);
    // tidy the spaces the way a browser does, and join neighbours that look the same
    const clean = paras.map((p) => {
      const out = [];
      p.forEach((r) => {
        const last = out[out.length - 1];
        if (last && / $/.test(last.text) && /^ /.test(r.text)) r.text = r.text.slice(1);
        if (!r.text) return;
        if (last && last.font === r.font && last.size === r.size && last.bold === r.bold && last.italic === r.italic && last.color.hex === r.color.hex) last.text += r.text;
        else out.push(r);
      });
      if (out.length) { out[0].text = out[0].text.replace(/^ /, ''); out[out.length - 1].text = out[out.length - 1].text.replace(/ $/, ''); }
      return out.filter((r) => r.text);
    }).filter((p) => p.length);
    // group the pieces into lines (pieces on one line share a baseline)
    rects.sort((a, b) => a.base - b.base);
    const lines = [];
    rects.forEach((r) => {
      const L = lines[lines.length - 1];
      if (L && Math.abs(L.base - r.base) < 3) { L.asc = Math.max(L.asc, r.asc); L.desc = Math.max(L.desc, r.desc); L.l = Math.min(L.l, r.l); L.r = Math.max(L.r, r.r); }
      else lines.push({ base: r.base, asc: r.asc, desc: r.desc, l: r.l, r: r.r });
    });
    return { paras: clean, lines, check: rects.length ? { h: rects[0].h, want: rects[0].asc + rects[0].desc } : null };
  }

  function addText(el, group) {
    const cs = getComputedStyle(el), r = R(el.getBoundingClientRect());
    const t = readText(el);
    if (!t.paras.length) return;
    const pl = parseFloat(cs.paddingLeft) / k, pr = parseFloat(cs.paddingRight) / k;
    items.push({
      type: 'text', rect: r, cx: r.x + pl, cw: r.w - pl - pr, paras: t.paras, lines: t.lines, check: t.check,
      align: /right|end/.test(cs.textAlign) ? 'right' : cs.textAlign === 'center' ? 'center' : 'left',
      nowrap: cs.whiteSpace === 'nowrap', title: el.hasAttribute('data-title'), tag: el.tagName.toLowerCase(), cls: el.className || '', group
    });
  }

  function addPicture(el) {
    // the box of everything drawn, so nothing is cut off
    let b = el.getBoundingClientRect(), l = b.left, t = b.top, rt = b.right, bt = b.bottom;
    if (el instanceof SVGElement) el.querySelectorAll('path, rect, circle, ellipse, line').forEach((g) => { if (g.closest('defs')) return; const q = g.getBoundingClientRect(); if (!q.width && !q.height) return; l = Math.min(l, q.left); t = Math.min(t, q.top); rt = Math.max(rt, q.right); bt = Math.max(bt, q.bottom); });
    const pad = 3 * k;
    const x0 = Math.max(S.left, Math.floor(l - pad)), y0 = Math.max(S.top, Math.floor(t - pad)), x1 = Math.min(S.right, Math.ceil(rt + pad)), y1 = Math.min(S.bottom, Math.ceil(bt + pad));
    const key = 'pic' + (++picNo);
    el.setAttribute('data-cap', key);
    items.push({ type: 'pic', key, rect: R({ left: x0, top: y0, width: x1 - x0, height: y1 - y0 }), clip: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 },
      alt: el.getAttribute('aria-label') || el.getAttribute('data-alt') || '', cls: (el.getAttribute('class') || el.tagName).toString() });
  }

  // A drawing whose parts become PowerPoint shapes: rectangles, circles, lines and labels.
  function addShapes(svg, group) {
    const m = svg.getScreenCTM(), sc = Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / k;
    const P = (x, y) => { const p = new DOMPoint(x, y).matrixTransform(m); return { x: (p.x - S.left) / k, y: (p.y - S.top) / k }; };
    const A = (g, name, d) => { const v = g.getAttribute(name); return v == null ? d : +v; };
    [...svg.children].forEach((g) => {
      const tag = g.tagName.toLowerCase(), cs = getComputedStyle(g);
      const fill = colour(g.getAttribute('fill') || (tag === 'text' ? cs.fill : null)), stroke = colour(g.getAttribute('stroke')), sw = A(g, 'stroke-width', stroke ? 1 : 0) * sc;
      if (tag === 'rect') { const p = P(A(g, 'x', 0), A(g, 'y', 0)); items.push({ type: 'rect', x: p.x, y: p.y, w: A(g, 'width', 0) * sc, h: A(g, 'height', 0) * sc, radius: A(g, 'rx', 0) * sc, fill, stroke, sw, group }); }
      else if (tag === 'circle') { const p = P(A(g, 'cx', 0), A(g, 'cy', 0)), r = A(g, 'r', 0) * sc; items.push({ type: 'ellipse', x: p.x - r, y: p.y - r, w: 2 * r, h: 2 * r, fill, stroke, sw, group }); }
      else if (tag === 'line') { const a = P(A(g, 'x1', 0), A(g, 'y1', 0)), b = P(A(g, 'x2', 0), A(g, 'y2', 0)); items.push({ type: 'line', x1: a.x, y1: a.y, x2: b.x, y2: b.y, stroke, sw, a: 1, group }); }
      else if (tag === 'text') {
        const font = fontOf(cs), size = parseFloat(cs.fontSize) * sc, p = P(A(g, 'x', 0), A(g, 'y', 0));
        items.push({ type: 'label', x: p.x, base: p.y, w: g.getComputedTextLength() * sc, anchor: g.getAttribute('text-anchor') || 'start', asc: M[font].asc * size, desc: M[font].desc * size,
          run: { text: g.textContent, font, size, bold: font === 'body' && +cs.fontWeight >= 600, italic: false, color: fill }, group });
      }
    });
  }

  // A box drawn with CSS (a photo frame, a legend dot) becomes one PowerPoint shape, with its words inside.
  function addBox(el) {
    const cs = getComputedStyle(el), r = R(el.getBoundingClientRect()), bw = parseFloat(cs.borderTopWidth) / k;
    const round = cs.borderRadius.includes('%') ? Infinity : parseFloat(cs.borderRadius) / k;
    const t = el.textContent.trim() ? readText(el) : null;
    items.push({ type: round >= Math.min(r.w, r.h) / 2 ? 'ellipse' : 'rect', x: r.x + bw / 2, y: r.y + bw / 2, w: r.w - bw, h: r.h - bw, radius: Math.max(0, round - bw / 2),
      fill: colour(cs.backgroundColor), stroke: bw ? colour(cs.borderTopColor) : null, sw: bw, dash: cs.borderTopStyle === 'dashed', paras: t && t.paras, cls: el.className });
  }

  const inline = (el) => /^inline|contents/.test(getComputedStyle(el).display);
  const isTextBlock = (el) => {
    if (!el.textContent.trim()) return false;
    if ([...el.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim())) return true;
    return el.children.length > 0 && [...el.children].every((c) => c.tagName === 'BR' || (inline(c) && !(c instanceof SVGElement)));
  };

  (function walk(el) {
    if (el.matches('.band, .sr, .sea, script, style')) return;
    const mode = el.getAttribute('data-pptx');
    if (el.hasAttribute('data-chart')) { items.push({ type: 'chart', kind: el.getAttribute('data-chart'), rect: R(el.getBoundingClientRect()) }); return; }
    if (mode === 'shapes') { groups.push({ name: el.getAttribute('data-name') || 'Diagram', about: el.getAttribute('aria-label') || '' }); addShapes(el instanceof SVGElement ? el : el.querySelector('svg'), el.getAttribute('data-name') || 'Diagram'); return; }
    if (mode === 'shape') { addBox(el); return; }
    if (mode === 'pic' || el instanceof SVGElement) { addPicture(el); return; }
    // a dashed rule above a row (the website's divider) becomes a line
    const cs = getComputedStyle(el), bt = parseFloat(cs.borderTopWidth) / k;
    if (el !== slide && bt > 0 && parseFloat(cs.borderLeftWidth) === 0) {
      const r = R(el.getBoundingClientRect()), c = colour(cs.borderTopColor);
      items.push({ type: 'line', x1: r.x, y1: r.y + bt / 2, x2: r.x + r.w, y2: r.y + bt / 2, stroke: c, a: c.a, sw: bt, dash: cs.borderTopStyle === 'dashed' });
    }
    if (el !== slide && isTextBlock(el)) { addText(el); return; }
    [...el.children].forEach(walk);
  })(slide);

  const marks = slide.querySelector('.band .marks'), band = slide.querySelector('.band');
  return {
    n: +n, blue: slide.classList.contains('blue'), layout: slide.getAttribute('data-layout') || '', lit: +slide.getAttribute('data-lit') || 0,
    logo: !slide.hasAttribute('data-nologo'), items, groups, metrics: M,
    band: R(band.getBoundingClientRect()), marks: R(marks.getBoundingClientRect()), bandLabel: band.getAttribute('aria-label')
  };
}

/* CSS used only while taking the pictures: everything is hidden except the one thing being captured. */
const CAPTURE_CSS = `
html.cap, html.cap body, html.cap .slide { background: transparent !important; }
html.cap .slide.on * { visibility: hidden !important; }
html.cap .slide.on [data-cap-on], html.cap .slide.on [data-cap-on] * { visibility: visible !important; }
html.cap.nomarks .slide.on .band .marks, html.cap.nomarks .slide.on .band .marks * { visibility: hidden !important; }
html.bgonly .slide.on > *:not(.sea), html.bgonly .slide.on > *:not(.sea) * { visibility: hidden !important; }
`;

async function readDeck() {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, offline: true, bypassCSP: true })).newPage();
  const errors = []; page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('file://' + DECK);
  await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(400);
  await page.addStyleTag({ content: CAPTURE_CSS });
  const facts = await page.evaluate(() => JSON.parse(JSON.stringify(FACTS)));
  const numbers = await page.evaluate(() => [...document.querySelectorAll('.slide')].map((s) => s.dataset.n));
  const png = (buf) => 'image/png;base64,' + buf.toString('base64');
  const slides = [];
  for (const n of numbers) {
    await page.evaluate((h) => { location.hash = h; }, n); await page.waitForTimeout(150);
    const s = await page.evaluate(readSlide, n);
    const shoot = async (selector, clip, extra) => {
      await page.evaluate(([sel, cls]) => { document.documentElement.className = 'cap ' + (cls || ''); document.querySelectorAll('[data-cap-on]').forEach((e) => e.removeAttribute('data-cap-on')); document.querySelector('.slide.on ' + sel).setAttribute('data-cap-on', ''); }, [selector, extra]);
      const buf = await page.screenshot({ clip, omitBackground: true });
      await page.evaluate(() => { document.documentElement.className = ''; });
      return png(buf);
    };
    for (const it of s.items) if (it.type === 'pic') it.data = await shoot('[data-cap="' + it.key + '"]', it.clip);
    // the wristband strip: the bar itself (kept on the layout) and this slide's row of marks
    const onSlide = (r) => { const x = Math.max(0, Math.floor(r.x)), y = Math.floor(r.y), x1 = Math.min(1920, Math.ceil(r.x + r.w)), y1 = Math.ceil(r.y + r.h); return { x, y, width: x1 - x, height: y1 - y }; };
    s.bandClip = onSlide(s.band); s.marksClip = onSlide(s.marks);
    s.bandData = await shoot('.band', s.bandClip, 'nomarks');
    s.marksData = await shoot('.band .marks', s.marksClip);
    // blue slides: the background with its waves becomes the layout's background picture
    if (s.blue) {
      await page.evaluate(() => { document.documentElement.className = 'bgonly'; });
      s.bgData = png(await page.screenshot({ clip: { x: 0, y: 0, width: 1920, height: 1080 } }));
      await page.evaluate(() => { document.documentElement.className = ''; });
    }
    slides.push(s);
  }
  await browser.close();
  if (errors.length) throw new Error('The web deck reported errors: ' + errors.join(' | '));
  return { facts, slides };
}

/* ------------------------------------------------------------------------------------------
   2. Write the PowerPoint file.
   ------------------------------------------------------------------------------------------ */
async function build() {
  const { facts, slides } = await readDeck();
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';     // 13.333 x 7.5 inches, the same 16:9 shape as 1920 x 1080
  pres.title = 'SparkWrist Workshops';
  pres.subject = 'FBLA Event Planning';
  pres.author = 'Gagan Aduri, Krishay Kondapalli, Woody Liu';
  pres.company = 'Bridgeland High School';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;
  const SCHEME = { [THEME.colors.dk1]: C.text1, [THEME.colors.lt1]: C.background1, [THEME.colors.dk2]: C.text2, [THEME.colors.lt2]: C.background2,
    [THEME.colors.accent1]: C.accent1, [THEME.colors.accent2]: C.accent2, [THEME.colors.accent3]: C.accent3, [THEME.colors.accent4]: C.accent4, [THEME.colors.accent5]: C.accent5, [THEME.colors.accent6]: C.accent6 };
  const col = (c) => SCHEME[c.hex] || c.hex;

  // a run of text, the way pptxgenjs wants it
  const run = (r, more) => ({ text: r.text, options: Object.assign({ fontSize: pt(r.size), color: col(r.color) }, r.font === 'head' ? { fontFace: HEAD } : {}, r.bold ? { bold: true } : {}, r.italic ? { italic: true } : {}, more || {}) });
  const runsOf = (paras) => { const out = []; paras.forEach((p, i) => p.forEach((r, j) => out.push(run(r, j === p.length - 1 && i < paras.length - 1 ? { breakLine: true } : null)))); return out; };
  // where PowerPoint must put a text box so its first line lands on the same baseline as on the web
  const boxOf = (it) => { const first = it.lines[0], last = it.lines[it.lines.length - 1], top = first.base - first.asc; return { top, height: Math.max(it.rect.y + it.rect.h, last.base + last.desc) - top, width: Math.max(...it.lines.map((l) => l.r)) - Math.min(...it.lines.map((l) => l.l)) }; };
  const words = (it) => it.paras.map((p) => p.map((r) => r.text).join('')).join(' ');
  const short = (s, n = 34) => (s.length > n ? s.slice(0, n - 1).trim() + '…' : s);

  /* ---- layouts: one for each kind of slide. Each carries the background, the wristband strip and the title's place. ---- */
  const layoutOf = (s) => (s.layout === 'cover' ? 'Cover' : s.layout === 'closing' ? 'Closing' : s.n === 2 ? 'Big number' : s.n === 10 ? 'Question' : 'Title and content');
  const made = {};
  slides.forEach((s) => {
    const name = layoutOf(s);
    if (made[name]) return;
    const t = s.items.find((it) => it.type === 'text' && it.title);
    if (!t) throw new Error('Slide ' + s.n + ' has no title (data-title).');
    const b = boxOf(t), r0 = t.paras[0][0];
    const right = name === 'Title and content' ? 1800 : Math.min(1800, t.cx + b.width * 1.06 + 16);
    made[name] = { title: t };
    pres.defineSlideMaster({
      title: name,
      background: s.blue ? { data: s.bgData } : { color: C.background1 },
      objects: [
        { image: { x: inch(s.bandClip.x), y: inch(s.bandClip.y), w: inch(s.bandClip.width), h: inch(s.bandClip.height), data: s.bandData } },
        { placeholder: { options: { name: 'title', type: 'title', x: inch(t.cx), y: inch(b.top), w: inch(right - t.cx), h: inch(b.height), margin: 0, align: 'left', valign: 'top', fontSize: pt(r0.size), color: col(r0.color) }, text: 'Click to add a title' } }
      ]
    });
  });

  const SECTIONS = [[1, 'Opening'], [3, 'The plan'], [9, 'The event'], [11, 'Results and impact']];
  let section = '';

  for (const s of slides) {
    const start = SECTIONS.find((x) => x[0] === s.n);
    if (start) { section = start[1]; pres.addSection({ title: section }); }
    const slide = pres.addSlide({ masterName: layoutOf(s), sectionTitle: section });
    const note = NOTES.find((x) => x.n === s.n);
    const layoutTitle = made[layoutOf(s)].title, base = layoutTitle.paras[0][0];

    for (const it of s.items) {
      if (it.type === 'text' && it.title) {
        // the title fills the layout's title placeholder; only a run that differs from the layout carries its own colour
        slide.addText(it.paras[0].map((r) => ({ text: r.text, options: r.color.hex !== base.color.hex ? { color: col(r.color) } : {} })), { placeholder: 'title' });
      } else if (it.type === 'text') {
        const b = boxOf(it), size = it.paras[0][0].size;
        // How wide the box is. Text that wraps keeps its column width. A one-line label gets a little spare room,
        // and runs on to the right margin when nothing else is in the way, so longer words still fit on one line.
        let w = it.cw * (it.align === 'left' ? 1.02 : 1);
        if (it.nowrap && it.align === 'left') {
          w = Math.max(it.cw, b.width * 1.06 + 12);
          const free = !s.items.some((o) => { if (o === it) return false; const r = o.rect || (o.type === 'line' ? null : o); if (!r || r.x == null) return false;
            return r.x < 1800 && r.x + r.w > it.cx + w && r.y < b.top + b.height && r.y + r.h > b.top; });
          if (free && !it.title) w = Math.max(w, 1800 - it.cx);
        }
        slide.addText(runsOf(it.paras), {
          x: inch(it.cx), y: inch(b.top), w: inch(w), h: inch(b.height),
          margin: 0, isTextBox: true, valign: 'top', align: it.align, fit: 'resize', fontSize: pt(size), objectName: short(words(it))
        });
      } else if (it.type === 'label') {
        const w = it.w * 1.06 + 12, x = it.anchor === 'middle' ? it.x - w / 2 : it.anchor === 'end' ? it.x - w : it.x;
        slide.addText([run(it.run)], { x: inch(x), y: inch(it.base - it.asc), w: inch(w), h: inch(it.asc + it.desc), margin: 0, isTextBox: true, valign: 'top',
          align: it.anchor === 'middle' ? 'center' : it.anchor === 'end' ? 'right' : 'left', fontSize: pt(it.run.size), objectName: it.group + ': ' + it.run.text });
      } else if (it.type === 'pic') {
        slide.addImage({ data: it.data, x: inch(it.rect.x), y: inch(it.rect.y), w: inch(it.rect.w), h: inch(it.rect.h), altText: it.alt || pictureName(it.cls), objectName: pictureName(it.cls) });
      } else if (it.type === 'rect' || it.type === 'ellipse') {
        const o = { x: inch(it.x), y: inch(it.y), w: inch(it.w), h: inch(it.h), objectName: (it.group ? it.group + ': ' : '') + shapeName(it) };
        if (it.fill) o.fill = { color: col(it.fill) };
        if (it.stroke && it.sw) o.line = Object.assign({ color: col(it.stroke), width: pt(it.sw) }, it.dash ? { dashType: 'dash' } : {});
        const kind = it.type === 'ellipse' ? pres.ShapeType.ellipse : it.radius > 0.5 ? pres.ShapeType.roundRect : pres.ShapeType.rect;
        if (kind === pres.ShapeType.roundRect) o.rectRadius = inch(Math.min(it.radius, Math.min(it.w, it.h) / 2));
        if (it.paras) slide.addText(runsOf(it.paras), Object.assign(o, { shape: kind, isTextBox: true, align: 'center', valign: 'middle', margin: 10, fontSize: pt(it.paras[0][0].size), objectName: 'Photo frame: ' + short(words(it), 40) }));
        else slide.addShape(kind, o);
      } else if (it.type === 'line') {
        const o = { x: inch(Math.min(it.x1, it.x2)), y: inch(Math.min(it.y1, it.y2)), w: inch(Math.abs(it.x2 - it.x1)), h: inch(Math.abs(it.y2 - it.y1)),
          line: Object.assign({ color: col(it.stroke), width: pt(it.sw) }, it.dash ? { dashType: 'dash' } : {}, it.a < 1 ? { transparency: Math.round((1 - it.a) * 100) } : {}),
          objectName: (it.group ? it.group + ': line' : 'Divider') };
        slide.addShape(pres.ShapeType.line, o);
      } else if (it.type === 'chart') {
        CHARTS[it.kind]({ pres, slide, C, facts, rect: it.rect, metrics: s.metrics });
      }
    }
    // this slide's row of wristband marks, on top of the strip that lives on the layout
    slide.addImage({ data: s.marksData, x: inch(s.marksClip.x), y: inch(s.marksClip.y), w: inch(s.marksClip.width), h: inch(s.marksClip.height), altText: s.bandLabel, objectName: 'Wristband marks: ' + s.lit + ' of 8 lit' });
    slide.addNotes(forPowerPoint(note));
  }

  await pres.writeFile({ fileName: OUT });
  await finish(OUT, slides);
  return slides;
}

const pictureName = (cls) => ({ scene: 'Drawing: Sparky on an island', wrist: 'Drawing: the wristband', map: 'Drawing: three islands', cans: 'Drawing: food cans', lock: 'Drawing: shield and padlock', bug: 'Drawing: a bug',
  quo: 'Drawing: quotation marks', tick: 'Check mark', arr: 'Arrow' }[String(cls).split(' ')[0]] || (/^H1$/i.test(cls) ? 'SparkWrist logo' : 'Drawing'));
// what each part of a diagram is, told by its shape and colour
const shapeName = (it) => {
  if (it.cls && /dot/.test(it.cls)) return 'Legend dot';
  const f = it.fill && it.fill.hex, c = THEME.colors;
  if (/timeline/i.test(it.group || '')) return it.type === 'ellipse' ? 'stop' : 'part';
  if (it.type === 'ellipse') return f === c.accent2 ? 'leader' : 'student seat';
  return f === c.lt1 ? 'table' : f === c.dk1 ? 'screen' : f === c.accent2 ? 'door' : 'room';
};

/* ---- the three charts, as real PowerPoint charts. Text beside them stays as text boxes. ---- */
const LABEL = { dataLabelFontFace: HEAD, dataLabelFontSize: 26, dataLabelFontBold: false };   // the same number style on every chart
const AXIS = { catAxisLabelFontFace: '+mn-lt', catAxisLabelFontSize: 17 };                        // and the same axis style
const CHARTS = {
  // One bar as long as the budget: what we spent, split by what it went on, and what is left.
  budget({ pres, slide, C, facts, rect, metrics }) {
    const items = facts.expenses.map((e) => ({ name: e[0], v: num(e[1]) })), spent = items.reduce((a, e) => a + e.v, 0), budget = num(facts.budget), left = Math.max(0, budget - spent);
    const sample = isSample(facts.budget) || facts.expenses.some((e) => isSample(e[1]));
    const data = items.map((e) => ({ name: e.name, labels: ['Budget'], values: [e.v] }));
    if (left > 0) data.push({ name: 'Under budget', labels: ['Budget'], values: [left] });
    const size = 34, asc = metrics.body.asc * size, desc = metrics.body.desc * size, baseline = rect.y + 44;
    const line = (bits, o) => slide.addText(bits.map(([text, bold]) => ({ text, options: Object.assign({ fontSize: pt(size), color: C.text1 }, bold ? { bold: true } : {}) })),
      Object.assign({ y: inch(baseline - asc), h: inch(asc + desc), margin: 0, isTextBox: true, valign: 'top', fit: 'resize', fontSize: pt(size) }, o));
    line([['The whole bar is our budget: ', true], [facts.budget, true]], { x: inch(rect.x), w: inch(700), align: 'left', objectName: 'Budget chart caption' });
    line([['Donations in: ', true], [facts.donations, true]], { x: inch(rect.x + rect.w - 700), w: inch(700), align: 'right', objectName: 'Donations label' });
    const top = rect.y + 60, h = 236;      // the bar is 128 px tall, like on the web; the legend sits under it
    slide.addChart(pres.charts.BAR, data, Object.assign({
      x: inch(rect.x), y: inch(top), w: inch(rect.w), h: inch(h), objectName: 'Budget chart', altText: 'Budget chart: ' + data.map((d) => d.name + ' ' + d.values[0]).join(', '),
      barDir: 'bar', barGrouping: 'stacked', barGapWidthPct: 1, layout: { x: 0.004, y: 14 / h, w: 0.992, h: 128 / h },
      chartColors: [C.accent1, C.text1, C.accent2, C.accent3].slice(0, items.length).concat(left > 0 ? [C.background2] : []), dataBorder: { pt: 3, color: THEME.colors.dk1 },
      valAxisMinVal: 0, valAxisMaxVal: Math.max(budget, spent), valAxisHidden: true, catAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
      showValue: true, dataLabelPosition: 'ctr', dataLabelFormatCode: sample ? '"[$"0"]"' : '"$"0', dataLabelColor: C.text1,
      showLegend: true, legendPos: 'b', legendFontFace: '+mn-lt', legendFontSize: 17, legendColor: C.text1
    }, LABEL));
  },
  // Outreach, step by step: the biggest number first.
  funnel({ pres, slide, C, facts, rect, metrics }) {
    const rows = facts.funnel.map((r) => ({ name: cap(r[0]), text: r[1], v: num(r[1]) })), sample = rows.some((r) => isSample(r.text)), max = Math.max(...rows.map((r) => r.v)) || 1;
    const h = rect.h, band = h * 0.96 / rows.length, gapPct = 46, plotX = 0.3;
    slide.addChart(pres.charts.BAR, [{ name: 'People', labels: rows.map((r) => r.name), values: rows.map((r) => r.v) }], Object.assign({
      x: inch(rect.x), y: inch(rect.y), w: inch(rect.w), h: inch(h), objectName: 'Outreach chart', altText: 'Outreach chart: ' + rows.map((r) => r.name + ' ' + r.v).join(', '),
      barDir: 'bar', barGrouping: 'clustered', barGapWidthPct: gapPct, catAxisOrientation: 'maxMin', layout: { x: plotX, y: 0.02, w: 0.69, h: 0.96 },
      chartColors: [THEME.colors.accent1, THEME.colors.dk1, THEME.colors.accent2].slice(0, rows.length), dataBorder: { pt: 3, color: THEME.colors.dk1 },
      valAxisMinVal: 0, valAxisMaxVal: Math.ceil(max * 1.3), valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
      catAxisLineShow: false, catAxisMajorTickMark: 'none', catAxisLabelColor: C.text1, catAxisLabelFontBold: true,
      showValue: true, dataLabelFormatCode: sample ? '"["0"]"' : '0', dataLabelColor: C.text1, showLegend: false
    }, LABEL, AXIS));
    // between the bars: the share that moved on to the next step (text, so update it when the numbers change)
    const moved = ['', 'of flyers were scanned', 'of scans became sign-ups'], size = 34, asc = metrics.body.asc * size, desc = metrics.body.desc * size;
    const x = rect.x + rect.w * plotX + 6;
    rows.forEach((r, i) => {
      if (!i) return;
      const prev = rows[i - 1], pctN = prev.v ? Math.round(r.v / prev.v * 100) : 0, pct = (isSample(r.text) || isSample(prev.text)) ? '[' + pctN + '%]' : pctN + '%';
      const mid = rect.y + h * 0.02 + band * i;           // the middle of the gap above this bar
      slide.addShape(pres.ShapeType.downArrow, { x: inch(x), y: inch(mid - 22), w: inch(30), h: inch(44), fill: { color: C.text1 }, objectName: 'Arrow to the next step' });
      slide.addText([{ text: pct, options: { fontSize: pt(size), color: C.text1, bold: true } }, { text: ' ' + (moved[i] || 'moved on'), options: { fontSize: pt(size), color: C.text1 } }],
        { x: inch(x + 46), y: inch(mid - (asc + desc) / 2), w: inch(rect.x + rect.w - x - 46), h: inch(asc + desc), margin: 0, isTextBox: true, valign: 'top', fit: 'resize', fontSize: pt(size), objectName: 'Share that moved on ' + i });
    });
  },
  // One column for each workshop.
  attendance({ pres, slide, C, facts, rect }) {
    const vals = facts.attendance.map(num), sample = facts.attendance.some(isSample), max = Math.max(...vals) || 1;
    slide.addChart(pres.charts.BAR, [{ name: 'Students', labels: vals.map((_, i) => 'Week ' + (i + 1)), values: vals }], Object.assign({
      x: inch(rect.x), y: inch(rect.y), w: inch(rect.w), h: inch(rect.h), objectName: 'Attendance chart', altText: 'Attendance chart: ' + vals.map((v, i) => 'week ' + (i + 1) + ' ' + v).join(', '),
      barDir: 'col', barGrouping: 'clustered', barGapWidthPct: 56, chartColors: [C.accent1], dataBorder: { pt: 3, color: THEME.colors.dk1 },
      valAxisMinVal: 0, valAxisMaxVal: Math.ceil(max * 1.18), valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' },
      catAxisLineShow: true, catAxisLineColor: C.text1, catAxisLineSize: 3.5, catAxisMajorTickMark: 'none', catAxisLabelColor: C.text1,
      showValue: true, dataLabelFormatCode: sample ? '"["0"]"' : '0', dataLabelColor: C.text1, showLegend: false
    }, LABEL, AXIS));
  }
};

/* ------------------------------------------------------------------------------------------
   3. Finishing touches pptxgenjs cannot do itself: the theme's colours, grouped diagrams,
   outlines and label colours inside the charts, and the embedded fonts.
   ------------------------------------------------------------------------------------------ */
async function finish(file, slides) {
  const zip = await JSZip.loadAsync(fs.readFileSync(file));
  const read = (name) => zip.file(name).async('string');
  const names = Object.keys(zip.files);

  // the theme: the website's colours, under the website's name
  let theme = await read('ppt/theme/theme1.xml');
  const slots = ['dk1', 'lt1', 'dk2', 'lt2', 'accent1', 'accent2', 'accent3', 'accent4', 'accent5', 'accent6', 'hlink', 'folHlink'];
  theme = theme.replace(/<a:clrScheme\b[\s\S]*?<\/a:clrScheme>/, () => '<a:clrScheme name="' + THEME.name + '">' + slots.map((k) => '<a:' + k + '><a:srgbClr val="' + THEME.colors[k] + '"/></a:' + k + '>').join('') + '</a:clrScheme>')
    .replace(/(<a:(?:theme|fontScheme)\b[^>]*?\bname=")[^"]*"/g, (_, head) => head + THEME.name + '"');
  zip.file('ppt/theme/theme1.xml', theme);

  for (const name of names.filter((x) => /^ppt\/(slides|slideLayouts|slideMasters)\/[^/]+\.xml$/.test(x))) {
    let xml = await read(name);
    // heading text points at the theme's heading font the way PowerPoint itself writes it
    xml = xml.replace(/<a:latin typeface="\+mj-lt"[^>]*\/><a:ea typeface="\+mj-lt"[^>]*\/><a:cs typeface="\+mj-lt"[^>]*\/>/g, '<a:latin typeface="+mj-lt"/><a:ea typeface="+mj-ea"/><a:cs typeface="+mj-cs"/>');
    // pptxgenjs repeats the paragraph settings before every run; the file format wants them once, at the start
    xml = xml.replace(/(<\/a:r>|<a:br\/>)(?:<a:pPr\b[^>]*\/>|<a:pPr\b[^>]*[^\/]>[\s\S]*?<\/a:pPr>)/g, '$1');
    // titles are marked the way PowerPoint marks them (a title placeholder with no number), so every tool finds them
    xml = xml.replace(/<p:ph\s+idx="\d+"\s+type="title"/g, '<p:ph type="title"');
    xml = xml.replace('<p:cSld name="DEFAULT">', '<p:cSld name="Blank">');
    if (/slideLayouts\//.test(name)) {
      // a new slide made from a layout gets the same title box as the slides here: no padding, text at the top
      xml = xml.replace('<a:bodyPr wrap="square" rtlCol="0"></a:bodyPr>', '<a:bodyPr wrap="square" lIns="0" tIns="0" rIns="0" bIns="0" rtlCol="0" anchor="t"></a:bodyPr>')
        .replace(/name="Image 0" descr="[^"]*"/, 'name="Wristband strip" descr="The wristband strip. It has 8 marks, one for each part of the rubric."')
        .replace(/name="Text 0"/, 'name="Title"');
    }
    const m = /slides\/slide(\d+)\.xml$/.exec(name);
    if (m) xml = groupShapes(xml, slides[+m[1] - 1].groups).replace(/<p:cNvPr id="(\d+)" name="Text 0">/, '<p:cNvPr id="$1" name="Title">');
    zip.file(name, xml);
  }

  for (const name of names.filter((x) => /^ppt\/charts\/chart\d+\.xml$/.test(x))) {
    let xml = await read(name);
    xml = xml.replace(/<a:cs\s+typeface="\+mn-lt"\/>/g, '<a:cs typeface="+mn-cs"/>');
    // colours written as plain hex point back at the theme, so the charts follow it too
    Object.entries({ tx1: THEME.colors.dk1, bg1: THEME.colors.lt1, bg2: THEME.colors.lt2, accent1: THEME.colors.accent1, accent2: THEME.colors.accent2, accent3: THEME.colors.accent3 })
      .forEach(([slot, hex]) => { xml = xml.split('<a:srgbClr val="' + hex + '"/>').join('<a:schemeClr val="' + slot + '"/>'); });
    // numbers on the bars never break onto two lines
    xml = xml.replace(/<c:dLbls>[\s\S]*?<\/c:dLbls>/g, (d) => d.replace('<a:bodyPr/>', '<a:bodyPr wrap="none"/>'));
    const clustered = xml.includes('<c:grouping val="clustered"/>');
    // numbers sit at the end of each bar (pptxgenjs drops this setting for ordinary bar charts)
    if (clustered) xml = xml.replace(/<c:showLegendKey /g, '<c:dLblPos val="outEnd"/><c:showLegendKey ');
    const outline = '<a:ln w="38100" cap="flat"><a:solidFill><a:schemeClr val="tx1"/></a:solidFill><a:prstDash val="solid"/><a:round/></a:ln>';
    xml = xml.replace(/<c:ser>[\s\S]*?<\/c:ser>/g, (ser) => {
      // bars coloured one by one keep their navy outline, and come before the labels, as the file format asks
      const points = [];
      ser = ser.replace(/\s*<c:dPt>[\s\S]*?<\/c:dPt>/g, (p) => { points.push(p.replace(/<\/a:solidFill>/, '</a:solidFill>' + outline)); return ''; });
      if (points.length) ser = ser.replace('<c:dLbls>', points.join('') + '<c:dLbls>');
      // white numbers on the dark parts of the budget bar
      if (!clustered && /<c:spPr>\s*<a:solidFill><a:schemeClr val="(accent1|tx1)"\/>/.test(ser)) ser = ser.replace(/(<c:dLbls>[\s\S]*?<a:solidFill>)<a:schemeClr val="tx1"\/>/, '$1<a:schemeClr val="bg1"/>');
      return ser;
    });
    zip.file(name, xml);
  }

  // the fonts travel inside the file, so the deck looks right on a computer that does not have them
  const fonts = [
    { typeface: THEME.headFontFace, regular: 'Baloo2-ExtraBold.ttf' },
    { typeface: THEME.bodyFontFace, regular: 'AtkinsonHyperlegibleNext-Regular.ttf', bold: 'AtkinsonHyperlegibleNext-Bold.ttf', italic: 'AtkinsonHyperlegibleNext-Italic.ttf' }
  ];
  let list = '', rels = '', i = 0;
  fonts.forEach((f) => {
    list += '<p:embeddedFont><p:font typeface="' + f.typeface + '"/>';
    ['regular', 'bold', 'italic'].forEach((style) => {
      if (!f[style]) return;
      i++;
      const eot = Buffer.from(ttf2eot(new Uint8Array(fs.readFileSync(path.join(FONTS, f[style])))).buffer);
      zip.file('ppt/fonts/font' + i + '.fntdata', eot);
      list += '<p:' + style + ' r:id="rIdFont' + i + '"/>';
      rels += '<Relationship Id="rIdFont' + i + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/font" Target="fonts/font' + i + '.fntdata"/>';
    });
    list += '</p:embeddedFont>';
  });
  let pres = await read('ppt/presentation.xml');
  if (!/<p:notesSz[^>]*\/>/.test(pres)) throw new Error('presentation.xml has no <p:notesSz/> to put the fonts after.');
  pres = pres.replace(/(<p:notesSz[^>]*\/>)/, '$1<p:embeddedFontLst>' + list + '</p:embeddedFontLst>').replace(/<p:presentation /, '<p:presentation embedTrueTypeFonts="1" ').replace(' saveSubsetFonts="1"', '');
  zip.file('ppt/presentation.xml', pres);
  zip.file('ppt/_rels/presentation.xml.rels', (await read('ppt/_rels/presentation.xml.rels')).replace('</Relationships>', rels + '</Relationships>'));
  zip.file('[Content_Types].xml', (await read('[Content_Types].xml')).replace(/(<Types[^>]*>)/, '$1<Default Extension="fntdata" ContentType="application/x-fontdata"/>'));

  // Three checks on what pptxgenjs wrote, each a known cause of PowerPoint offering to "repair" a file.
  const DASHES = ['solid', 'dot', 'dash', 'lgDash', 'dashDot', 'lgDashDot', 'lgDashDotDot', 'sysDash', 'sysDot', 'sysDashDot', 'sysDashDotDot'];
  for (const name of Object.keys(zip.files).filter((x) => x.endsWith('.xml'))) {
    const xml = await read(name);
    const colour = xml.match(/<a:srgbClr val="((?![0-9A-Fa-f]{6}")[^"]*)"/);
    if (colour) throw new Error(name + ' has a colour that is not six hex digits: ' + colour[1]);
    const dash = [...xml.matchAll(/<a:prstDash val="([^"]*)"/g)].find((m) => !DASHES.includes(m[1]));
    if (dash) throw new Error(name + ' has a line dash PowerPoint does not know: ' + dash[1]);
    if (xml.includes('<c:crossesAt val="autoZero"/>')) zip.file(name, xml.replaceAll('<c:crossesAt val="autoZero"/>', '<c:crosses val="autoZero"/>'));
  }
  // Folder entries are not parts of the file; some cloud services trip over them.
  Object.keys(zip.files).forEach((name) => { if (zip.files[name].dir) delete zip.files[name]; });

  fs.writeFileSync(file, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 } }));
}

/* Shapes that belong to one diagram (their names start with the diagram's name and a colon) are wrapped
   in a group, so the diagram moves as one piece and can be ungrouped to edit it. */
function groupShapes(xml, groups) {
  const part = /<p:(sp|pic|cxnSp|graphicFrame)>[\s\S]*?<\/p:\1>/g;
  const all = [...xml.matchAll(part)].map((m) => ({ text: m[0], at: m.index, name: (/<p:cNvPr id="\d+" name="([^"]*)"/.exec(m[0]) || [])[1] || '' }));
  const prefix = (o) => { const g = groups.find((x) => o.name.startsWith(x.name + ': ')); return g && g.name; };
  let nextId = Math.max(1, ...[...xml.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => +m[1])) + 1;
  const found = [];
  for (let i = 0; i < all.length; i++) {
    const p = prefix(all[i]);
    if (!p) continue;
    let j = i;
    while (j + 1 < all.length && prefix(all[j + 1]) === p) j++;
    if (j > i) found.push({ from: i, to: j, name: p });
    i = j;
  }
  // work from the end so earlier positions stay valid
  found.reverse().forEach((g) => {
    const members = all.slice(g.from, g.to + 1);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    members.forEach((m) => {
      const off = /<a:off x="(-?\d+)" y="(-?\d+)"\/>/.exec(m.text), ext = /<a:ext cx="(\d+)" cy="(\d+)"\/>/.exec(m.text);
      if (!off || !ext) throw new Error('A grouped shape has no position: ' + m.name);
      x0 = Math.min(x0, +off[1]); y0 = Math.min(y0, +off[2]); x1 = Math.max(x1, +off[1] + +ext[1]); y1 = Math.max(y1, +off[2] + +ext[2]);
    });
    const start = members[0].at, last = members[members.length - 1], end = last.at + last.text.length;
    const box = '<a:off x="' + x0 + '" y="' + y0 + '"/><a:ext cx="' + (x1 - x0) + '" cy="' + (y1 - y0) + '"/><a:chOff x="' + x0 + '" y="' + y0 + '"/><a:chExt cx="' + (x1 - x0) + '" cy="' + (y1 - y0) + '"/>';
    const safe = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    const open = '<p:grpSp><p:nvGrpSpPr><p:cNvPr id="' + (nextId++) + '" name="' + safe(g.name) + '" descr="' + safe((groups.find((x) => x.name === g.name) || {}).about || g.name) + '"/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm>' + box + '</a:xfrm></p:grpSpPr>';
    xml = xml.slice(0, start) + open + xml.slice(start, end) + '</p:grpSp>' + xml.slice(end);
  });
  return xml;
}

if (require.main === module) {
  build().then((slides) => {
    const kb = Math.round(fs.statSync(OUT).size / 1024);
    console.log('wrote', OUT, kb + ' KB,', slides.length, 'slides');
    slides.forEach((s) => { const c = {}; s.items.forEach((it) => { c[it.type] = (c[it.type] || 0) + 1; }); console.log(' slide', String(s.n).padStart(2), JSON.stringify(c)); });
    const bad = slides.flatMap((s) => s.items.filter((it) => it.type === 'text' && it.check && Math.abs(it.check.h - it.check.want) > 1.5).map((it) => s.n + ':' + it.cls));
    if (bad.length) console.log(' note: text boxes whose measured height did not match the font metrics:', bad.join(', '));
  }).catch((e) => { console.error(e); process.exit(1); });
}
module.exports = { build, THEME };
