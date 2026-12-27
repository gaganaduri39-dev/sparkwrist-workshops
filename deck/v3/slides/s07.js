/* Slide 7: MARKETING AND PROMOTION (sunset). The approved cover's look on the flat coral sunset sky: the title centred
 * at the top in the WORKSHOPS type with a navy line under it (navy reads on coral; white does not), the sun cut off by
 * the top-right corner (no outline), a white cloud running off the top-left corner, and Sparky waving up from the
 * bottom-left edge.
 * The event's outreach is the star: what we told students (top left), the funnel we measured (300 flyers -> 85 QR
 * scans -> 64 sign-ups, three native bar charts on one scale, centred so the funnel narrows as it falls), partner
 * clubs, and on the right the flyer we sent to middle school parents: a flat white flyer with a navy border, the site's
 * logo, the parent message and a real QR code to sparkwrist.xyz, with Sign up beside it. No phone, no screenshot. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;
const { flat } = require('../flat.js');

/* The funnel. Every bar shares the same box width BW and max, so a value v draws a bar BW * v / MAX long from the
 * box's left edge. Each box is moved left by half its bar so every bar is centred on FX. Labels sit in the middle
 * of the bar (from the chart itself, so they change with the numbers). The box is much taller than the bar and
 * see-through, because LibreOffice wraps a horizontal bar's label to about a quarter of the box height. */
const MAX = 300, BW = 820, FX = 660;
const barW = (v) => BW * v / MAX;
// a chart number format ('"$"0" spent"', '0" flyers"', '0') applied to a value, as plain text
const fmtNum = (code, v) => code.split('"').map((t, i) => (i % 2 ? t : t.replace('0', String(v)))).join('');
// one funnel bar: a plain rectangle centred on FX, its label centred inside it (plain shapes import cleanly into Canva)
function fbar({ name, value, color, label, labelColor, cy, T, size = 16 }) {
  const x = Math.round(FX - barW(value) / 2), y = Math.round(cy - T / 2);
  return [
    { rect: true, x, y, w: Math.round(barW(value)), h: T, fill: color, name: `${name} bar: ${value}` },
    { text: fmtNum(label, value), x, y, w: Math.round(barW(value)), h: T, size: size * 2, font: F.head, color: labelColor, align: 'center', valign: 'middle', name: `${name} label` }
  ];
}
const B300 = { cy: 494, T: 106 }, B85 = { cy: 636, T: 94 }, B64 = { cy: 766, T: 86 };
const right = (v) => Math.round(FX + barW(v) / 2);   // where a bar ends on the right

/* The flyer we sent to middle school parents: a flat white sheet with a plain navy border, a yellow band with the
 * site's logo, the parent message, and a real QR code (to https://sparkwrist.xyz) with Sign up beside it. */
