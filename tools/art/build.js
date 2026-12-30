/* Builds the site's artwork from published sets. Nothing here is drawn: each picture is taken from its set as it is
 * and only its colours are swapped for ours.
 *   node tools/art/build.js <folder with the three sources>
 * Sources (see assets/art/README.md for the licences):
 *   stickies.json   the "icons.json" of the npm package @iconify-json/streamline-stickies-color
 *   hero-patterns/  the npm package hero-patterns (its CommonJS build is also in deck/v5/vendor)
 *   can.svg         https://api.iconify.design/uix/canned-tomatoes.svg                                            */
const fs = require('fs'), path = require('path');
const src = process.argv[2], root = path.join(__dirname, '..', '..'), out = path.join(root, 'assets', 'art');
const NAVY = '#13294B', BLUE = '#2F6FEB', YELLOW = '#FFD23F', SKY = '#A9C8FF';

// 1. Stickies. Its colours: black outline, pink, yellow, cyan, white.
const MAP = { '#231f20': NAVY, '#191919': NAVY, '#ff52a1': BLUE, '#ffe236': YELLOW, '#48eeff': SKY };
const ART = { coding: 'coding', code: 'programming', laptop: 'labtop', key: 'key', shield: 'safety', school: 'school', backpack: 'backpack', phish: 'view-mail',
  send: 'sent-from-computer', server: 'server-network', arrows: 'keyboard-direction', window: 'app-window', reward: 'reward', medal: 'medal', degree: 'education-degree',
  research: 'library-research', schedule: 'date-time-setting', clock: 'time', qr: 'qr-code', rocket: 'rocket-launch-chart', cursor: 'cursor', search: 'search',
  help: 'help', mail: 'mail', switches: 'control', check: 'validation-1', cross: 'cancel-2', cloud: 'cloud-data-transfer', web: 'online-information', books: 'book-library',
  pen: 'pen', phone: 'mobile-phone', power: 'on-off-1', wrench: 'wrench', passport: 'passport', plant: 'plant-1', compass: 'compass-1', shop: 'shop-store' };
const set = JSON.parse(fs.readFileSync(path.join(src, 'stickies.json'), 'utf8'));
for (const [name, from] of Object.entries(ART)) {
  const ic = set.icons[from]; if (!ic) throw new Error('No ' + from);
  const w = ic.width || set.width, h = ic.height || set.height, body = ic.body.replace(/(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, (m, k, v) => `${k}="${MAP[v.toLowerCase()] || v}"`);
  fs.writeFileSync(path.join(out, name + '.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 8}" height="${h * 8}">${body}</svg>\n`);
}

// 2. Hero Patterns, as files for CSS backgrounds.
const HP = require(path.join(root, 'deck', 'v5', 'vendor', 'hero-patterns.cjs.js'));
for (const [name, pattern, ink, alpha] of [['pattern-shapes', 'randomShapes', BLUE, 0.3], ['pattern-circuit', 'circuitBoard', BLUE, 0.28], ['pattern-shapes-yellow', 'randomShapes', NAVY, 0.1], ['pattern-shapes-blue', 'randomShapes', '#FFFFFF', 0.13], ['pattern-food', 'iLikeFood', BLUE, 0.3]]) {
  const data = HP[pattern](ink, alpha).match(/^url\(["']?data:image\/svg\+xml,(.*?)["']?\)$/s)[1];
  fs.writeFileSync(path.join(out, name + '.svg'), decodeURIComponent(data) + '\n');
}

// 3. The can. Its set draws it as an outline in four pieces (lid, body, tomato, stalk); each piece takes one of our colours.
const can = fs.readFileSync(path.join(src, 'can.svg'), 'utf8'), pieces = [...can.matchAll(/<path d="([^"]+)"\/>/g)].map((m) => m[1]);
if (pieces.length !== 4) throw new Error('The can has changed: ' + pieces.length + ' pieces');
const WAYS = { blue: [SKY, BLUE, YELLOW, NAVY], yellow: ['#FFFFFF', YELLOW, BLUE, NAVY], white: [SKY, '#FFFFFF', BLUE, NAVY], sky: ['#FFFFFF', SKY, BLUE, NAVY],
  wait: ['#1F3B6E', '#1A3260', '#1F3B6E', '#35568F'], 'wait-blue': ['#3E79EC', '#2862D4', '#3E79EC', '#1D4FB4'] }   // the last two: a can nobody has donated yet, on navy and on blue;
for (const [name, [lid, body, fruit, line]] of Object.entries(WAYS)) fs.writeFileSync(path.join(root, 'assets', 'cans', `can-${name}.svg`),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3.75 2.5 16.5 19.25" width="66" height="77"><g stroke="${line}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path fill="${body}" d="${pieces[1]}"/><path fill="${lid}" d="${pieces[0]}"/><path fill="${fruit}" d="${pieces[2]}"/><path fill="none" d="${pieces[3]}"/></g></svg>\n`);
console.log(fs.readdirSync(out).length + ' files in assets/art, ' + Object.keys(WAYS).length + ' cans');
