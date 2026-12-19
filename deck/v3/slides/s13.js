/* Slide 13: IMPACT AND THANK YOU (day again, the statement slide). The approved cover's look: a flat sky, the big line
 * centred at the top like the cover's WORKSHOPS, the site's art cut off by the slide's edges, crisp scenery (the sun cut
 * off by the top-left corner and a cloud in the top-right corner: the cover's sun and cloud, swapped round).
 * The impact first: 192 CANS, big and centred, with the MESA line under it. Then the event itself: a photo frame of the
 * cans we collected (a stand-in picture made from the site's cans, named 'PHOTO: ...' so the team can right-click it,
 * choose Change Picture and drop in their real photo at the same size; a navy border and a sky inside, like slide 9's
 * frames). THANK YOU and the questions line on the left, the sources small in the bottom-left corner. The bookend to
 * the cover: Sparky waving beside the box of donated food, big, cut off by the bottom-right corner. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

// the drawing's usual outline width in its own units (as siteart.js works it out), so a stand-in keeps a set outline
function mainStroke(name) {
  const n = {};
  for (const m of K.art(name).matchAll(/stroke="(#13294B|rgb\(19, ?41, ?75\))"[^>]*?stroke-width="([\d.]+)/gi)) n[m[2]] = (n[m[2]] || 0) + 1;
  const best = Object.entries(n).sort((a, b) => b[1] - a[1])[0];
  return best ? Number(best[0]) : 5;
}

// a photo frame (STYLE.md section 7, as on slide 9): a plain border, ONE stand-in picture filling the inside (named
// 'PHOTO: ...' so Change Picture keeps its size), a caption under it. outline: the stand-in's outline width in slide px.
function photo({ x, y, w, h, art, opts = {}, fit = 0.86, outline, bg = C.sky, border = 10, borderColor = C.navy, caption, captionColor = C.navy, name }) {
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

const X = 150;   // the left column

const items = [
  // scenery: the sun cut off by the top-left corner; a cloud cut off by the top-right corner
  K.sun({ x: -176, y: -206, d: 440, name: 'Sun, cut off by the top-left corner' }),
  K.cloud({ x: 1690, y: 34, w: 270 }),

  // the impact: the statement, centred, and the MESA line under it
  { text: [{ text: '192 ', color: C.blue }, { text: 'CANS', color: C.navy }], x: 310, y: 16, w: 1300, h: 210, size: 180, font: F.title, align: 'center', name: 'Title: 192 cans' },
  { text: 'of food, collected for MESA Outreach.', x: 410, y: 218, w: 1100, h: 56, size: 42, font: F.head, color: C.coral, align: 'center', name: 'The sentence' },

  // the event: the cans we collected (a stand-in for the team's real photo)
  ...photo({ x: 1206, y: 326, w: 480, h: 360, art: 'v1-08', opts: { trim: 1 }, outline: 8, caption: 'The cans we collected', name: 'the cans we collected' }),

  // thank you, and the questions line
  { text: 'THANK YOU', x: X, y: 408, w: 1030, h: 180, size: 150, font: F.title, color: C.navy, name: 'Thank you' },
  { text: 'WE ARE OPEN TO QUESTIONS', x: X + 8, y: 586, w: 900, h: 60, size: 46, font: F.head, color: C.coral, name: 'Open to questions' },

  // sources, small, in the bottom-left corner, clear of the art
  { text: [{ text: 'Sources: ', color: C.blueDark }, { text: 'National Center for Education Statistics,', breakLine: true },
           { text: 'School Survey on Crime and Safety, 2021\u201322.', breakLine: true },
           { text: 'Lessons: ', color: C.blueDark }, { text: 'CSTA K-12 Computer Science Standards,', breakLine: true },
           { text: 'docs.python.org, CISA\u2019s Secure Our World.' }],
    x: X + 8, y: 872, w: 800, h: 160, size: 28, bold: true, color: C.navy, lineH: 1.08, name: 'Sources' },

  // the bookend to the cover: Sparky by the box of donated food, cut off by the bottom-right corner
  K.artItem('v1-20', { x: 1236, y: 760, h: 440, name: 'Sparky waving by a box of donated food (site art)' }, { trim: 1, outline: 8 })
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Impact and thank you',
    seconds: 25,
    covers: 'Community impact, closing, sources',
    say: 'In the end, Sprague Middle School students learned to code and stay safe online, and together they brought 192 cans of food, all of it going to MESA Outreach. Our statistic comes from the National Center for Education Statistics, and our lessons follow the CSTA computer science standards, the official Python tutorial and CISA\u2019s Secure Our World tips. Thank you. We are open to questions.'
  }
};
