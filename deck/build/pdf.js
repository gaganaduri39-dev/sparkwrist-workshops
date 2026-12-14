// Writes deck/SparkWrist-FBLA.pdf from the web deck: one slide per page, backgrounds included.
// Run it with:  node deck/build/pdf.js
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const DECK = path.join(__dirname, '..', 'index.html'), OUT = path.join(__dirname, '..', 'SparkWrist-FBLA.pdf');
(async () => {
  const b = await chromium.launch();
  const p = await (await b.newContext({ viewport: { width: 1920, height: 1080 }, offline: true })).newPage();
  await p.goto('file://' + DECK);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.pdf({ path: OUT, width: '1920px', height: '1080px', printBackground: true });
  await b.close();
  const pdf = fs.readFileSync(OUT);
  console.log('wrote', OUT, Math.round(pdf.length / 1024) + ' KB,', (pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length, 'pages');
})();