const FLY = { x: 1286, y: 282, w: 540, h: 680 }, FB = 8;
// the QR code's modules (version 2, error correction M), made once with the qrcode library; 1 = dark
const QR = ['1111111011011100001111111', '1000001010110100101000001', '1011101011001100101011101', '1011101001010110001011101', '1011101011100110101011101', '1000001001011110001000001', '1111111010101010101111111', '0000000001000110000000000', '1001111110010010110010111', '1101100101011101010111110', '1111001000000011011101001', '1101110011110001111001111', '1101101101110001001000001', '1110010010101001100010010', '1101001111100101001011111', '1010000110001001011101101', '1010111001111101111110110', '0000000011110111100010110', '1111111011001010101010001', '1000001011110111100010000', '1011101011010101111110011', '1011101011001111011000011', '1011101000010101100011111', '1000001000111100011110111', '1111111011111100110001001'];
function qrSvg(px) {
  const n = QR.length, m = px / n;
  let d = '';
  QR.forEach((row, y) => { for (let x = 0; x < n; x++) if (row[x] === '1') d += `M${x} ${y}h1v1h-1z`; });
  return { art: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${d}" fill="#${C.navy}"/></svg>`, w: Math.round(m * n), h: Math.round(m * n) };
}
const QRS = 216, QX = FLY.x + 44, QY = FLY.y + FLY.h - 44 - QRS;

const LX = 150;   // left column

const items = [
  // scenery: the sun cut off by the top-right corner (no outline at sunset); a cloud off the top-left corner
  K.sun({ x: 1600, y: -236, d: 470, outline: false }),
  K.cloud({ x: -84, y: 48, w: 300, flip: true }),

  // title, centred, and the line under it
  { text: 'MARKETING', x: 160, y: 34, w: 1600, h: 150, size: 120, font: F.title, color: C.navy, align: 'center', name: 'Title' },
  { text: 'AND PROMOTION', x: 460, y: 178, w: 1000, h: 56, size: 42, font: F.head, color: C.navy, align: 'center', name: 'Title, second line' },

  // what we told students
  K.star({ x: LX, y: 296, d: 38 }),
  { text: [{ text: 'To students:', font: F.head, breakLine: true }, { text: 'bring 3 cans, get a wristband, learn to code.' }],
    x: LX + 56, y: 288, w: 860, h: 96, size: 34, bold: true, color: C.navy, lineH: 1.1, name: 'Message to students' },

  // Outreach funnel: one picture, so it cannot come apart in Canva or PowerPoint
  flat('Outreach funnel', [
  // the funnel, narrowing as it falls
  ...fbar({ name: 'Flyers', value: 300, color: C.navy, label: '0" flyers"', labelColor: C.white, ...B300 }),
  ...fbar({ name: 'QR scans', value: 85, color: C.blueDark, label: '0', labelColor: C.white, ...B85 }),
  ...fbar({ name: 'Sign-ups', value: 64, color: C.yellow, label: '0', labelColor: C.navy, ...B64 }),
  { text: [{ text: 'scanned the', breakLine: true }, { text: 'QR code' }], x: right(85) + 34, y: B85.cy - 42, w: 300, h: 86, size: 34, font: F.head, color: C.navy, lineH: 1.02, name: 'Note: scanned' },
  K.arrow([[1252, 806], [1100, 786], [976, 700]], { color: C.white, sw: 7, head: 24, name: 'Arrow from the flyer\'s QR code to the scans' }),
  { text: 'signed up', x: right(64) + 34, y: B64.cy - 24, w: 300, h: 48, size: 34, font: F.head, color: C.navy, name: 'Note: signed up' }
  ], 'Outreach funnel: 300 flyers went out, 85 people scanned the QR code, and 64 students signed up.'),

  // partner clubs, the third way we reached people, right under the funnel
  K.star({ x: FX - 200, y: B64.cy + 76, d: 38 }),
  { text: [{ text: 'Also: ', font: F.head }, { text: 'partner clubs' }], x: FX - 144, y: B64.cy + 68, w: 460, h: 50, size: 34, bold: true, color: C.navy, name: 'Partner clubs' },

  // Sparky waving up from the bottom-left edge
  K.sparky({ x: 60, bottom: 1150, h: 420, name: 'Sparky waving (site art)' }),

  // the flyer to parents: navy border, white sheet, yellow band with the logo
  { rect: true, x: FLY.x - FB, y: FLY.y - FB, w: FLY.w + 2 * FB, h: FLY.h + 2 * FB, fill: C.navy, name: 'Flyer to parents: border' },
  { rect: true, ...FLY, fill: C.white, name: 'Flyer to parents' },
  { rect: true, x: FLY.x, y: FLY.y, w: FLY.w, h: 132, fill: C.yellow, name: 'Flyer: yellow band' },
  { html: L.logoHtml(62, '#' + C.navy, '#' + C.navy), x: FLY.x + 20, y: FLY.y + 20, w: FLY.w - 40, h: 92, align: 'center', name: 'Flyer: SparkWrist logo', alt: 'SparkWrist' },
  { text: [{ text: 'To parents:', font: F.head, breakLine: true }, { text: 'two teachers supervise.', breakLine: true }, { text: 'A teacher walks your child', breakLine: true }, { text: 'to your car.' }],
    x: FLY.x + 44, y: FLY.y + 164, w: FLY.w - 80, h: 200, size: 32, bold: true, color: C.navy, lineH: 1.12, name: 'Message to parents (on the flyer)' },
  { ...qrSvg(QRS), x: QX, y: QY, name: 'Flyer: QR code to sparkwrist.xyz' },
  { text: [{ text: 'Sign up', font: F.head, size: 36, breakLine: true }, { text: 'sparkwrist.xyz', color: C.blueDark }], x: QX + QRS + 28, y: QY + 52, w: FLY.x + FLY.w - (QX + QRS + 28) - 20, h: 100, size: 30, bold: true, color: C.navy, lineH: 1.1, name: 'Flyer: Sign up at sparkwrist.xyz' }
];

module.exports = {
  bg: C.coral,
  items,
  notes: {
    title: 'Marketing and promotion',
    seconds: 40,
    covers: 'Messaging tailored to students and to parents, a variety of platforms, measurable outreach (funnel chart)',
    say: 'We used one message, told two ways. To students: bring 3 cans, get a wristband, and learn to code. To parents: two teachers supervise every session, and a teacher walks your child out to your car. We reached people three ways: a flyer to middle school parents, our website sparkwrist.xyz, and partner clubs. And we measured it, like a funnel: 300 flyers went out, 85 people scanned the QR code, and 64 students signed up.'
  }
};
