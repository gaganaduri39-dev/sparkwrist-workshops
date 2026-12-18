/* Slide 7: MARKETING AND PROMOTION. Sunset (coral sky, navy type).
 * The title is right-aligned across the top. Under it a real funnel: three native bar charts on one scale, each bar
 * centred on the same line so the funnel narrows as it falls: [300] flyers -> [85] QR scans -> [64] sign-ups, with a
 * drawn arrow and a short note at each step, ending in a wristband on the desk.
 * Left: what we told students, over a big phone showing our website. Right: the flyer we sent to parents (the hero),
 * with its parent message and its QR code, and the sun coming up from behind it. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

/* The funnel. Every bar shares the same box width BW and max, so a value v draws a bar BW * v / MAX long from the
 * box's left edge. Each box is moved left by half its bar so every bar is centred on FX. Labels sit in the middle
 * of the bar (from the chart itself, so they change with the numbers). BH is tall and see-through because
 * LibreOffice wraps a horizontal bar's label to about a quarter of the box height. */
const MAX = 300, BW = 700, FX = 966;
const barW = (v) => BW * v / MAX;
function fbar({ name, value, color, label, labelColor, cy, T, size = 22 }) {
  const BH = Math.round(T * 5.4), gap = Math.round((BH / T - 1) * 100);   // OOXML caps the gap at 500 %
  return {
    chart: 'bar', name: `Chart: ${name}`, alt: `${name}: [${value}]`, x: Math.round(FX - barW(value) / 2), y: Math.round(cy - BH / 2), w: BW, h: BH,
    data: [{ name, labels: [name], values: [value] }],
    opts: {
      barDir: 'bar', chartColors: [color], barGapWidthPct: gap, valAxisMinVal: 0, valAxisMaxVal: MAX,
      valAxisHidden: true, catAxisHidden: true, valAxisLineShow: false, catAxisLineShow: false,
      valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false, showTitle: false,
      showValue: true, dataLabelPosition: 'ctr', dataLabelFormatCode: label, dataLabelColor: labelColor,
      dataLabelFontFace: F.head, dataLabelFontSize: size, shadow: { type: 'none' }, layout: { x: 0, y: 0, w: 1, h: 1 }
    }
  };
}
const B300 = { cy: 356, T: 124 }, B85 = { cy: 566, T: 100 }, B64 = { cy: 762, T: 88 };

// The flyer we sent to parents, standing on the desk (520 x 650). The words on it are real text, laid on top.
// Its QR code (bottom left) has the three corner squares so it reads as a QR code.
const FLY = { x: 1336, y: 0, w: 520, h: 650 };
FLY.y = D.deskTopAt(FLY.x + 260).front - 8 - FLY.h;
function flyer(seed) {
  let b = '';
  b += D.mk('polygon', [[[16, 24], [506, 12], [512, 640], [22, 646]]], { fill: D.WHITE, fs: 'solid', sw: 8, r: 1.2, seed });
  b += D.mk('polygon', [[[40, 40], [484, 34], [486, 142], [42, 150]]], { fill: D.YEL, fs: 'zigzag', fw: 14, gap: 16, ang: 16, under: D.WHITE, stroke: null, off: [6, -3], seed: seed + 1 });
  b += D.mk('polygon', [D.sparkPts(262, 92, 0.66)], { fill: D.CORAL, fs: 'solid', stroke: D.NAVY, sw: 5, r: 0.8, seed: seed + 2 });
  // the QR code: an 11 x 11 grid with the three corner squares, then modules scattered between them
  const qx = 46, qy = 470, m = 14;
  const finder = (cx, cy, i) => D.mk('rectangle', [qx + cx * m + 4, qy + cy * m + 4, 4 * m - 8, 4 * m - 8], { stroke: D.NAVY, sw: 8, r: 0.5, single: true, seed: seed + 30 + i }) +
    D.mk('rectangle', [qx + (cx + 1) * m + 3, qy + (cy + 1) * m + 3, 2 * m - 6, 2 * m - 6], { fill: D.NAVY, fs: 'solid', stroke: null, fr: 0.8, seed: seed + 34 + i });
  b += finder(0, 0, 0) + finder(7, 0, 1) + finder(0, 7, 2);
  const R = D.rnd(seed + 7);
  for (let i = 0; i < 11; i++) for (let j = 0; j < 11; j++) {
    const inFinder = (i < 5 && j < 5) || (i > 5 && j < 5) || (i < 5 && j > 5);
    if (!inFinder && R() > 0.45) b += D.mk('rectangle', [qx + i * m + 1, qy + j * m + 1, m - 1, m - 1], { fill: D.NAVY, fs: 'solid', stroke: null, fr: 0.8, seed: seed + 60 + i * 11 + j });
  }
  // "scan me" scribbled beside it
  b += D.line([[250, 536], [330, 530], [404, 538], [468, 528]], { stroke: D.SKYM, sw: 10, r: 1.3, seed: seed + 92, single: true });
  b += D.line([[250, 588], [350, 582], [420, 588]], { stroke: D.SKYM, sw: 10, r: 1.3, seed: seed + 93, single: true });
  return D.svg(520, 650, b);
}

