// Puts the deck together: one self-contained file (deck/index.html) with the styles, slides, script and fonts inside it.
// Run it with:  node deck/build/build.js
//   deck.css   the look            deck.js    the numbers (FACTS), charts, wristband strip and slide controls
//   slides.js  the slides          site-ui.js loads the website's own drawing code so the artwork matches the site
// Editing deck/index.html by hand also works, but running this again will replace those edits.
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..');
const css = fs.readFileSync(__dirname + '/deck.css', 'utf8');
const js = fs.readFileSync(__dirname + '/deck.js', 'utf8');
const cut = js.indexOf('\n(function () {');
const facts = js.slice(0, cut).trim(), run = js.slice(cut).trim();
const slides = require('./slides.js');
const fonts = JSON.parse(fs.readFileSync(__dirname + '/fonts/fonts.json', 'utf8')).map((f) =>
  `@font-face{font-family:"${f.family}";font-style:normal;font-weight:${f.weight};font-display:block;src:url(data:font/woff2;base64,${fs.readFileSync(__dirname + '/fonts/' + f.file).toString('base64')}) format("woff2")}`).join('\n');
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>SparkWrist Workshops: FBLA Event Planning</title>
<!--
  SparkWrist Workshops. FBLA Event Planning presentation.
  Open this file in a browser. Arrow keys or a click move between slides. Press F for full screen.
  It works with no internet: the styles, the script and the fonts are all inside this file.
  To save a PDF: print from the browser (Ctrl or Cmd + P), choose "Save as PDF", and turn on "Background graphics".
  To change a number: edit the list called FACTS just below. The slides and charts update by themselves.
-->
<style>
${css}
</style>
</head>
<body>
<script>
${facts}
</script>

<div id="stage">

${slides.join('\n\n')}

</div>

<script>
${run}
</script>

<!-- The fonts, stored inside the file so the deck works offline. Baloo 2, Atkinson Hyperlegible Next and
     Atkinson Hyperlegible Mono, all under the SIL Open Font License. Nothing below this line needs editing. -->
<style id="fonts">
${fonts}
</style>
</body>
</html>
`;
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(OUT + '/index.html', html);
console.log('wrote', OUT + '/index.html', (html.length / 1024).toFixed(0) + ' KB,', slides.length, 'slides');
