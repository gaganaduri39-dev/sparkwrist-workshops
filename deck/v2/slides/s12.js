/* Slide 12: FEEDBACK AND LESSONS. Night (navy sky, white type, yellow highlights).
 * The title is centred across the top. Hero: what parents told us, a big speech bubble coming out of a phone that
 * stands on the desk at the right, holding the survey result (4.8 out of 5, from 22 parent surveys). The lesson
 * learned is the big line under the bubble. What worked and what didn't are scribbled in the left margin as a tick and
 * a cross; next time sits on its own at the top right with a little arrow. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// a hand-drawn cross (60 x 60)
const crossArt = (seed) => D.svg(60, 60, D.line([[10, 10], [50, 52]], { stroke: D.CORAL, sw: 9, r: 0.9, seed }) + D.line([[50, 8], [12, 50]], { stroke: D.CORAL, sw: 9, r: 0.9, seed: seed + 1 }));

// A parent's phone standing on the desk (230 x 420): the message app open, a few message lines on the screen.
const PH = { x: 1512, y: 0, w: 230, h: 420 };
PH.y = D.deskTopAt(PH.x + 115).front - 6 - PH.h;
function phone(seed) {
  let b = '';
  b += D.mk('polygon', [[[12, 12], [216, 8], [222, 410], [8, 414]]], { fill: D.BLUED, fs: 'solid', sw: 7, r: 1.1, seed });
  b += D.mk('polygon', [[[30, 56], [200, 52], [204, 350], [28, 354]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed: seed + 1 });
  // message lines: theirs on the left (grey-blue), ours on the right (yellow), none the same length
  b += D.mk('polygon', [[[44, 84], [150, 80], [152, 116], [46, 120]]], { fill: D.SKYM, fs: 'solid', stroke: null, seed: seed + 2 });
  b += D.mk('polygon', [[[92, 140], [188, 136], [190, 168], [94, 172]]], { fill: D.YEL, fs: 'solid', stroke: null, seed: seed + 3 });
  b += D.mk('polygon', [[[44, 196], [176, 192], [178, 262], [46, 266]]], { fill: D.SKYM, fs: 'solid', stroke: null, seed: seed + 4 });
  b += D.mk('polygon', [[[116, 290], [188, 288], [190, 318], [118, 320]]], { fill: D.YEL, fs: 'solid', stroke: null, seed: seed + 5 });
  b += D.mk('ellipse', [115, 384, 36, 36], { stroke: D.SKYM, sw: 5, r: 0.8, seed: seed + 6 });
  return D.svg(230, 420, b);
}

// The bubble: a big lumpy oval whose tail runs down to the phone's screen.
const BB = { x: 600, y: 280, w: 960, h: 490 };
const TAIL = [PH.x + 30 - BB.x, PH.y + 70 - BB.y];   // the tail tip, in the bubble's own px: the top of the phone's screen

const items = D.withTheme('night', () => [
  { art: D.twinkleArt({ seed: 12002 }), x: 140, y: 120, w: 60, h: 60, name: 'Star' },
  { art: D.twinkleArt({ seed: 12003, color: D.WHITE }), x: 1560, y: 120, w: 34, h: 34, name: 'Star' },
  { art: D.twinkleArt({ seed: 12004, color: D.SKYM }), x: 520, y: 596, w: 30, h: 30, name: 'Star' },

  // the title, centred across the top
  { text: 'FEEDBACK', x: 60, y: -18, w: 1800, h: 230, size: 212, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: '& LESSONS LEARNED', x: 360, y: 196, w: 1200, h: 80, size: 62, font: F.head, color: C.yellow, align: 'center', name: 'Title, second line' },

  // next time, on its own at the top right
  { art: D.arrowArt(80, 56, [[6, 34], [36, 24], [66, 28]], { color: D.YEL, sw: 6, head: 16, seed: 12080 }), x: 1530, y: 316, w: 80, h: 56, name: 'Arrow mark' },
  { text: [{ text: 'Next time:', color: C.yellow, font: F.head, breakLine: true }, { text: 'text parents a', breakLine: true }, { text: 'reminder the', breakLine: true }, { text: 'day before' }],
    x: 1614, y: 300, w: 300, h: 210, size: 40, bold: true, color: C.white, lineH: 1.02, name: 'Next time' },

  // what parents told us: the hero
  { art: D.bubbleArt(BB.w, BB.h, { tail: TAIL, seed: 12010, sw: 9 }), ...BB, name: 'Speech bubble (parents)' },
  { text: [{ text: '4.8', font: F.title, size: 170 }, { text: ' out of 5', font: F.head, size: 68, breakLine: true }, { text: 'from 22 parent surveys', font: F.body, bold: true, size: 46, color: C.blueDark }],
    x: BB.x + 80, y: BB.y + 54, w: 600, h: 250, size: 68, color: C.navy, lineH: 1.0, align: 'center', valign: 'middle', name: 'Parent survey result' },

  // what worked and what didn't, in the left margin
  { art: D.checkArt(D.YEL, 12030), x: 44, y: 340, w: 54, h: 54, name: 'Tick' },
  { text: [{ text: '3 cans for a wristband:', breakLine: true }, { text: '192 cans, past our goal' }], x: 106, y: 336, w: 520, h: 110, size: 42, bold: true, color: C.white, lineH: 1.0, name: 'What worked' },
  { art: crossArt(12040), x: 48, y: 494, w: 48, h: 48, name: 'Cross' },
  { text: [{ text: '64 signed up, but', breakLine: true }, { text: '24 came at most' }], x: 106, y: 484, w: 520, h: 110, size: 42, bold: true, color: C.white, lineH: 1.0, name: 'What didn\u2019t' },

  // the lesson learned: the big line
  { text: [{ text: 'The lesson:', font: F.head, size: 46, color: C.yellow, breakLine: true }, { text: 'Signing up isn\u2019t', font: F.title, size: 100, breakLine: true }, { text: 'showing up every week.', font: F.title, size: 100 }],
    x: 60, y: 636, w: 1420, h: 300, color: C.white, lineH: 0.94, name: 'Lesson learned' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navy, name: 'Floor' },
  { art: D.pencilArt({ seed: 12070 }), x: 1150, y: D.deskTopAt(1250).front - 4 - 45, w: 230, h: 45, name: 'Pencil' },
  { art: phone(12050), ...PH, name: 'A parent\u2019s phone' }
]);

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Feedback and lessons',
    seconds: 30,
    covers: 'Participant and parent feedback, what worked, what didn\u2019t, lessons learned, improvements for next time',
    say: 'Parents rated us 4.8 out of 5 across 22 surveys. What worked was the trade: 3 cans for a wristband, which brought in 192 cans, past our goal. What didn\u2019t: 64 students signed up, but the most we had at one workshop was 24. The lesson we learned is that signing up isn\u2019t showing up every week, so next time we will text parents a reminder the day before each workshop.'
  }
};
