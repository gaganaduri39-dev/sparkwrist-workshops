/* Slide 10: CHALLENGES (night, the same navy sky as 9, 11 and 12; the statement slide). The approved cover's look: a flat sky, text straight on it,
 * the site's art cut off by the slide's edges, crisp kit scenery.
 * Sparky stands on the left edge with his hand up and asks the question in the kit's speech bubble. The answer is the
 * statement, big and centred: NOT EVEN / CLOSE. Under it, smaller, the three challenges of hosting the workshops in
 * white, each with a yellow check and what we did about it in yellow, in two aligned columns.
 * Scenery: the moon cut off by the top edge right of the bubble, with twinkles. Site art: the bug card cut off by the
 * right edge (R-mid), the bug cut off in the bottom-left corner (light outlines so it reads on the night sky). */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const INK = '#BFD6FF';   // the art's navy outlines vanish on the night sky: light blue instead

// the bubble, coming from Sparky (its tail points left, at his head and raised hand)
const BUB = K.speechBubble(620, 250, { side: 'left', at: 0.58, len: 64, lean: 26, base: 60 });
const BX = 262, BY = 54;

// the three challenges: the challenge (white, right-aligned), a yellow check, what we did (yellow)
const COL = 868;          // where the challenge column ends
const ROWS = [
  { n: 1, y: 724, challenge: 'Teaching beginners to code', did: 'a Python editor that runs in the browser' },
  { n: 2, y: 822, challenge: 'Pick-up at a busy high school', did: 'a teacher walks each student to the car' },
  { n: 3, y: 920, challenge: 'Reaching parents at another school', did: 'flyers with a QR code to sign up' }
];
const row = ({ n, y, challenge, did }) => [
  { text: challenge, x: COL - 660, y, w: 660, h: 50, size: 34, bold: true, color: C.white, align: 'right', name: `Challenge ${n}` },
  K.check({ x: COL + 34, y: y + 4, d: 40, color: C.yellow, name: `Check ${n}` }),
  { text: did, x: COL + 100, y, w: 760, h: 50, size: 34, bold: true, color: C.yellow, name: `What we did ${n}` }
];

const items = [
  // scenery: the moon cut off by the top edge, twinkles round it and down the left
  K.moon({ x: 1336, y: -150, d: 300, phase: 0.55, name: 'Moon, cut off by the top edge' }),
  K.twinkle({ x: 1250, y: 150, d: 40 }),
  K.twinkle({ x: 1700, y: 70, d: 30, fill: C.white }),
  K.twinkle({ x: 1060, y: 40, d: 26, fill: C.skyMid }),
  K.twinkle({ x: 70, y: 560, d: 34, fill: C.skyMid }),

  // the site's art, cut off by the slide's edges
  K.artItem('learn-01', { x: 1656, y: 372, h: 236, name: 'Bug card with a check flag (site art)' }, { trim: 1, ink: INK }),
  K.artItem('v1-16', { x: -66, bottom: 1146, h: 250, name: 'A bug (site art)' }, { trim: 1, ink: INK, outline: 7 }),

  // Sparky asks
  K.sparky({ x: -44, y: 96, h: 352, name: 'Sparky asks (site art)' }, { ink: INK }),
  { ...BUB, x: BX, y: BY, name: 'Speech bubble' },
  { text: [{ text: 'Did everything go', breakLine: true }, { text: 'as planned?' }], x: BX + BUB.body.x + 24, y: BY + BUB.body.y + 16, w: BUB.body.w - 48, h: BUB.body.h - 32,
    size: 46, font: F.head, color: C.navy, lineH: 1.08, align: 'center', valign: 'middle', name: 'The question' },

  // the answer: the statement
  { text: [{ text: 'NOT EVEN', breakLine: true }, { text: 'CLOSE.', color: C.yellow }], x: 260, y: 318, w: 1400, h: 370, size: 180, font: F.title, color: C.white,
    lineH: 0.9, align: 'center', name: 'Title: Not even close' },

  // the challenges and what we did
  ...ROWS.flatMap(row)
];

module.exports = {
  bg: C.navy,
  items,
  notes: {
    title: 'Challenges',
    seconds: 30,
    covers: 'Challenges faced and how we solved them',
    say: 'Did everything go as planned? Not even close. First, we were teaching beginners to code, so we built a Python editor that runs right in the browser. Second, pick-up at a busy high school had to be safe, so a teacher walks each student out to the car. Third, we had to reach parents at another school, so we sent flyers with a QR code that goes straight to sign-up.'
  }
};
