// Lays slide pictures out as one contact sheet, each with its slide number.
// Run it with:  node deck/build/contact.js <output.png> <columns> <picture> <picture> ...
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [out, cols, ...files] = process.argv.slice(2);
  const cell = 640, gap = 14, width = cols * cell + (+cols + 1) * gap;
  const mime = (f) => (/\.jpe?g$/i.test(f) ? 'image/jpeg' : 'image/png');
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width, height: 400 } })).newPage();
  await p.setContent('<body style="margin:0;padding:' + gap + 'px;background:#13294B;display:grid;grid-template-columns:repeat(' + cols + ',' + cell + 'px);gap:' + gap + 'px">' +
    files.map((f, i) => '<div><img src="data:' + mime(f) + ';base64,' + fs.readFileSync(f).toString('base64') + '" style="display:block;width:100%;border-radius:8px">' +
      '<div style="color:#FFD23F;font:700 22px sans-serif;padding:6px 4px 2px">' + (i + 1) + '</div></div>').join('') + '</body>');
  await p.waitForTimeout(300); await p.screenshot({ path: out, fullPage: true }); await b.close();
  console.log('wrote', out, files.length, 'slides');
})();
