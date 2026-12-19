/* Slide 9: WORKSHOP DAY (night). The approved cover's look: flat night sky, the title centred at the top in the
 * WORKSHOPS type, a yellow line under it, the moon cut off by the top-left corner with twinkles round it, more twinkles
 * on the right edge, and the site's laptop-and-shield drawing cut off by the bottom-right corner (light outlines so
 * they show at night).
 * The event is the star: three photo frames of the day across the middle (the can drive, coding in Room 2008, walked
 * to the car at pick-up). Each frame holds a stand-in picture made from the site's art, named "PHOTO: ..." so the team
 * can right-click it in PowerPoint, choose Change Picture and drop in their real photo at the same size.
 * Under them: the afternoon's run sheet as a white list (2:55 PM to pick-up at 3:50 PM), and one medium real screenshot
 * of the Spot the Phish lesson from our site (its header card and the warm-up step under it) with a plain white border
 * and a one-line caption (screenshot 2 of 2 in the deck). */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const NIGHT_INK = '#BFD6FF';   // the site art's navy outlines, recoloured so they show on the night sky

// the drawing's usual outline width in its own units (as siteart.js works it out), so a stand-in keeps a set outline
function mainStroke(name) {
  const n = {};
  for (const m of K.art(name).matchAll(/stroke="(#13294B|rgb\(19, ?41, ?75\))"[^>]*?stroke-width="([\d.]+)/gi)) n[m[2]] = (n[m[2]] || 0) + 1;
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
  return best ? Number(best[0]) : 5;
}

// a photo frame (STYLE.md section 7): a plain border, ONE stand-in picture filling the inside (named 'PHOTO: ...' so
// Change Picture keeps its size), a caption under it. outline: the stand-in's outline width in slide px.
function photo({ x, y, w, h, art, opts = {}, fit = 0.74, outline, bg = C.sky, border = 10, borderColor = C.white, caption, captionColor = C.white, name }) {
  const [, , vw, vh] = K.artBox(art, opts);
  const s = Math.min(w * fit / vw, h * fit / vh), aw = vw * s, ah = vh * s;
  const o = outline ? Object.assign({}, opts, { sw: outline / (mainStroke(art) * s) }) : opts;
  const pic = K.art(art, o).replace('<svg ', `<svg x="${((w - aw) / 2).toFixed(1)}" y="${((h - ah) / 2).toFixed(1)}" width="${aw.toFixed(1)}" height="${ah.toFixed(1)}" `);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#${bg}"/>${pic}</svg>`;
  return [
    { rect: true, x: x - border, y: y - border, w: w + 2 * border, h: h + 2 * border, fill: borderColor, name: 'Photo frame: ' + caption },
    { art: svg, x, y, w, h, name: 'PHOTO: ' + (name || caption), alt: 'Stand-in for a photo of ' + (name || caption) },
    { text: caption, x: x - border - 20, y: y + h + border + 12, w: w + 2 * border + 40, h: 40, size: 26, bold: true, color: captionColor, align: 'center', name: 'Photo caption: ' + caption }
  ];
}

// the three photos of the day, standing on one line across the middle: the workshop itself (coding in Room 2008) is
// the biggest, in the centre; the can drive before it and pick-up after it either side
const PB = 604;                                          // where the three pictures' bottoms line up
const SIDE = { w: 376, h: 282 }, MID = { w: 448, h: 336 }, GAP = 90;
const PX0 = Math.round((1920 - (2 * SIDE.w + MID.w + 60 + 2 * GAP)) / 2) + 10;   // inner x of the first frame
const PX = [PX0, PX0 + SIDE.w + 20 + GAP, PX0 + SIDE.w + MID.w + 40 + 2 * GAP];

// the afternoon, from the Spot the Phish run sheet: time in yellow, what happens in white
const TX = 110, TY = 702, TP = 58;
const stop = (i, time, what) => [
  { text: time, x: TX, y: TY + i * TP, w: 150, h: 46, size: 32, font: F.head, color: C.yellow, align: 'right', name: `Timeline ${i + 1}: time` },
  { text: what, x: TX + 176, y: TY + i * TP, w: 640, h: 46, size: 32, bold: true, color: C.white, name: `Timeline ${i + 1}: what happens` }
];

// the real Spot the Phish lesson page from our site, as a page: the lesson's blue header card (its rounded corner
// showing) with its title and what it teaches, then the first step under it, "Warm-up: real or fake?", the 2:55 PM
// warm-up on the run sheet. Cut out: the "Week 5 of 6" line, the progress bar and the step counter (no demo name)
const SHOT = K.crop('app-week5', [232, 252, 1250, 1134], 'fix1-s09-phish', { cut: [[330, 388], [626, 806], [846, 1230]] });
const S = { x: 922, y: 694, w: 712 };
S.h = Math.round(S.w * SHOT.h / SHOT.w);
const BD = 8;   // the plain white border (navy would vanish on the night sky)

const items = [
  // scenery: the moon cut off by the top-left corner with twinkles round it; twinkles down the right edge
  K.moon({ x: -120, y: -140, d: 340, phase: 0.5 }),
  K.twinkle({ x: 250, y: 46, d: 44 }),
  K.twinkle({ x: 206, y: 186, d: 28, fill: C.white }),
  K.twinkle({ x: 52, y: 236, d: 34 }),
  K.twinkle({ x: 1818, y: 300, d: 48 }),
  K.twinkle({ x: 1758, y: 420, d: 28, fill: C.white }),
  K.twinkle({ x: 1846, y: 520, d: 34 }),

  // the site's laptop with the shield, cut off by the bottom-right corner
  K.artItem('v1-03', { x: 1706, bottom: 1116, h: 250, name: 'Laptop with a shield (site art)' }, { trim: 1, ink: NIGHT_INK }),

  // title, centred, and the day under it
  { text: 'WORKSHOP DAY', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: 'SPOT THE PHISH, A THURSDAY IN ROOM 2008', x: 260, y: 178, w: 1400, h: 56, size: 42, font: F.head, color: C.yellow, align: 'center', name: 'The day' },

  // the heart of the slide: three photos of the day
  ...photo({ x: PX[0], y: PB - SIDE.h, ...SIDE, art: 'v1-08', opts: { trim: 1 }, outline: 7, caption: 'The can drive', name: 'the can drive' }),
  ...photo({ x: PX[1], y: PB - MID.h, ...MID, art: 'learn-00', opts: { trim: 1 }, fit: 0.8, caption: 'Coding in Room 2008', name: 'coding in Room 2008' }),
  ...photo({ x: PX[2], y: PB - SIDE.h, ...SIDE, art: 'v1-11', opts: { trim: 1 }, caption: 'Walked to the car at pick-up', name: 'walked to the car at pick-up' }),

  // the afternoon: 2:55 to pick-up
  ...stop(0, '2:55 PM', 'wristbands on, warm-up: real or fake?'),
  ...stop(1, '3:00 PM', 'online safety: spot the phish'),
  ...stop(2, '3:15 PM', 'beginner coding: lists, code lab'),
  ...stop(3, '3:25 PM', 'project: a phishing quiz game'),
  ...stop(4, '3:50 PM', 'pick-up, walked to the car'),

  // the real lesson page: a plain white border, then the screenshot, then the caption
  { rect: true, x: S.x - BD, y: S.y - BD, w: S.w + 2 * BD, h: S.h + 2 * BD, fill: C.white, name: 'Screenshot border' },
  { img: SHOT.path, x: S.x, y: S.y, w: S.w, h: S.h, name: 'Our Spot the Phish lesson (real screenshot)', alt: 'The Spot the Phish lesson on sparkwrist.xyz: the red flags of a phishing message, how to read a web address, and how lists let a program handle many things at once; then step 1, Warm-up: real or fake?' },
  { text: [{ text: 'sparkwrist.xyz', color: C.yellow }, { text: ', our own site: the lesson students did' }], x: S.x - BD, y: S.y + S.h + BD + 12, w: S.w + 2 * BD + 20, h: 36, size: 26, bold: true, color: C.white, name: 'Screenshot caption' }
];

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Workshop day',
    seconds: 30,
    covers: 'The date, pictures of the day, the timeline from 2:55 to pick-up',
    say: 'Here is a workshop day: our Spot the Phish lesson, on a Thursday in Room 2008. At 2:55 PM students arrive with their wristbands on for a warm-up: real or fake? At 3:00 we teach how to spot a phishing message, at 3:15 they code with lists, and at 3:25 they build a phishing quiz game. At 3:50 it is pick-up: a teacher walks each student out to the parent\u2019s car.'
  }
};
