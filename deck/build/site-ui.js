// Loads the website's own drawing code (js/ui.js) in memory, so the deck's artwork is drawn by the
// same functions as the site. Nothing in the site folder is changed.
const fs = require('fs'), vm = require('vm'), path = require('path');
const SITE = path.join(__dirname, '..', '..'); // the website's folder (two levels up from deck/build)
const box = { window: {} };
vm.createContext(box);
vm.runInContext(fs.readFileSync(SITE + '/js/content.js', 'utf8'), box);
let ui = fs.readFileSync(SITE + '/js/ui.js', 'utf8');
const RET = 'return { esc, ph, isPh, fill, logo, icon, shield, sparky, art, scene, island, thisWeek, weekDate };';
if (!ui.includes(RET)) throw new Error('js/ui.js has changed: update site-ui.js');
ui = ui.replace(RET, RET.replace(' };', ', land, poly, flagProp, signProp, laptopProp, blocksProp, shieldProp, canProp, waves, bot, SHIELD, BOLT, PATHS, INK, LANDS };'));
vm.runInContext(ui + '\n;this.UI = UI;', box);
module.exports = { UI: box.UI, SPARK: box.window.SPARK };
