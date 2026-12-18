/* Slide 4: PLANNING PROCESS. Day sky.
 * The title sits LOW on the left, just above the desk, with the coral weeks-and-meetings line under it.
 * The hero is the timeline itself: one long marker road that starts at the top-left, loops across the top of the
 * slide and drops down the right side onto the desk, where a flag is planted for Workshop 1.
 * Stops on the road are different hand-drawn marks; each team member's task hangs off a stop on a string of its own length.
 * Scenery: a potted plant on the desk, cut off by the right edge. */
const L = require('../lib.js');
const D = require('../draw.js');
const { C, F } = L;

const on = (x, h, lift = 6) => D.deskTopAt(x).front - lift - h;

// the road, in slide px. It is drawn as one svg the size of the slide's top-right area.
const ROAD = { x: 0, y: 0, w: 1920, h: 1000 };
const roadPts = [[-30, 250], [250, 150], [660, 200], [1000, 120], [1320, 170], [1580, 130], [1760, 250], [1770, 460], [1660, 640], [1640, 820], [1652, 968]];
function roadArt() {
  let b = '';
  b += D.line(roadPts, { stroke: D.SKYM, sw: 46, r: 0.8, seed: 4001, single: true });          // a fat pale band under it, like a path
  b += D.line(roadPts, { stroke: D.NAVY, sw: 9, r: 1.0, seed: 4002 });                          // the marker line
  return D.svg(ROAD.w, ROAD.h, b);
}
// a stop on the road: a different mark each time
function stopArt(kind, seed) {
  let b = '';
  if (kind === 'dot') b = D.mk('circle', [40, 40, 56], { fill: D.CORAL, fs: 'solid', sw: 7, r: 1, seed });
  if (kind === 'ring') b = D.mk('circle', [40, 40, 58], { fill: D.YEL, fs: 'zigzag', fw: 8, gap: 9, ang: 30, sw: 8, r: 1.2, seed });
  if (kind === 'square') b = D.mk('polygon', [[[14, 16], [66, 12], [68, 64], [12, 66]]], { fill: D.BLUE, fs: 'hachure', fw: 8, gap: 9, ang: 70, sw: 7, r: 1.1, seed });
  if (kind === 'bluedot') b = D.mk('circle', [40, 40, 50], { fill: D.BLUE, fs: 'cross-hatch', fw: 6, gap: 10, ang: 20, sw: 7, r: 1.2, seed });
  return D.svg(80, 80, b);
}
// the flag planted on the desk where the road ends: Workshop 1 (130 x 260; the foot of the pole is at 22, 252)
function flagArt(seed = 4060) {
  let b = D.mk('polygon', [[[24, 14], [122, 36], [96, 62], [124, 92], [26, 98]]], { fill: D.CORAL, fs: 'zigzag', fw: 10, gap: 12, ang: 70, off: [5, 2], sw: 7, r: 1.2, seed });
  b += D.tube([[22, 252], [22, 8]], 9, D.NAVY, { seed: seed + 1, ow: 4 });
  b += D.mk('ellipse', [24, 250, 44, 14], { fill: D.NAVY, fs: 'solid', sw: 5, r: 0.8, seed: seed + 2 });
  return D.svg(130, 260, b);
}
// a string a name hangs off, from a stop's label down to the name (w x h): a long, gently curved marker line,
// bowed one way or the other (bend), with a small knot where it meets the name
const stringArt = (w, h, bend, seed) => D.svg(w, h,
  D.line([[w * 0.5, 4], [w * 0.5 + bend, h * 0.38], [w * 0.5 - bend * 0.6, h * 0.72], [w * 0.5 + bend * 0.2, h - 8]], { stroke: D.BLUE, sw: 6, r: 0.9, seed, single: true }) +
  D.mk('circle', [w * 0.5 + bend * 0.2, h - 8, 11], { fill: D.BLUE, fs: 'solid', sw: 4, r: 0.7, seed: seed + 1, single: true }));

// a potted plant (300 x 420)
function plantArt(seed = 4050) {
  let b = '';
  const leaves = [[[150, 280], [80, 150], [30, 120]], [[150, 280], [130, 120], [150, 30]], [[150, 280], [200, 150], [270, 110]], [[150, 280], [100, 200], [40, 220]], [[150, 280], [220, 210], [280, 240]]];
  leaves.forEach((pts, i) => {
    const [a, m, z] = pts;
    const d = `M ${a[0]} ${a[1]} Q ${m[0] - 40} ${m[1]} ${z[0]} ${z[1]} Q ${m[0] + 40} ${m[1] + 20} ${a[0]} ${a[1]} Z`;
    b += D.mk('path', [d], { fill: i % 2 ? D.BLUED : D.BLUE, fs: i === 2 ? 'solid' : 'hachure', fw: 8, gap: 11, ang: 40 + i * 23, sw: 6, r: 1.1, off: [3, -2], seed: seed + i });
  });
  b += D.mk('polygon', [[[70, 270], [232, 264], [214, 410], [88, 414]]], { fill: D.CORAL, fs: 'zigzag', fw: 11, gap: 14, ang: -20, off: [5, 2], sw: 8, r: 1.2, seed: seed + 20 });
  b += D.mk('polygon', [[[58, 262], [244, 256], [242, 296], [60, 300]]], { fill: D.CORAL, fs: 'solid', sw: 7, r: 1.1, seed: seed + 21 });
  return D.svg(300, 420, b);
}

