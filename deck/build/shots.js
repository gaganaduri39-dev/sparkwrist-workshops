// Screenshot every slide at 1920 x 1080, straight from the file (no server, no internet).
// Run it with:  node deck/build/shots.js <folder for the pictures>
const { chromium } = require('playwright');
const path = require('path');
const DECK = 'file://' + path.join(__dirname, '..', 'index.html');
const out = process.argv[2] || path.join(require('os').tmpdir(), 'sparkwrist-deck-shots');
require('fs').mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ viewport: { width: 1920, height: 1080 }, offline: true });
  const p = await c.newPage();
  const errs = []; p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); p.on('pageerror', (e) => errs.push('PAGE ' + e.message));
  await p.goto(DECK);
  await p.evaluate(() => document.fonts.ready);
  const ns = await p.evaluate(() => [...document.querySelectorAll('.slide')].map((s) => s.dataset.n));
  for (const n of ns) {
    await p.goto(DECK + '#' + n);
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${out}/slide-${String(n).padStart(2, '0')}.png` });
  }
  console.log('saved to', out, '| slides', ns.join(','), '| fonts', await p.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family).join(', ')), '| errors', errs);
  await b.close();
})();