// A big phone showing our website (320 x 580). The address on its screen is real text, laid on top.
const PH = { x: 214, y: 0, w: 304, h: 551 };
PH.y = D.deskTopAt(PH.x + 160).front - 8 - PH.h;
function phone(seed) {
  let b = '';
  b += D.mk('polygon', [[[18, 16], [300, 10], [306, 566], [12, 572]]], { fill: D.NAVY, fs: 'solid', sw: 8, r: 1.1, seed });
  b += D.mk('polygon', [[[36, 64], [284, 60], [288, 492], [34, 496]]], { fill: D.WHITE, fs: 'solid', stroke: null, seed: seed + 1 });
  b += D.mk('polygon', [D.sparkPts(160, 134, 0.62)], { fill: D.CORAL, fs: 'solid', stroke: D.NAVY, sw: 5, r: 0.8, seed: seed + 2 });
  // the sign-up button, coloured in with a yellow marker
  b += D.mk('polygon', [[[60, 382], [262, 376], [266, 452], [56, 458]]], { fill: D.YEL, fs: 'zigzag', fw: 11, gap: 12, ang: 8, under: D.WHITE, off: [4, -3], sw: 6, r: 1, seed: seed + 3 });
  b += D.line([[132, 30], [190, 29]], { stroke: D.SKYM, sw: 7, r: 0.8, seed: seed + 4, single: true });
  b += D.mk('ellipse', [160, 532, 40, 40], { stroke: D.SKYM, sw: 5, r: 0.8, seed: seed + 5 });
  return D.svg(320, 580, b);
}

// a flat sun coloured in to a rough edge (s x s), no dark ring
function flatSun(s, seed) {
  const c = s / 2, d = s * 0.94;
  return D.svg(s, s, D.mk('circle', [c, c, d], { fill: D.YEL, fs: 'solid', fr: 2.2, stroke: null, seed }) +
    D.mk('circle', [c, c, d], { fill: D.YEL, fs: 'zigzag', fw: 13, gap: 15, ang: -24, fr: 2.6, under: null, stroke: null, off: [9, -7], seed: seed + 1 }) +
    '');
}