const stop = (kind, seed, x, y) => ({ art: stopArt(kind, seed), x: x - 40, y: y - 40, w: 80, h: 80, name: 'Timeline stop' });
const lab = (text, x, y, w, extra = {}) => Object.assign({ text, x, y, w, h: 110, size: 42, bold: true, color: C.navy, lineH: 1.02, name: 'Timeline: ' + (Array.isArray(text) ? text.map((r) => r.text).join('') : text) }, extra);
const date = (d) => ({ text: d, color: C.coral, font: F.head, breakLine: true });

const FLAG = { x: 1630, w: 130, h: 260 };
const flagY = D.deskTopAt(FLAG.x + 22).front - 14 - 252;

const items = [
  { art: roadArt(), ...ROAD, name: 'Timeline road' },
  stop('square', 4011, 250, 150),
  stop('dot', 4012, 660, 200),
  stop('ring', 4013, 1150, 140),
  stop('bluedot', 4014, 1766, 330),

  lab([date('Week 1'), { text: 'Team roles set' }], 120, 196, 340, { h: 120, name: 'Timeline: Week 1, team roles set' }),
  lab([date('Weeks 2-3'), { text: 'Room 2008 booked,', breakLine: true }, { text: 'permission form' }], 520, 230, 450, { h: 160, name: 'Timeline: Weeks 2-3, Room 2008 booked, permission form' }),
  lab([date('Weeks 4-6'), { text: 'Lessons and', breakLine: true }, { text: 'website' }], 1010, 176, 420, { h: 160, name: 'Timeline: Weeks 4-6, lessons and website' }),
  lab([date('Weeks 7-8'), { text: 'Flyers to', breakLine: true }, { text: 'parents' }], 1380, 270, 340, { h: 160, align: 'right', name: 'Timeline: Weeks 7-8, flyers to parents' }),

  // task assignments: each name hangs off the stop it belongs to, on a string of its own length.
  { art: stringArt(44, 62, 9, 4022), x: 528, y: 386, w: 44, h: 62, name: 'String' },
  { text: [{ text: 'Krishay: ', color: C.blueDark }, { text: 'room and', breakLine: true }, { text: 'permission forms' }], x: 520, y: 446, w: 470, h: 120, size: 46, bold: true, color: C.navy, lineH: 1.0, name: 'Task: Krishay' },
  { art: stringArt(44, 78, -10, 4021), x: 1046, y: 336, w: 44, h: 78, name: 'String' },
  { text: [{ text: 'Gagan: ', color: C.blueDark }, { text: 'website', breakLine: true }, { text: 'and lessons' }], x: 1040, y: 412, w: 420, h: 120, size: 46, bold: true, color: C.navy, lineH: 1.0, name: 'Task: Gagan' },
  { art: stringArt(44, 104, 8, 4023), x: 1576, y: 424, w: 44, h: 104, name: 'String' },
  { text: [{ text: 'Woody: ', color: C.blueDark }, { text: 'flyers', breakLine: true }, { text: 'and partner clubs' }], x: 1032, y: 532, w: 580, h: 120, size: 46, bold: true, color: C.navy, align: 'right', lineH: 1.0, name: 'Task: Woody' },

  // the title, low
  { text: [{ text: 'PLANNING', color: C.navy, breakLine: true }, { text: 'PROCESS', color: C.blue }], x: 46, y: 568, w: 1200, h: 320, size: 164, font: F.title, lineH: 0.86, name: 'Title' },
  { text: '8 WEEKS, 8 WEEKLY MEETINGS', x: 54, y: 884, w: 1200, h: 70, size: 50, font: F.head, color: C.coral, name: 'Weeks and meetings' },

  { art: D.desk(), x: D.DESK.x, y: D.DESK.y, w: D.DESK.w, h: D.DESK.h, name: 'Desk (ground)' },
  { rect: true, x: 0, y: 1047, w: 206, h: 40, fill: C.sky, name: 'Floor' },

  // the end of the road: a flag planted on the desk for Workshop 1
  { art: D.mugArt({ color: D.BLUE, seed: 4041 }), x: 990, y: on(1060, 200), w: 147, h: 200, name: 'Mug of pencils' },
  { art: D.cansArt(4031), x: 1176, y: on(1250, 200), w: 170, h: 200, name: 'Cans' },
  { art: D.wristbandArt(4032), x: 1340, y: on(1450, 140, 2), w: 238, h: 140, name: 'Wristband' },
  { art: flagArt(), x: FLAG.x, y: flagY, w: FLAG.w, h: FLAG.h, name: 'Flag: Workshop 1' },
  { text: [{ text: 'Workshop 1', breakLine: true }, { text: 'Thursday, 2:55 PM', color: C.coral }], x: 1090, y: flagY - 42, w: 520, h: 120, size: 46, font: F.head, color: C.navy, align: 'right', lineH: 1.0, name: 'Timeline: Workshop 1' },
  { art: plantArt(), x: 1790, y: on(1860, 300), w: 214, h: 300, name: 'Plant, cut off by the edge' }
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Planning process',
    seconds: 35,
    covers: 'Timeline, task assignments, planning meetings',
    say: 'We planned for 8 weeks and met 8 times, once a week. In week 1 we set team roles, in weeks 2 and 3 we booked Room 2008 and set up the permission Google Form, in weeks 4 to 6 we built the lessons and the website, and in weeks 7 and 8 the flyers went to middle school parents. Workshop 1 was on a Thursday at 2:55 PM. Gagan led the website and lessons, Krishay the room and permission forms, and Woody the flyers and partner clubs.'
  }
};
