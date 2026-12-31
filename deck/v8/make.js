/* node make.js            builds the whole deck into out/
 * node make.js 4 7        builds only those slides into out/part/ (fast, for looking while designing)
 * node make.js film       the preview video
 * node make.js film 4 7   films only those slides again and puts them into the video
 * node make.js film quick small and choppy, only for checking the order */
const fs = require('fs'), path = require('path'), L = require('./lib'), kit = require('./kit');
const args = process.argv.slice(2), film = args[0] === 'film', only = args.filter((a) => /^\d+$/.test(a)).map(Number);
const all = fs.readdirSync(L.here('slides')).filter((f) => /^\d+\.js$/.test(f)).sort();
const pick = only.length ? all.filter((f) => only.includes(parseInt(f, 10))) : all;
/* A slide has two halves. `press: 1900` on a slide means: whatever starts at 1900 ms or later waits for one press of the key. */
const halves = (s) => (s.press == null ? s : { ...s, items: s.items.map((el) => (el.fx ? { ...el, fx: [].concat(el.fx).map((f) => ((f.at || 0) >= s.press ? { ...f, at: f.at - s.press, press: 1 } : f)) } : el)) });
const slides = pick.map((f) => { const no = parseInt(f, 10); return { ...halves(require('./slides/' + f)(kit)), no, notes: require('./notes').text(no) }; });
(async () => {
  const out = L.here('out', only.length ? 'part' + (only.length < 4 ? only.join('-') : '') : '.');
  if (film) return console.log(await L.film(args.includes('quick') ? { out: L.here('out', 'quick'), name: 'quick', slides, fps: 6, width: 640, hold: 400 } : { out: L.here('out'), name: 'SparkWrist-preview', slides }));
  await L.build({ out, name: 'SparkWrist-FBLA', slides, title: 'SparkWrist Workshops' });
  console.log(out);
})().catch((e) => { console.error(e); process.exit(1); });
