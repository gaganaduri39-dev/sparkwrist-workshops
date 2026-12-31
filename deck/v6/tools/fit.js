/* Does every text box hold its words, in our font and in the plain one Canva swaps in?
 *   node tools/fit.js          prints each box that is too full, or that gains a line in the plain font
 *   node tools/fit.js --canva  also writes out/canva/ : the deck as Canva will show it (Figtree swapped for Liberation Sans) */
const fs = require('fs'), path = require('path'); const { execFileSync } = require('child_process'); const { chromium } = require('playwright');
const L = require('../lib.js'), deck = require('../deck.js');
const HEAVY = /Black|ExtraBold|SemiBold|Bold/;
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); await p.setContent('<body></body>');
  const boxes = deck.flatMap((s, i) => s.items.filter((e) => e.text != null).map((e) => ({ slide: i + 1, name: e.name || '', w: e.w, h: e.h, size: e.size || 40, font: e.font || L.F.body, lineH: e.lineH || 1, sp: (e.spacing || 0) * 2,
    runs: (Array.isArray(e.text) ? e.text : [{ text: e.text }]).map((r) => ({ t: r.text, f: r.font || e.font || L.F.body, s: r.size || e.size || 40, br: !!r.breakLine })) })));
  const res = await p.evaluate(async ({ boxes, heavy }) => {
    const H = new RegExp(heavy); await Promise.all(['Figtree', 'Figtree Medium', 'Figtree SemiBold', 'Figtree ExtraBold', 'Figtree Black'].map((f) => document.fonts.load(`20px "${f}"`)));
    const run = (bx, plain) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:0;top:0;width:${bx.w}px;white-space:pre-wrap;letter-spacing:${bx.sp}px`;
      let para = document.createElement('div'); d.append(para);
      for (const r of bx.runs) { const s = document.createElement('span'); s.textContent = r.t; s.style.cssText = plain ? `font:${H.test(r.f) ? 700 : 400} ${r.s}px "Liberation Sans"` : `font:${r.s}px "${r.f}"`; s.style.lineHeight = String(bx.lineH * (plain ? 1.149 : 1.2)); para.append(s); if (r.br) { para = document.createElement('div'); d.append(para); } }
      for (const q of d.children) { const big = Math.max(...[...q.children].map((c) => parseFloat(c.style.fontSize)), 1); q.style.cssText = `font-size:${big}px;line-height:${bx.lineH * (plain ? 1.149 : 1.2)}`; }
      document.body.append(d); const range = document.createRange(); range.selectNodeContents(d); const lines = [...d.children].reduce((n, q) => n + Math.round(q.getBoundingClientRect().height / (parseFloat(q.style.fontSize) * parseFloat(q.style.lineHeight))), 0); const out = { h: d.getBoundingClientRect().height, lines, wide: d.scrollWidth > bx.w + 1 }; d.remove(); return out; };
    return boxes.map((bx) => ({ bx, a: run(bx, false), c: run(bx, true) }));
  }, { boxes, heavy: HEAVY.source });
  await b.close(); let bad = 0;
  for (const { bx, a, c } of res) { const words = bx.runs.map((r) => r.t).join('').slice(0, 60);
    const say = []; const one = a.lines === 1; if (a.h > bx.h + 2 && !one) say.push(`TOO FULL in Figtree ${Math.round(a.h)}/${bx.h}`); if (a.wide) say.push('WORD TOO WIDE in Figtree');
    if (c.h > bx.h + 2 && c.lines > 1) say.push(`too full in the plain font ${Math.round(c.h)}/${bx.h}`); if (c.wide) say.push('word too wide in the plain font'); if (c.lines > a.lines) say.push(`gains a line in the plain font (${a.lines} to ${c.lines})`);
    if (say.length) { bad++; console.log(`slide ${bx.slide}: "${words}" ${say.join('; ')}`); } }
  console.log(`${res.length} text boxes, ${bad} to look at`);
  if (process.argv.includes('--canva')) {
    const out = path.join(__dirname, '..', 'out', 'canva'); fs.mkdirSync(out, { recursive: true });
    execFileSync('python3', ['-c', `
import sys, zipfile, re
with zipfile.ZipFile(sys.argv[1]) as zin, zipfile.ZipFile(sys.argv[2], 'w', zipfile.ZIP_DEFLATED) as zout:
    for i in zin.infolist():
        d = zin.read(i.filename)
        if re.fullmatch(r'ppt/slides/slide\\d+\\.xml', i.filename):
            t = d.decode('utf8')
            def f(m):
                s = m.group(0); heavy = re.search(r'typeface="Figtree (Black|ExtraBold|SemiBold)"', s)
                s = re.sub(r'typeface="Figtree[^"]*"', 'typeface="Liberation Sans"', s)
                return re.sub(r' b="0"', ' b="1"', s, 1) if heavy and ' b="0"' in s else (s.replace('<a:rPr ', '<a:rPr b="1" ', 1) if heavy and ' b="' not in s else s)
            t = re.sub(r'<a:rPr .*?</a:rPr>', f, t, flags=re.S); d = t.encode('utf8')
        zout.writestr(i, d)`, path.join(__dirname, '..', 'out', 'SparkWrist-FBLA.pptx'), path.join(out, 'canva.pptx')]);
    execFileSync('python3', ['/root/.claude/skills/synced/0aec5dea-4816-4343-937d-1559e9b72ce2_a8ae585c-f5fa-4dbe-8ce2-261d44a790da/pptx/scripts/office/soffice.py', '--headless', '--convert-to', 'pdf', '--outdir', out, path.join(out, 'canva.pptx')], { stdio: 'ignore' });
    execFileSync('bash', ['-c', `cd "${out}" && rm -f c-*.png && pdftoppm -png -scale-to-x 1280 -scale-to-y 720 canva.pdf c && python3 -c "
from PIL import Image; import glob
fs=sorted(glob.glob('c-*.png')); s=Image.new('RGB',(1968,1872),(40,40,40))
for i,f in enumerate(fs): s.paste(Image.open(f).resize((640,360),Image.LANCZOS),(12+(i%3)*652,12+(i//3)*372))
s.save('sheet.png')"`]);
    console.log('wrote out/canva/sheet.png');
  }
})().catch((e) => { console.error(String(e.message).slice(0, 900)); process.exit(1); });
