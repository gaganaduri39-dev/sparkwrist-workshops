/* Measures where the drawing sits inside each sticker, so a sticker can be stood exactly on the strip.
 *   node tools/bbox.js [name@rot ...]     e.g.  node tools/bbox.js rocket@-45
 * Writes media/openmoji/bbox.json: { "CODE": [left, top, right, bottom] } in the sticker's own 72-unit box,
 * and the same for each "CODE@rot" asked for (kept on later runs). kit.js reads it in place().
 * Each sticker is drawn once and the box is read off its pixels, so turned stickers come out tight too. */
const fs = require('fs'), os = require('os'), path = require('path'); const { execFileSync } = require('child_process'); const { chromium } = require('playwright');
const K = require('../kit.js'); const dir = path.join(__dirname, '..', 'media', 'openmoji'), out = path.join(dir, 'bbox.json');
(async () => {
  const old = fs.existsSync(out) ? JSON.parse(fs.readFileSync(out, 'utf8')) : {};
  const want = fs.readdirSync(dir).filter((f) => f.endsWith('.svg')).map((f) => f.slice(0, -4));
  for (const a of process.argv.slice(2)) { const [n, r] = a.split('@'); want.push((K.NAMES[n] || n) + '@' + Number(r)); }
  for (const k of Object.keys(old)) if (k.includes('@') && !want.includes(k)) want.push(k);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'bbox-')), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1100, height: 1100 } }), meta = {};
  for (const key of want) {
    const [code, rot] = key.split('@'); const st = K.sticker(code, 0, 0, 720, { rot: Number(rot || 0), edge: false });
    await p.setContent(`<body style="margin:0;background:transparent"><div id="s" style="width:${st.w}px;height:${st.h}px">${st.art.replace('<svg', '<svg width="100%" height="100%"')}</div></body>`);
    await (await p.$('#s')).screenshot({ path: path.join(tmp, key + '.png'), omitBackground: true }); meta[key] = (st.w - 720) / 2;
  }
  await b.close(); fs.writeFileSync(path.join(tmp, 'meta.json'), JSON.stringify(meta));
  const res = JSON.parse(execFileSync('python3', ['-c', `
import json, sys, os
from PIL import Image
d = sys.argv[1]; meta = json.load(open(os.path.join(d, 'meta.json'))); out = {}
for k, off in meta.items():
    box = Image.open(os.path.join(d, k + '.png')).split()[-1].point(lambda a: 255 if a > 24 else 0).getbbox()
    out[k] = [round((v - off) / 10, 2) for v in box]
print(json.dumps(out))`, tmp], { encoding: 'utf8', maxBuffer: 1 << 26 }));
  fs.rmSync(tmp, { recursive: true, force: true });
  fs.writeFileSync(out, '{\n' + Object.keys(res).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(res[k])}`).join(',\n') + '\n}\n'); console.log(Object.keys(res).length + ' stickers measured');
})();
