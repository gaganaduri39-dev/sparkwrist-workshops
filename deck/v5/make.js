/* Builds the deck from deck.js:  node make.js [--out=out/try]
 * -> SparkWrist-FBLA.pptx, .pdf, slide-N.png, contact.png, speaker-notes.md */
const fs = require('fs'), path = require('path'); const { execFileSync } = require('child_process');
const L = require('./lib.js');
// node make.js builds the 13 slides in deck.js; node make.js --deck=deck-30.js --out=out/30 builds the long version
const deck = require('./' + ((process.argv.slice(2).find((a) => a.startsWith('--deck=')) || '').slice(7) || 'deck.js'));
const outArg = (process.argv.slice(2).find((a) => a.startsWith('--out=')) || '').slice(6);
const out = path.resolve(__dirname, outArg || 'out'); fs.mkdirSync(out, { recursive: true });
const slides = deck.map((s, i) => ({ num: i + 1, bg: s.bg, items: s.items, notes: `${s.notes.who ? 'Speaker (suggested): ' + s.notes.who + '.\n\n' : ''}${s.notes.say}\n\n(${s.notes.seconds ? s.notes.seconds + ' seconds. ' : 'Not part of the 7 minutes. '}Covers: ${s.notes.covers}.)`, raw: s.notes }));
(async () => {
  const res = await L.build({ out, name: 'SparkWrist-FBLA', slides, title: 'SparkWrist Workshops' });
  let total = 0, md = '# SparkWrist Workshops: speaker notes\n\nAnything in [brackets] is a sample or a prompt. Replace it with the real number or words before presenting.\nThe speakers are a suggestion that follows who did what on the Planning Process slide: change them to suit you.\nThe rest of the 7 minutes is for changing slides, handing over and reading the quotes.\n\n';
  for (const s of slides) { total += s.raw.seconds; md += `## Slide ${s.num}: ${s.raw.title} (${s.raw.seconds ? s.raw.seconds + ' s' : 'backup, only if asked'})\n\n${s.raw.who ? '**Speaker (suggested): ' + s.raw.who + '**\n\n' : ''}${s.raw.say}\n\n*Rating sheet: ${s.raw.covers}*\n\n`; }
  md += `---\nTotal: ${total} seconds (${Math.floor(total / 60)} min ${total % 60} s).\n`;
  fs.writeFileSync(path.join(out, 'speaker-notes.md'), md);
  execFileSync('python3', ['-c', `
import sys
from PIL import Image
fs = sys.argv[2:]; ims = [Image.open(f) for f in fs]
w, h = 640, 360; cols = 3; rows = (len(ims) + cols - 1) // cols
sheet = Image.new('RGB', (cols * w + (cols + 1) * 12, rows * h + (rows + 1) * 12), (40, 40, 40))
for i, im in enumerate(ims):
    sheet.paste(im.resize((w, h)), (12 + (i % cols) * (w + 12), 12 + (i // cols) * (h + 12)))
sheet.save(sys.argv[1])`, path.join(out, 'contact.png'), ...res.pngs.sort((a, b) => Number(a.match(/slide-(\d+)/)[1]) - Number(b.match(/slide-(\d+)/)[1]))]);
  console.log(`Built ${slides.length} slides. Notes: ${total} s of 420.`);
})().catch((e) => { console.error(e); process.exit(1); });
