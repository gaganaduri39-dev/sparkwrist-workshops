/* Builds the deck from slides/sNN.js.
 *
 *   node build.js                     every slides/sNN.js that exists, in number order
 *                                     -> out/SparkWrist-FBLA.pptx, .pdf, out/slide-N.png, out/contact.png, out/speaker-notes.md
 *   node build.js 4 6 --out=out/try-x only slides 4 and 6, into their own folder (PNG names keep the slide numbers),
 *                                     so several designers can render at the same time without clashing.
 *                                     With numbers but no --out, the folder is out/try-<numbers>.
 *
 * A slide file exports { bg, items, notes } where notes = { seconds, covers, say }.
 * Run from anywhere; paths are resolved from this folder. */
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const L = require('./lib.js');

const args = process.argv.slice(2);
const nums = args.filter((a) => /^\d+$/.test(a)).map(Number);
const outArg = (args.find((a) => a.startsWith('--out=')) || '').slice(6);
const dir = path.join(__dirname, 'slides');
let pick = fs.readdirSync(dir).filter((f) => /^s\d\d\.js$/.test(f)).map((f) => ({ n: Number(f.slice(1, 3)), f })).sort((a, b) => a.n - b.n);
if (nums.length) pick = pick.filter((p) => nums.includes(p.n));
if (!pick.length) { console.error('No slide files match.'); process.exit(1); }
const out = outArg ? path.resolve(__dirname, outArg) : path.join(__dirname, 'out', nums.length ? 'try-' + nums.join('-') : '');
const full = !nums.length;
fs.mkdirSync(out, { recursive: true });

function notesText(n, num) {
  if (!n) return '';
  if (typeof n === 'string') return n;
  return `${n.say}\n\n(${n.seconds} seconds. Covers: ${n.covers}.)`;
}

const slides = pick.map(({ n, f }) => {
  const m = require(path.join(dir, f));
  if (!m.items || !m.bg) throw new Error(`${f} must export { bg, items, notes }`);
  return { num: n, bg: m.bg, items: m.items, notes: notesText(m.notes, n), raw: m.notes };
});

(async () => {
  const res = await L.build({ out, name: 'SparkWrist-FBLA', slides, title: 'SparkWrist Workshops' });
  // name each picture after its slide number (two steps, so slide-2 -> slide-3 cannot overwrite slide-3)
  const tmp = res.pngs.map((p, i) => { const t = path.join(out, `_r${i}.png`); fs.renameSync(p, t); return t; });
  const pngs = tmp.map((t, i) => { const f = path.join(out, `slide-${slides[i].num}.png`); fs.renameSync(t, f); return f; });

  // speaker notes, with the running time
  let total = 0, md = '# SparkWrist Workshops: speaker notes\n\n';
  for (const s of slides) {
    const r = s.raw || {};
    total += r.seconds || 0;
    md += `## Slide ${s.num}${r.title ? ': ' + r.title : ''} (${r.seconds || '?'} s)\n\n${r.say || s.notes}\n\n*Rubric: ${r.covers || ''}*\n\n`;
  }
  md += `---\nTotal: ${total} seconds (${Math.floor(total / 60)} min ${total % 60} s).\n`;
  fs.writeFileSync(path.join(out, 'speaker-notes.md'), md);

  // a contact sheet of whatever was built, to compare slides side by side
  try {
    execFileSync('python3', ['-c', `
import sys
from PIL import Image
fs = sys.argv[2:]; ims = [Image.open(f) for f in fs]
w, h = 640, 360; cols = min(3, len(ims)); rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * w + (cols + 1) * 12, rows * h + (rows + 1) * 12), (40, 40, 40))
for i, im in enumerate(ims):
    sheet.paste(im.resize((w, h)), (12 + (i % cols) * (w + 12), 12 + (i // cols) * (h + 12)))
sheet.save(sys.argv[1])`, path.join(out, 'contact.png'), ...pngs]);
  } catch (e) { console.log('contact sheet skipped: ' + e.message.split('\n')[0]); }

  console.log(`\nBuilt ${slides.length} slide(s) into ${out}\n` + pngs.join('\n') + `\nNotes: ${total} s` + (full ? ` of 420 s planned` : ''));
})().catch((e) => { console.error(e); process.exit(1); });