const items = D.withTheme('sunset', () => [
  // the sun, coming up from behind the flyer and cut off by it
  { art: flatSun(640, 7001), x: 1140, y: 300, w: 640, h: 640, name: 'Sun, behind the flyer' },

  // title, right-aligned across the top
  { text: 'MARKETING', x: 420, y: -14, w: 1474, h: 236, size: 206, font: F.title, color: C.navy, align: 'right', name: 'Title' },
  { text: 'AND PROMOTION', x: 1060, y: 196, w: 834, h: 80, size: 62, font: F.head, color: C.navy, align: 'right', name: 'Title, second line' },

  // what we told students, top left
  { art: D.starArt(D.YEL, 7011), x: 40, y: 48, w: 52, h: 52, name: 'Star' },
  { text: [{ text: 'To students:', font: F.head, breakLine: true }, { text: 'bring 3 cans, get a wristband, learn to code.' }],
    x: 104, y: 40, w: 390, h: 260, size: 44, bold: true, color: C.navy, lineH: 1.02, name: 'Message to students' },
  { text: [{ text: 'Also: ', font: F.head }, { text: 'partner clubs' }], x: 104, y: 268, w: 400, h: 110, size: 40, bold: true, color: C.navy, lineH: 1.0, name: 'Partner clubs' },

  // the funnel, narrowing as it falls
  fbar({ name: 'Flyers', value: 300, color: C.navy, label: '"["0"] flyers"', labelColor: C.white, size: 24, ...B300 }),
  fbar({ name: 'QR scans', value: 85, color: C.blueDark, label: '"["0"]"', labelColor: C.white, size: 24, ...B85 }),
  fbar({ name: 'Sign-ups', value: 64, color: C.yellow, label: '"["0"]"', labelColor: C.navy, size: 24, ...B64 }),

  { text: [{ text: 'scanned the', breakLine: true }, { text: 'QR code' }], x: 512, y: 446, w: 270, h: 110, size: 40, font: F.head, color: C.navy, lineH: 1.0, align: 'right', name: 'Note: scanned' },
  { art: D.arrowArt(90, 170, [[30, 6], [12, 60], [28, 116], [66, 150]], { seed: 7051, head: 22, sw: 7 }), x: 794, y: 420, w: 90, h: 170, name: 'Arrow: flyers to scans' },
  { text: 'signed up', x: 536, y: 676, w: 260, h: 60, size: 40, font: F.head, color: C.navy, align: 'right', name: 'Note: signed up' },
  { art: D.arrowArt(80, 160, [[30, 8], [14, 62], [26, 108], [58, 140]], { seed: 7052, head: 22, sw: 7 }), x: 834, y: 612, w: 80, h: 160, name: 'Arrow: scans to sign-ups' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1033, w: 205, h: 50, fill: C.coral, name: 'Floor (clear)' },

  // the wristband the sign-ups earn, at the bottom of the funnel
  { art: D.wristbandArt(7061), x: 872, y: D.deskTopAt(960).front - 6 - 112, w: 190, h: 112, name: 'Wristband under the funnel' },

  // left: the phone with our website on it
  { art: phone(7031), ...PH, name: 'Phone showing sparkwrist.xyz' },
  { text: [{ text: 'sparkwrist', breakLine: true }, { text: '.xyz' }], x: PH.x + 30, y: PH.y + 184, w: 244, h: 130, size: 42, bold: true, color: C.navy, align: 'center', lineH: 1.0, name: 'Our website' },
  { text: 'Sign up', x: PH.x + 50, y: PH.y + 366, w: 204, h: 60, size: 40, bold: true, color: C.navy, align: 'center', name: 'Sign-up button' },

  // right: the flyer to parents, the hero
  { art: flyer(7021), ...FLY, name: 'Our flyer to parents' },
  { text: [{ text: 'To parents:', font: F.head, breakLine: true }, { text: 'two teachers supervise. A teacher walks your child to your car.' }],
    x: FLY.x + 44, y: FLY.y + 168, w: 446, h: 260, size: 40, bold: true, color: C.navy, lineH: 1.02, name: 'Message to parents (on the flyer)' }
]);

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Marketing and promotion',
    seconds: 40,
    covers: 'Messaging tailored to students and to parents, a variety of platforms, measurable outreach (funnel chart)',
    say: 'We used one message, told two ways. To students: bring 3 cans, get a wristband, and learn to code. To parents: two teachers supervise every session, and a teacher walks your child out to your car. We reached people three ways: a flyer to middle school parents, our website sparkwrist.xyz, and partner clubs. And we measured it, like a funnel: [300] flyers went out, [85] people scanned the QR code, and [64] students signed up.'
  }
};
