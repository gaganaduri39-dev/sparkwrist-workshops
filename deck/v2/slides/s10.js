/* Slide 10: CHALLENGES. Deep navy (the night statement slide).
 * KID_A, the girl from the cover, in her cover look (long dark hair, coral top, the raised arm with the wristband),
 * puts her hand up and asks the question in a hand-drawn bubble. The answer owns the right half: NOT EVEN / CLOSE.
 * Under it, smaller and lower, the three challenges in white, each with what we did about it in yellow. Only the first
 * pair has a drawn arrow (it shows how to read the rest); the other two answers are simply tucked in under their
 * challenge, and the gaps between the pairs differ. The moon is cut off by the top edge between the bubble and the answer. One crumpled paper on the desk. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

// a crumpled ball of paper (w x w): a lumpy white blob with a few crease lines
function paperBall(seed, w = 160) {
  const R = D.rnd(seed), pts = [];
  const n = 11;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R() * 0.25, r = w * (0.36 + R() * 0.1);
    pts.push([w / 2 + Math.cos(a) * r, w / 2 + Math.sin(a) * r * 0.9]);
  }
  let b = D.mk('path', [D.blob(pts)], { fill: D.WHITE, fs: 'solid', sw: 6, r: 1.2, seed });
  for (let i = 0; i < 4; i++) {
    const x0 = w * (0.22 + R() * 0.5), y0 = w * (0.22 + R() * 0.5);
    b += D.line([[x0, y0], [x0 + w * (R() * 0.3 - 0.1), y0 + w * (0.08 + R() * 0.14)], [x0 + w * (R() * 0.22 - 0.02), y0 + w * (0.2 + R() * 0.1)]], { stroke: D.SKYM, sw: 4, r: 1, seed: seed + 10 + i, single: true });
  }
  return D.svg(w, w, b);
}

// the three challenges, each with what we did about it: the challenge in white, the answer in yellow under it.
// The first pair gets a real hooked arrow; the other two answers are tucked in under their challenge without one.
// The gaps between the pairs and the indents differ a little on purpose.
const ROWS = [
  { n: 1, y: 486, x: 880, arrow: true, challenge: 'Teaching beginners to code', did: 'a Python editor that runs in the browser' },
  { n: 2, y: 638, x: 892, indent: 46, challenge: 'Pick-up at a busy high school', did: 'a teacher walks each student to the car' },
  { n: 3, y: 776, x: 880, indent: 38, challenge: 'Reaching parents at another school', did: 'flyers with a QR code to sign up' }
];
function row({ n, y, x, arrow, indent, challenge, did }) {
  const out = [{ text: challenge, x, y, w: 1000, h: 60, size: 42, bold: true, color: C.white, name: `Challenge ${n}` }];
  if (arrow) {
    const aw = 104, ah = 66;
    out.push({ art: D.arrowArt(aw, ah, [[14, 4], [10, 36], [40, 58], [90, 54]], { color: D.YEL, sw: 7, head: 20, seed: 10607 }), x: x + 4, y: y + 48, w: aw, h: ah, name: 'Arrow' });
    out.push({ text: did, x: x + aw + 14, y: y + 64, w: 900, h: 60, size: 42, bold: true, color: C.yellow, name: `What we did ${n}` });
  } else {
    out.push({ text: did, x: x + indent, y: y + 54, w: 960, h: 60, size: 42, bold: true, color: C.yellow, name: `What we did ${n}` });
  }
  return out;
}

// KID_A as on the cover. Her hair colour is passed as the same navy written in lower case, so the night theme keeps it
// dark (it would otherwise switch navy hair to blue); the theme's pale outline gives it a light rim on the deep sky.
const KID = { x: 96, y: 350, w: 640, h: 640 };
const kid = D.kidFront(Object.assign({}, D.KID_A, { hairColor: D.NAVY.toLowerCase(), armUp: true, expr: 'wonder', look: 0.35, tilt: -4 }));

const items = D.withTheme('nightdeep', () => [
  { art: D.moonArt({ seed: 10001 }), x: 560, y: -150, w: 290, h: 290, name: 'Moon, cut off by the top edge' },
  { art: D.twinkleArt({ seed: 10002 }), x: 1800, y: 724, w: 54, h: 54, name: 'Star' },
  { art: D.twinkleArt({ seed: 10003, color: D.WHITE }), x: 690, y: 236, w: 36, h: 36, name: 'Star' },
  { art: D.twinkleArt({ seed: 10005, color: D.SKYM }), x: 786, y: 470, w: 30, h: 30, name: 'Star' },

  // the question, from KID_A
  { art: D.bubbleArt(640, 400, { tail: [318, 392], seed: 10010, sw: 9 }), x: 40, y: 26, w: 640, h: 400, name: 'Speech bubble' },
  { text: 'Did everything go as planned?', x: 100, y: 76, w: 520, h: 210, size: 64, font: F.head, color: C.navy, lineH: 1.0, align: 'center', valign: 'middle', name: 'The question' },

  // the answer: the giant line, owning the right half
  { text: [{ text: 'NOT EVEN', breakLine: true }, { text: 'CLOSE.', color: C.yellow, size: 252 }], x: 836, y: 30, w: 1080, h: 500, size: 168, font: F.title, color: C.white, lineH: 0.9, name: 'Title: Not even close' },
  ...ROWS.flatMap(row),

  // KID_A behind the desk, hand up
  { art: kid, ...KID, name: 'Student A asks (from the cover)' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.navyDeep, name: 'Floor' },
  { art: D.laptopBack({ color: D.BLUE, fs: 'zigzag', ang: -30, spark: true, seed: 10020 }), x: 250, y: D.deskTopAt(400).front - 4 - 207, w: 300, h: 207, name: 'Laptop A' },
  { art: paperBall(10030, 150), x: 1630, y: D.deskTopAt(1690).front - 2 - 120, w: 120, h: 120, name: 'Crumpled paper' }
]);

module.exports = {
  bg: C.navyDeep,
  items,
  notes: {
    title: 'Challenges',
    seconds: 30,
    covers: 'Challenges faced and how we solved them',
    say: 'Did everything go as planned? Not even close. First, we were teaching beginners to code, so we built a Python editor that runs right in the browser. Second, pick-up at a busy high school had to be safe, so a teacher walks each student out to the car. Third, we had to reach parents at another school, so we sent flyers with a QR code that goes straight to sign-up.'
  }
};
