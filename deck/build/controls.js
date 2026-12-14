// Does the deck move with keys and clicks, work offline, and print one slide per page with backgrounds?
// Run it with:  node deck/build/controls.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), os = require('os');
const FILE = path.join(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch();
  const reqs = [];
  const c = await b.newContext({ viewport: { width: 1280, height: 800 }, offline: true });
  const p = await c.newPage();
  p.on('request', (r) => { if (!r.url().startsWith('file:') && !r.url().startsWith('data:')) reqs.push(r.url()); });
  await p.goto('file://' + FILE);
  const cur = () => p.evaluate(() => document.querySelector('.slide.on').dataset.n + ' (scale ' + getComputedStyle(document.documentElement).getPropertyValue('--k').trim().slice(0, 5) + ')');
  console.log('start:', await cur());
  await p.keyboard.press('ArrowRight'); console.log('ArrowRight:', await cur());
  await p.mouse.click(900, 400); console.log('click:', await cur());
  await p.keyboard.press('ArrowLeft'); console.log('ArrowLeft:', await cur());
  await p.mouse.click(40, 400); console.log('click left edge:', await cur());
  console.log('network requests while offline:', reqs.length);
  const html = fs.readFileSync(FILE, 'utf8');
  console.log('external links in file:', (html.match(/(src|href)\s*=\s*["']?https?:|url\(\s*["']?https?:|@import/g) || []).length, '| any http text:', [...new Set(html.match(/https?:\/\/[^\s"')<]+/g) || [])].join(' ') || 'none');
  const tmp = path.join(os.tmpdir(), 'sparkwrist-deck-test.pdf');
  await p.pdf({ path: tmp, width: '1920px', height: '1080px', printBackground: true });
  const pdf = fs.readFileSync(tmp);
  console.log('pdf pages:', (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length, 'size', (pdf.length / 1024).toFixed(0) + ' KB');
  await b.close();
})();
