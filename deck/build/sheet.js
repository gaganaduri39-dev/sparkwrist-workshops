// Stack a few images into one picture.
// Run it with:  node deck/build/sheet.js <output.png> <width> <image> <image> ...
const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const [out, w, ...files] = process.argv.slice(2);
  const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: +w, height: 400 } })).newPage();
  await p.setContent('<body style="margin:0;background:#fff">' + files.map((f) => `<img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}" style="display:block;width:${w}px;border-bottom:6px solid #13294B">`).join('') + '</body>');
  await p.waitForTimeout(300); await p.screenshot({ path: out, fullPage: true }); await b.close();
})();
