/* Does every real text box hold its words, in our fonts and in the plain one Canva swaps in?
 *   node tools/fit.js          prints each box that is too full, or that gains a line in the plain font
 *   node tools/fit.js --canva  also writes out/canva/ : the deck as Canva shows it (all our fonts swapped for a plain one, nothing moving) */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), L = require('../lib'), kit = require('../kit');
const all = fs.readdirSync(L.here('slides')).filter((f) => /^\d+\.js$/.test(f)).sort().map((f) => require('../slides/' + f)(kit)), HEAVY = /Black/;
(async () => {
  const boxes = all.flatMap((s, i) => s.items.filter((e) => e.text != null).map((e) => ({ slide: i + 1, x: e.x, y: e.y, w: e.w, h: e.h, lh: e.lh || 1, track: (e.track || 0) * 2, size: e.size || 36, va: e.valign,
    runs: (Array.isArray(e.text) ? e.text : [{ text: e.text }]).map((r) => ({ t: r.text, f: r.font || e.font || L.F.body, s: r.size || e.size || 36, b: !HEAVY.test(r.font || e.font || '') && (r.bold != null ? !!r.bold : !!e.bold), br: !!r.br })) })));
  const res = await L.browser(async (b) => { const p = await b.newPage(), f = L.here('out', 'fit.html'); fs.writeFileSync(f, `<!doctype html><meta charset=utf8><style>${L.CSS()}</style><body></body>`); await p.goto('file://' + f);
    const out = await p.evaluate(async ({ boxes, heavy }) => {
      const H = new RegExp(heavy); await Promise.all([...new Set(boxes.flatMap((b) => b.runs.map((r) => r.f)))].flatMap((f) => [400, 700].map((w) => document.fonts.load(`${w} 20px "${f}"`))));
      const run = (bx, plain) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:0;top:0;width:${bx.w}px;white-space:pre-wrap;letter-spacing:${bx.track}px`; let q = document.createElement('div'); d.append(q);
        for (const r of bx.runs) { const s = document.createElement('span'); s.textContent = r.t; s.style.cssText = plain ? `font:${H.test(r.f) || r.b ? 700 : 400} ${r.s}px "Liberation Sans"` : `font:${r.b ? 700 : 400} ${r.s}px "${r.f}"`; s.style.lineHeight = 'inherit'; q.append(s); if (r.br) { q = document.createElement('div'); d.append(q); } }
        for (const c of d.children) { const big = Math.max(...[...c.children].map((s) => parseFloat(s.style.fontSize)), 1); c.style.cssText = `font-size:${big}px;line-height:${bx.lh * (plain ? 1.149 : 1.088)}`; }
        document.body.append(d); const lines = [...d.children].map((c) => Math.round(c.getBoundingClientRect().height / (parseFloat(c.style.fontSize) * parseFloat(c.style.lineHeight)))), o = { h: d.getBoundingClientRect().height, lines: lines.reduce((a, n) => a + n, 0), wide: d.scrollWidth > bx.w + 1 }; d.remove(); return o; };
      return boxes.map((bx) => ({ bx, a: run(bx, false), c: run(bx, true) }));
    }, { boxes, heavy: HEAVY.source }); fs.unlinkSync(f); return out; });
  let bad = 0;
  for (const { bx, a, c } of res) { const say = [];
    if (a.h > bx.h + 8 && a.lines > 1) say.push(`TOO FULL ${Math.round(a.h)}/${bx.h}`); if (a.wide) say.push('WORD TOO WIDE');
    if (c.h > bx.h + 8 && c.lines > 1) say.push(`plain font: too full ${Math.round(c.h)}/${bx.h}`); if (c.wide) say.push('plain font: word too wide'); if (c.lines > a.lines) say.push(`plain font: ${a.lines} to ${c.lines} lines`);
    if (say.length) { bad++; console.log(`slide ${bx.slide}: "${bx.runs.map((r) => r.t).join('|').slice(0, 64)}" ${say.join('; ')}`); } }
  console.log(`${res.length} text boxes, ${bad} to look at`);
  if (process.argv.includes('--canva')) {
    const out = L.here('out', 'canva'), sk = '/root/.claude/skills/synced/0aec5dea-4816-4343-937d-1559e9b72ce2_a8ae585c-f5fa-4dbe-8ce2-261d44a790da/pptx/scripts/office/soffice.py'; fs.mkdirSync(out, { recursive: true });
    execFileSync('python3', ['-c', `
import sys, zipfile, re
with zipfile.ZipFile(sys.argv[1]) as zin, zipfile.ZipFile(sys.argv[2], 'w', zipfile.ZIP_DEFLATED) as zout:
    for i in zin.infolist():
        d = zin.read(i.filename)
        if re.fullmatch(r'ppt/slides/slide\\d+\\.xml', i.filename):
            t = d.decode('utf8'); t = re.sub(r'<p:timing>.*?</p:timing>', '', t, flags=re.S)
            def f(m):
                s = m.group(0); heavy = re.search(r'typeface="Archivo Black"', s); s = re.sub(r'typeface="Archivo[^"]*"', 'typeface="Liberation Sans"', s)
                if not heavy: return s
                return s.replace(' b="0"', ' b="1"', 1) if ' b="0"' in s else (s if ' b="1"' in s else s.replace('<a:rPr ', '<a:rPr b="1" ', 1))
            t = re.sub(r'<a:rPr .*?</a:rPr>', f, t, flags=re.S); d = t.encode('utf8')
        zout.writestr(i, d)`, L.here('out', 'SparkWrist-FBLA.pptx'), path.join(out, 'canva.pptx')]);
    execFileSync('python3', [sk, '--headless', '--convert-to', 'pdf', '--outdir', out, path.join(out, 'canva.pptx')], { stdio: 'ignore' });
    for (const f of fs.readdirSync(out)) if (/^slide-/.test(f)) fs.unlinkSync(path.join(out, f));
    execFileSync('pdftoppm', ['-png', '-scale-to-x', '1280', '-scale-to-y', '720', path.join(out, 'canva.pdf'), path.join(out, 'slide')]); console.log('wrote out/canva/');
  }
})().catch((e) => { console.error(String(e.stack).slice(0, 1200)); process.exit(1); });
