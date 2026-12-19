/* Slide 12: FEEDBACK AND LESSONS LEARNED (night). The approved cover's look: a flat sky, the title centred at the top
 * in the WORKSHOPS type with a yellow line under it, the site's art cut off by the slide's edges, crisp scenery.
 * The site's big quote marks sit in the top-left corner, cut off by the edges, and the parents' answer comes out of
 * them in the kit's speech bubble: 4.8 out of 5, from 22 parent surveys. On the right, what worked (a yellow check),
 * what did not (a coral cross) and, with a short arrow, what we will do next time. The lesson learned is the big line
 * across the bottom. The moon is cut off by the right edge, high up; twinkles on the top edge left of the title. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

// a cross mark in the kit's check style (the same stroke, round caps), coral: what did not work
function cross({ x, y, d, color = C.coral, name = 'Cross mark' }) {
  const sw = d * 0.2, p = sw / 2 + 2;
  const art = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${d} ${d}" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="M ${p} ${p} L ${d - p} ${d - p} M ${d - p} ${p} L ${p} ${d - p}" stroke="#${color}" stroke-width="${sw}"/></svg>`;
  return { art, x, y, w: d, h: d, name };
}

// the parents' answer: a bubble cut to fit its words, whose long tail runs up to the quote marks in the corner
const BUB = K.speechBubble(600, 356, { side: 'top', at: 0.15, len: 104, lean: -44, base: 88 });
const BX = 168, BY = 236;

const RX = 992;    // the right column

const items = [
  // scenery: twinkles on the top edge left of the title; the moon cut off by the right edge, high up
  K.twinkle({ x: 330, y: 44, d: 44 }),
  K.twinkle({ x: 448, y: 132, d: 26, fill: C.white }),
  K.twinkle({ x: 1500, y: 70, d: 30, fill: C.skyMid }),
  K.moon({ x: 1724, y: 196, d: 300, phase: 0.55, name: 'Moon, cut off by the right edge' }),
  K.twinkle({ x: 1676, y: 560, d: 30 }),
  K.twinkle({ x: 1780, y: 880, d: 40 }),
  K.twinkle({ x: 1700, y: 990, d: 24, fill: C.skyMid }),

  // the site's quote marks, cut off by the top-left corner
  K.artItem('v1-18', { x: -44, y: -30, h: 236, name: 'Quote marks (site art)' }, { trim: 1, outline: 8 }),

  // title, centred, and the yellow line under it
  { text: 'FEEDBACK', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.white, align: 'center', name: 'Title' },
  { text: '& LESSONS LEARNED', x: 560, y: 178, w: 800, h: 56, size: 42, font: F.head, color: C.yellow, align: 'center', name: 'Title, second line' },

  // what parents told us
  { ...BUB, x: BX, y: BY, name: 'Speech bubble (parents)' },
  // each size in its own text box (Canva drops a size change inside one line), centred as one group in the bubble
  { text: '4.8', x: 258, y: 371, w: 250, h: 150, size: 150, font: F.title, color: C.navy, valign: 'bottom', name: 'Parent survey: score' },
  { text: 'out of 5', x: 506, y: 438, w: 200, h: 60, size: 44, font: F.head, color: C.navy, valign: 'bottom', name: 'Parent survey: out of 5' },
  { text: 'from 22 parent surveys', x: 172, y: 528, w: 592, h: 44, size: 32, bold: true, color: C.blueDark, align: 'center', name: 'Parent survey: count' },

  // what worked, what did not, next time
  K.check({ x: RX, y: 304, d: 44, color: C.yellow, name: 'Tick' }),
  { text: [{ text: '3 cans for a wristband:', breakLine: true }, { text: '192 cans, past our goal' }], x: RX + 66, y: 294, w: 600, h: 96, size: 36, bold: true, color: C.white, lineH: 1.08, name: 'What worked' },
  cross({ x: RX + 2, y: 438, d: 40, name: 'Cross' }),
  { text: [{ text: '64 signed up, but', breakLine: true }, { text: '24 came at most' }], x: RX + 66, y: 428, w: 600, h: 96, size: 36, bold: true, color: C.white, lineH: 1.08, name: 'What didn\u2019t' },
  K.arrow([[RX - 2, 590], [RX + 44, 590]], { color: C.yellow, sw: 7, head: 20, name: 'Arrow mark' }),
  { text: [{ text: 'Next time: ', color: C.yellow, font: F.head }, { text: 'text parents a', breakLine: true }, { text: 'reminder the day before' }],
    x: RX + 66, y: 562, w: 640, h: 96, size: 36, bold: true, color: C.white, lineH: 1.08, name: 'Next time' },

  // the lesson learned: the big line
  { text: [{ text: 'The lesson:', font: F.head, size: 40, color: C.yellow, breakLine: true }, { text: 'Signing up isn\u2019t', breakLine: true }, { text: 'showing up every week.' }],
    x: 142, y: 680, w: 1640, h: 360, size: 110, font: F.title, color: C.white, lineH: 0.98, name: 'Lesson learned' }
];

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
