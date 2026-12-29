// Lists every [bracketed] sample on the slides, slide by slide -> SAMPLES-TO-REPLACE.md
const fs = require('fs'); const deck = require('./deck.js');
const flat = (t) => Array.isArray(t) ? t.map((r) => r.text).join('') : String(t);
let md = '# Samples to replace before presenting\n\nEverything below is in [brackets] on the slides. Each one is a sample or a prompt, not a fact. Replace it with the real number or words.\n\n';
deck.forEach((s, i) => {
  const found = [];
  for (const it of s.items) if (it.text != null) { const t = flat(it.text).replace(/\n/g, ' '); if (/\[/.test(t)) found.push(t); }
  const charts = s.items.filter((it) => it.chart).map((it) => `${it.name}: ${it.data[0].labels.map((l, k) => `${l} ${it.data[0].values[k]}`).join(', ')} (right-click the chart, Edit Data)`);
  if (found.length || charts.length) md += `## Slide ${i + 1}: ${s.notes.title}\n\n${found.map((f) => `- ${f}`).join('\n')}${found.length && charts.length ? '\n' : ''}${charts.map((c) => `- Chart numbers. ${c}`).join('\n')}\n\n`;
});
const photos = deck.flatMap((s, i) => s.items.filter((it) => it.rect && /^PHOTO:/.test(it.name || '')).map((it) => `- Slide ${i + 1}: ${it.name.replace('PHOTO: ', '')}`));
md += `## Photos to add\n\n${photos.join('\n')}\n`;
fs.writeFileSync(__dirname + '/SAMPLES-TO-REPLACE.md', md); console.log(md.split('\n').length + ' lines');
