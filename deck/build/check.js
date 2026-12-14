// Checks every slide at 1920 x 1080: text under 28px, text off the slide or too near an edge,
// text running into the wristband strip, text overlapping other text or artwork, and weak contrast.
// Run it with:  node deck/build/check.js
const { chromium } = require('playwright');
const path = require('path');
const DECK = 'file://' + path.join(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 }, offline: true })).newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(DECK);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  const ns = await p.evaluate(() => [...document.querySelectorAll('.slide')].map((x) => x.dataset.n));
  const rep = [];
  for (const n of ns) {
    await p.evaluate((h) => { location.hash = h; }, n); await p.waitForTimeout(120);
    rep.push(...await p.evaluate(() => {
    const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const parse = (s) => { const m = /rgba?\(([^)]+)\)/.exec(s || ''); if (!m) return null; const a = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return { rgb: a.slice(0, 3), a: a.length > 3 ? a[3] : 1 }; };
    const hex = (h) => { h = h.replace('#', ''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
    const ratio = (x, y) => { const a = lum(x), c = lum(y); return (Math.max(a, c) + 0.05) / (Math.min(a, c) + 0.05); };
    const out = [];
    document.querySelectorAll('.slide.on').forEach((slide) => {
      const n = slide.dataset.n, issues = [], items = [];
      const slideBg = parse(getComputedStyle(slide).backgroundColor).rgb;
      const tw = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = tw.nextNode())) {
        const text = node.textContent.replace(/\s+/g, ' ').trim();
        if (!text) continue;
        const el = node.parentElement;
        if (el.closest('.sr, title, defs, script, style')) continue;
        const cs = getComputedStyle(el), svg = el instanceof SVGElement;
        let rects;
        if (svg) { const r = el.getBoundingClientRect(); rects = [r]; }
        else { const rg = document.createRange(); rg.selectNodeContents(node); rects = [...rg.getClientRects()]; }
        rects = rects.filter((r) => r.width > 1 && r.height > 1);
        if (!rects.length) continue;
        let size = parseFloat(cs.fontSize);
        if (svg) { const m = el.getScreenCTM(); size *= Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)); }
        // colour and what it sits on
        const fg = parse(svg ? cs.fill : cs.color).rgb;
        let bg = null, a = el;
        while (a && a !== slide && !bg) {
          if (a.getAttribute && a.getAttribute('data-bg')) bg = hex(a.getAttribute('data-bg'));
          else if (!(a instanceof SVGElement)) { const c = parse(getComputedStyle(a).backgroundColor); if (c && c.a > 0.9) bg = c.rgb; }
          a = a.parentElement;
        }
        bg = bg || slideBg;
        const baloo = /Baloo/.test(cs.fontFamily);
        // trim the line box down to roughly where the letters are, so tight headings don't count as overlapping
        const ink = rects.map((r) => ({ l: r.left, r: r.right, t: r.top + r.height * (svg ? 0.1 : baloo ? 0.27 : 0.16), b: r.bottom - r.height * (svg ? 0.1 : baloo ? 0.16 : 0.1) }));
        items.push({ text: text.slice(0, 40), el, size: Math.round(size * 10) / 10, cr: Math.round(ratio(fg, bg) * 100) / 100, rects, ink, band: !!el.closest('.band'), weight: +cs.fontWeight });
      }
      items.forEach((it) => {
        if (it.size < 28) issues.push(`SMALL ${it.size}px "${it.text}"`);
        const need = it.size >= 56 ? 3 : 4.5;
        if (it.cr < need) issues.push(`CONTRAST ${it.cr}:1 (needs ${need}) "${it.text}"`);
        it.ink.forEach((r) => {
          if (r.l < 0 || r.r > 1920 || r.t < 0 || r.b > 1080) issues.push(`OFF SLIDE "${it.text}"`);
          else if (!it.band && (r.l < 80 || r.r > 1840 || r.t < 40)) issues.push(`NEAR EDGE ${Math.round(r.l)}..${Math.round(r.r)} "${it.text}"`);
        });
        if (!it.band && it.ink.some((r) => r.b > 972)) issues.push(`INTO THE STRIP "${it.text}"`);
      });
      const hit = (x, y) => x.l < y.r - 3 && y.l < x.r - 3 && x.t < y.b - 3 && y.t < x.b - 3;
      for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
        if (items[i].el.contains(items[j].el) || items[j].el.contains(items[i].el)) continue;
        if (items[i].ink.some((x) => items[j].ink.some((y) => hit(x, y)))) issues.push(`TEXT OVERLAP "${items[i].text}" / "${items[j].text}"`);
      }
      // text against artwork: ask the browser what is actually painted under and around each run of text
      const isArt = (e) => e instanceof SVGElement && e.tagName !== 'svg' && e.tagName !== 'text' && e.tagName !== 'tspan' && !e.closest('.band, .chart');
      items.filter((it) => !it.band && !(it.el instanceof SVGElement)).forEach((it) => {
        let art = null;
        it.ink.forEach((r) => { for (let x = r.l - 14; x <= r.r + 14 && !art; x += 7) for (let y = r.t - 10; y <= r.b + 10 && !art; y += 7) { const found = document.elementsFromPoint(x, y).find(isArt); if (found) art = found; } });
        if (art) issues.push(`TEXT OVER ARTWORK "${it.text}" / ${(art.closest('svg').getAttribute('class') || 'svg')}`);
      });
      const sizes = items.filter((it) => !it.band).map((it) => it.size);
      out.push({ n, lit: slide.dataset.lit, marksLit: slide.querySelectorAll('.band .mark.lit').length, texts: items.length, smallest: Math.min(...sizes), lowestContrast: Math.min(...items.map((it) => it.cr)), issues: [...new Set(issues)] });
    });
    return out;
  }));
  }
  rep.forEach((r) => console.log(`slide ${r.n}: ${r.texts} text runs, smallest ${r.smallest}px, lowest contrast ${r.lowestContrast}:1, marks lit ${r.marksLit}/8 (expected ${r.lit})` + (r.issues.length ? '\n   ' + r.issues.join('\n   ') : '\n   no issues')));
  console.log('page errors:', errs);
  await b.close();
})();
