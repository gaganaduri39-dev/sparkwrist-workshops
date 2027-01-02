/* node shrink.js files…   makes big see-through pictures small (256 colours, soft shadows kept smooth) when that saves a lot */
const fs = require('fs'); let sharp; try { sharp = require('sharp'); } catch (e) { console.error('sharp is not installed: pictures stay as they are (npm i sharp)'); process.exit(0); }
(async () => {
  await Promise.all(process.argv.slice(2).map(async (f) => {
    const n = fs.statSync(f).size; if (n < 90000) return;
    const b = await sharp(f).png({ palette: true, quality: 92, effort: 8, dither: 1 }).toBuffer();
    if (b.length < n * .75) fs.writeFileSync(f, b);
  }));
})();
