/* Slide 8: LEGAL AND RISK MANAGEMENT. Sunset (coral sky, navy type).
 * The title is stacked big in the top-left corner. The sun sits half set behind the middle of the desk, and the
 * safety plan is written on it in navy, kept well inside its edge: "No one waits outside." and one sentence.
 * Hero on the right: a clipboard standing on the desk holding our legal checklist as real text (the parent permission
 * form is signed; contracts, insurance and permits are prompts for the students to fill in).
 * On the floor at the end of the desk, a backpack: the students wait inside with their bags. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// The clipboard (drawn in 560 x 830 units), its paper blank so the checklist on it is real, editable text.
const CB = { x: 1336, y: 0, w: 548, h: 812 };
CB.y = D.deskTopAt(CB.x + CB.w / 2).front - 4 - CB.h;
function clipboard(seed) {
  let b = '';
  b += D.mk('polygon', [[[24, 58], [536, 48], [544, 820], [16, 826]]], { fill: D.YELD, fs: 'hachure', fw: 14, gap: 18, ang: 64, fr: 2.6, off: [8, 4], sw: 10, r: 1.3, seed });
  b += D.mk('polygon', [[[50, 122], [514, 114], [522, 772], [44, 778]]], { fill: D.WHITE, fs: 'solid', sw: 7, r: 1.1, seed: seed + 1 });
  b += D.mk('polygon', [[[176, 30], [386, 24], [398, 128], [166, 134]]], { fill: D.SKYM, fs: 'zigzag', fw: 9, gap: 11, ang: -12, under: D.WHITE, sw: 8, r: 1.1, seed: seed + 2 });
  b += D.mk('ellipse', [282, 20, 70, 40], { sw: 8, r: 1, seed: seed + 3 });
  b += D.line([[204, 104], [360, 100]], { sw: 5, r: 1, seed: seed + 4, single: true });
  // a parent's signature at the bottom of the form, over a line
  b += D.line([[90, 726], [116, 690], [132, 730], [156, 684], [180, 722], [210, 706], [242, 716], [258, 698]], { stroke: D.BLUE, sw: 7, r: 0.9, seed: seed + 5, single: true });
  b += D.line([[78, 744], [470, 738]], { sw: 5, r: 1, seed: seed + 6, single: true });
  return D.svg(560, 830, b);
}
const at = (x, y) => [Math.round(CB.x + x * CB.w / 560), Math.round(CB.y + y * CB.h / 830)];
const [PX, PY] = at(78, 150);

// The sun half set behind the desk (1240 x 520 box; only the top of the disc shows). Flat, no dark ring.
const SUN = { x: 280, y: 470, w: 1240, h: 550 };
function halfSun(seed) {
  let b = D.mk('circle', [620, 630, 1150], { fill: D.YEL, fs: 'solid', fr: 2.2, stroke: null, seed });
  b += D.mk('circle', [620, 630, 1150], { fill: D.YEL, fs: 'zigzag', fw: 15, gap: 17, ang: 6, fr: 2.6, under: null, stroke: null, off: [10, -8], seed: seed + 1 });
  // short rays round the top of the disc, none the same length
  const R = D.rnd(seed + 5);
  [-2.75, -2.38, -1.98, -1.5, -1.08, -0.7, -0.36].forEach((a, i) => {
    const r0 = 610, r1 = 650 + R() * 50;
    b += D.line([[620 + Math.cos(a) * r0, 630 + Math.sin(a) * r0], [620 + Math.cos(a) * r1, 630 + Math.sin(a) * r1]], { stroke: D.YEL, sw: 14, r: 1, seed: seed + 10 + i, single: true });
  });
  return D.svg(1240, 550, b);
}

// A school backpack standing on the floor (200 x 250).
function backpack(seed) {
  let b = '';
  b += D.mk('path', ['M 60 60 C 64 22 136 18 142 58'], { sw: 9, r: 1, seed: seed + 1 });   // the handle loop
  b += D.mk('path', ['M 30 236 C 18 150 20 80 70 56 C 100 44 120 44 150 56 C 190 80 188 150 176 236 Z'], { fill: D.BLUE, fs: 'hachure', fw: 12, gap: 15, ang: 72, fr: 2.4, off: [6, 3], sw: 8, r: 1.2, seed });
  b += D.mk('polygon', [[[52, 150], [156, 146], [160, 222], [48, 226]]], { fill: D.YEL, fs: 'solid', sw: 7, r: 1.1, seed: seed + 2 });
  b += D.line([[56, 178], [154, 174]], { sw: 5, r: 1, seed: seed + 3, single: true });
  b += D.mk('polygon', [D.sparkPts(104, 116, 0.32)], { fill: D.CORAL, fs: 'solid', stroke: D.NAVY, sw: 4, r: 0.7, seed: seed + 4 });
  return D.svg(200, 250, b);
}

const items = D.withTheme('sunset', () => [
  { art: halfSun(8001), ...SUN, name: 'Sun, half set behind the desk' },

  // title, stacked in the top-left corner
  { art: D.swipeArt(640, 104, 8011), x: 30, y: 396, w: 640, h: 104, name: 'Highlighter behind MANAGEMENT' },
  { text: [{ text: 'LEGAL &', breakLine: true }, { text: 'RISK' }], x: 40, y: 4, w: 1220, h: 400, size: 220, font: F.title, color: C.navy, lineH: 0.86, name: 'Title' },
  { text: 'MANAGEMENT', x: 54, y: 404, w: 700, h: 90, size: 72, font: F.head, color: C.navy, name: 'Title, last word' },

  // the safety plan, written on the sun
  { text: [{ text: 'No one waits', breakLine: true }, { text: 'outside.' }], x: 500, y: 610, w: 800, h: 190, size: 84, font: F.title, color: C.navy, align: 'center', lineH: 0.96, name: 'Safety plan, the loud line' },
  { text: [{ text: 'A teacher walks every student', breakLine: true }, { text: 'to the parent\u2019s car.' }], x: 470, y: 806, w: 860, h: 110, size: 44, bold: true, color: C.navy, align: 'center', lineH: 1.04, name: 'Safety plan' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.coral, name: 'Floor' },
  { art: backpack(8061), x: 10, y: 832, w: 168, h: 210, name: 'Backpack on the floor' },
  { art: D.mugArt({ color: D.BLUE, seed: 8071 }), x: 300, y: D.deskTopAt(350).front - 6 - 150, w: 110, h: 150, name: 'Mug of pencils' },

  // the hero: the clipboard with the checklist
  { art: clipboard(8021), ...CB, name: 'Clipboard' },
  { art: D.checkArt(D.CORAL, 8031), x: PX - 4, y: PY + 2, w: 52, h: 52, name: 'Tick' },
  { text: 'Signed parent permission (Google Form)', x: PX + 56, y: PY, w: 370, h: 150, size: 40, bold: true, color: C.navy, lineH: 1.02, name: 'Permission forms' },
  { art: D.starArt(D.YEL, 8032), x: PX - 2, y: PY + 162, w: 46, h: 46, name: 'Star' },
  { text: [{ text: 'Contracts:', color: C.blueDark, breakLine: true }, { text: '[what we signed]' }], x: PX + 56, y: PY + 152, w: 370, h: 100, size: 40, bold: true, color: C.navy, lineH: 1.02, name: 'Contracts' },
  { art: D.starArt(D.CORAL, 8033), x: PX - 2, y: PY + 280, w: 46, h: 46, name: 'Star' },
  { text: [{ text: 'Insurance:', color: C.blueDark, breakLine: true }, { text: '[our coverage]' }], x: PX + 56, y: PY + 270, w: 370, h: 100, size: 40, bold: true, color: C.navy, lineH: 1.02, name: 'Insurance' },
  { art: D.starArt(D.BLUE, 8034), x: PX - 2, y: PY + 398, w: 46, h: 46, name: 'Star' },
  { text: [{ text: 'Permits:', color: C.blueDark, breakLine: true }, { text: '[what we needed]' }], x: PX + 56, y: PY + 388, w: 370, h: 100, size: 40, bold: true, color: C.navy, lineH: 1.02, name: 'Permits' }
]);

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Legal and risk management',
    seconds: 35,
    covers: 'Contracts, insurance, permits, safety plan',
    say: 'Every student has a signed parent permission form, which we collected with a Google Form. Contracts: [what we signed]. Insurance: [our coverage]. Permits: [what we needed]. Our safety plan comes down to one rule: no one waits outside. Students wait inside, and at pick-up a teacher walks every student out to the parent\u2019s car.'
  }
};
