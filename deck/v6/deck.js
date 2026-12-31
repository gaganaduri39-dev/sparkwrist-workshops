/* SparkWrist Workshops: the FBLA Event Planning slides, the final copy, 13 slides.
 *
 * One slide for the opening, then the eight rows of the judges' rating sheet in the sheet's own order (two slides each
 * for Event Overview, Execution Summary and Evaluation & Reflection), and one to close. Each title is the row's name and
 * the line under it is the sheet's wording, so a judge can tick each item as it goes by.
 *
 * What changed from the fifth version: titles are pictures, so they survive a Canva import; the stacks of identical
 * boxes are gone; the room layout, the arrival route, the minute-by-minute plan and the goal bars are real diagrams.
 *
 * SAMPLES: a slide with a yellow "Sample" tag on the bottom strip holds made-up numbers, and anything in [brackets] is
 * a prompt for the team's own words. Both are listed in SAMPLES-TO-REPLACE.md. Everything else is a fact from
 * js/content.js, design/FACTS.md or the team's own permission form. */
const K = require('./kit.js');
const { C, F, T, W, GY, text, width, sticker, place, doodle, swoop, ground, sky, scene, box, block, frame, list, logoMark, heading, wordmark, rule, spot, polaroid, tag, bubble, paper, cssText, RNRUN, hash } = K;
const N = C.navy, B = C.blue, Y = C.yellow, WH = C.white, SOFT = '4A5B78', MIST = 'C9D9F8', ICE = 'C6DAFE';

const slides = [];
const add = (mode, items, notes) => slides.push({ bg: T[mode].bg, items: items.flat(Infinity).filter(Boolean), notes, mode });
const card = (x, y, w, h, mode = 'day', o = {}) => [block(x, y, w, h, mode, { fill: o.blockFill }), box(x, y, w, h, mode, o.box || {})];
// arrows: a fat solid one, and a thin pen one. rot 0 points right.
const fat = (cx, cy, size, color = B, rot = 0) => doodle('arrow-28', cx - size / 2, cy - size / 2, size, { rot: 45 + rot, color, name: 'Hand-drawn arrow' });
const pen = (cx, cy, size, color = N, rot = 0) => doodle('arrow-38', cx - size / 2, cy - size / 2, size, { rot: 45 + rot, color, fat: 2.6, name: 'Hand-drawn arrow' });
const mid = (t, x, y, w, h, o = {}) => text(t, x, y, w, h, Object.assign({ align: 'center', valign: 'middle', lineH: 1 }, o));
// a sticker, a heading and a line or two, straight on the background
const row = (mode, pic, x, y, w, headT, words, o = {}) => { const s = o.s || 128, tx = x + s + 28; return [
  sticker(pic, x, y + (o.dy || 0), s, { rot: o.rot || 0, name: 'Sticker: ' + headT }),
  text(headT, tx, y, w - s - 28, 56, { size: o.hs || 45, font: F.black, color: T[mode].accent, valign: 'middle', spacing: -0.8, lineH: 1, name: headT }),
  text(words, tx, y + 58, w - s - 28, o.wh || 98, { size: o.ws || 35, font: F.medium, color: T[mode].body, lineH: 1.06, name: headT + ': words' })
]; };
// The logo as a tilted sticker: plain shapes, so it stays editable.
const logoTile = (x, y, size, rot) => [
  { rect: true, x: x + 12, y: y + 12, w: size, h: size, fill: B, radius: 22, rot, name: 'Logo tile shadow' },
  { rect: true, x, y, w: size, h: size, fill: WH, line: N, lineW: 6, radius: 22, rot, name: 'Logo tile' },
  Object.assign(logoMark(x + size * 0.17, y + size * 0.17, size * 0.66), { rot })
];

/* 1. Title ------------------------------------------------------------------------------------------------- */
// The approved title scene: three centred lines that grow, the names under them, 3 canned goods on the strip.
const TITLE = (() => {
  const w = 1320, h = 448, X = (W - w) / 2, L = (t, cy, size, font, color, sp) => { const ww = width(t, font, size, sp); return [ww, cssText(t, (w - ww) / 2, cy - size / 2, size, font, color, sp)]; };
  const [, a] = L('FBLA EVENT PLANNING', 64, 60, F.head, N, 1.1), [, b] = L('SPARKWRIST', 162, 100, F.black, B, -0.8), [wc, c] = L('WORKSHOPS', 318, 180, F.black, N, -1.8);
  return { name: 'Title: SparkWrist Workshops', alt: 'FBLA Event Planning. SparkWrist Workshops', x: X, y: 84, w, h, html: `<div style="position:relative;width:${w}px;height:${h}px"><div id="t" style="position:absolute;left:${(w - wc) / 2 - 22}px;top:${318 - 80}px;width:${wc + 44}px;height:172px"></div>${a}${b}${c}</div>` + RNRUN(hash('WORKSHOPS'), ['t'], { type: 'highlight', animate: false, color: '#' + Y, padding: 0 }) };
})();
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  sticker('spark', 150, 84, 120, { rot: -12, name: 'Small spark' }), sticker('spark', 64, 196, 64, { rot: 10, name: 'Small spark' }),
  TITLE,
  text([['Gagan Aduri', N, { breakLine: true }], ['Krishay Kondapalli', N, { breakLine: true }], ['Woody Liu', N]], 560, 532, 800, 172, { size: 43, font: F.title, align: 'center', valign: 'middle', lineH: 1.1, name: 'Names' }),
  mid('Bridgeland High School', 560, 712, 800, 48, { size: 33, font: F.head }),
  place('laptop', 128, GY + 5, { h: 300 }),
  place('shield', 1718, GY + 5, { h: 400 }),
  place('can', 824, GY + 5, { h: 178 }), place('can', 960, GY + 5, { h: 194 }), place('can', 1096, GY + 5, { h: 178 }),
  text([['Still running', B, { font: F.black, breakLine: true }], ['every Monday and Tuesday', B]], 56, 496, 500, 100, { size: 36, font: F.title, lineH: 1.06, name: 'Note' }),
  doodle('curve-31', 172, 610, 44, { color: B, name: 'Hand-drawn arrow' })
], { title: 'Title', seconds: 8, covers: 'Introduction: the event, the team, the school', who: 'All three', say: 'Hi judges. We are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops.' });

/* 2. Event Overview: the problem, then our solution in three steps ------------------------------------------ */
const step = (i, words, pic, fill, o = {}) => { const x = 110 + i * 600, w = 500; return [
  card(x, 738, w, 252, 'day', { blockFill: fill, box: { lineW: 5 } }),
  place(pic, x + w / 2, 806, Object.assign({ h: 156 }, o)),
  mid(`Step #${i + 1}`, x + 20, 806, w - 40, 60, { size: 52, font: F.black, spacing: -1, name: 'Step' }),
  mid(words, x + 14, 866, w - 28, 108, { size: 41, font: F.title, lineH: 1.04, name: 'Step: words' })
]; };
add('day', [
  scene('day'), heading('day', 'EVENT', 'OVERVIEW', 'We noticed a problem...'),
  doodle('underline-30', 120, 458, 440, { h: 60, color: Y, name: 'Marker strokes under the number' }),
  wordmark('37%', 104, 214, 226, { marker: false }),
  text('of U.S. public middle schools', 652, 248, 1120, 78, { size: 62, font: F.black, color: B, valign: 'middle', spacing: -1.2, lineH: 1 }),
  text('reported cyberbullying among students at least once a week', 652, 330, 1040, 118, { size: 45, font: F.title, lineH: 1.04 }),
  text('Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043)', 652, 450, 1100, 76, { size: 27, font: F.head, color: '24447A', lineH: 1.08 }),
  text('Our solution:', 110, 546, 380, 74, { size: 54, font: F.title, valign: 'middle', spacing: -0.8, lineH: 1 }),
  wordmark('SPARKWRIST', 446, 524, 92, { marker: false, color: B }), text('in three steps', 1040, 546, 420, 74, { size: 54, font: F.title, valign: 'middle', spacing: -0.8, lineH: 1 }),
  step(0, [['Bring', N, { breakLine: true }], ['3 canned goods', B, { font: F.black }]], 'can', Y),
  step(1, [['Get a ', N], ['wristband', B, { font: F.black }], [',', N, { breakLine: true }], ['your ticket in', N]], 'ticket', B),
  step(2, [['Learn to code', B, { font: F.black, breakLine: true }], ['and stay safe online', N]], 'laptop', Y),
  fat(667, 866, 74, N), fat(1267, 866, 74, N)
], { title: 'Event Overview: why this event', seconds: 32, covers: 'Event Overview: the rationale, and the event in three steps', who: 'Gagan', say: 'We noticed a problem. 37 percent of U.S. public middle schools reported cyberbullying among students at least once a week. We cannot fix that alone, but we can teach students to protect themselves. Our solution is SparkWrist Workshops, in three steps. Bring 3 canned goods for MESA Outreach. Get a wristband, which is your ticket in. Then learn to code and stay safe online.' });

/* 3. Event Overview ------------------------------------------------------------------------------------------- */
add('day', [
  scene('day'), heading('day', 'EVENT', 'OVERVIEW', 'Purpose, goals, target audience, event type'),
  row('day', 'bulb', 70, 262, 950, 'Purpose', 'Teach middle schoolers real Python and how to stay safe online', { s: 150 }),
  row('day', 'backpack', 70, 448, 950, 'Target audience', '6th to 8th graders, starting with Sprague Middle School, where two of us went', { s: 150 }),
  row('day', 'calendar', 70, 634, 950, 'Event type', 'A free after-school workshop series with a canned goods drive', { s: 150 }),
  row('day', 'trophy', 70, 820, 950, 'Goals', [['Fill ', N], ['15 spots', B, { font: F.black }], [', collect ', N], ['90 canned goods', B, { font: F.black }], [' for MESA Outreach, finish ', N], ['6 projects', B, { font: F.black }]], { s: 150 }),
  frame('site-home.png', 1090, 268, 740, 'day', { name: 'our website, sparkwrist.xyz', blockFill: B }),
  text('We built our own website: sparkwrist.xyz', 1190, 650, 660, 52, { size: 32, font: F.title, color: B, valign: 'middle', lineH: 1 }),
  doodle('arrow-86', 1098, 646, 70, { rot: -20, color: B, fat: 2, name: 'Hand-drawn arrow' }),
  paper(1090, 764, 740, 224, { fill: Y, behind: N, rot: -1, pinSize: 84, pinDx: 296 }),
  text([['Why it fits together', N, { font: F.black, size: 42, breakLine: true }], ['Middle school is where the problem is. A series gives time to build real projects. Asking for cans, not money, keeps it free.', N]], 1122, 784, 680, 190, { size: 33, font: F.title, lineH: 1.03, rot: -1, name: 'Rationale' })
], { title: 'Event Overview', seconds: 34, covers: 'Event Overview: purpose, goals, target audience, event type, and why they fit together', who: 'Gagan', say: 'Our purpose is to teach middle schoolers real Python and how to stay safe online. Our audience is 6th to 8th graders, starting with Sprague Middle School, which two of us attended. It is a free after-school series, not a one-day event, because students need time to build something real. And instead of a fee we ask for canned goods, so it stays free and it helps MESA Outreach. We set three goals: fill 15 spots, collect 90 canned goods, and finish 6 projects.' });

/* 4. Planning Process ----------------------------------------------------------------------------------------- */
// The approved climbing timeline: each stage is taller and a shade stronger, with a hand-drawn arrow to the next.
const SX = 540, SW = 272, SP = 264, TOP = [728, 673, 643, 608, 553], TINT = [WH, 'DCE8FF', 'C6DAFE', 'A9C8FF', Y];
const STAGES = [                                   // the bar | in the words is a line break
  ['Week 1', 'Team roles set', 'hands', { h: 128 }, 'underline-15'],
  ['Weeks 2 to 3', 'Room 2008 and|permission slip', 'door', { h: 152 }, 'underline-17'],
  ['Weeks 4 to 6', 'Lessons and|website built', 'laptop', { w: 212 }, 'underline-11'],
  ['Weeks 7 to 8', 'Flyer and email|to the principal', 'megaphone', { w: 214 }, 'underline-15'],
  ['Now', 'Every Monday|and Tuesday', 'rocket', { h: 270, rot: -45 }, 'underline-17']
];
const midOf = (i) => SX + i * SP + SW / 2;
const bars = STAGES.map((st, i) => ({ rect: true, x: SX + i * SP, y: TOP[i], w: SW, h: GY - TOP[i] + 40, fill: TINT[i], line: N, lineW: 4, radius: 18, name: 'Stage ' + (i + 1) }));
const inBars = STAGES.map(([when, what, pic, size, line], i) => { const w = Math.min(230, Math.round(width(when, F.black, 40, -0.7) * 1.1)); return [
  mid(when, SX + i * SP + 6, TOP[i] + 14, SW - 12, 52, { size: 40, font: F.black, spacing: -0.7, name: 'Stage: when' }),
  doodle(line, midOf(i) - w / 2, TOP[i] + 68, w, { h: 15, fat: w < 180 ? 4 : 0, color: i === 4 ? N : B, name: 'Hand-drawn underline' }),
  text(what.split('|').map((ln, k, all) => [ln, N, k < all.length - 1 ? { breakLine: true } : {}]), SX + i * SP + 8, TOP[i] + 88, SW - 16, 82, { size: 31, font: F.title, align: 'center', lineH: 1.06, name: 'Stage: what' }),
  place(pic, midOf(i), GY + 5, size)
]; });
const hop = (i) => { const join = SX + (i + 1) * SP + 4; return swoop('curve-4', [join - 64, TOP[i] - 14], [join + 62, TOP[i + 1] - 14], { color: N, fat: 2 }); };
add('day', [
  sky('day', { right: 'calendar', size: 250 }), heading('day', 'PLANNING', 'PROCESS', 'Timeline, task assignments, planning meetings'),
  bars, ground('day'),
  text('Planning meetings', 60, 268, 440, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1, name: 'Heading: planning meetings' }),
  text([['[Met every week,', N, { breakLine: true }], ['notes after each one]', N]], 60, 330, 440, 88, { size: 34, font: F.title, lineH: 1.06, name: 'Our meetings' }),
  polaroid('A close-up of one page of our meeting notes', 'Our notes from [date]', 72, 478, 392, 492, { rot: -3, back: Y }),
  text('Task assignments', 540, 268, 700, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1 }),
  list([[['Gagan', true], [': website and lessons', false]], [['Krishay', true], [': room and permission slips', false]], [['Woody', true], [': flyers and outreach', false]]], 552, 340, 860, 'day', { size: 40, gap: 66, iconSize: 58 }),
  text('Timeline', 540, 660, 260, 56, { size: 42, font: F.black, valign: 'middle', spacing: -0.8, lineH: 1 }),
  inBars, [0, 1, 2, 3].map(hop),
  place('flag', 1812, TOP[4] + 5, { h: 150 }),
  text([['Next:', N, { breakLine: true }], ['Showcase Day', B, { font: F.black, size: 40 }]], 1380, 380, 344, 100, { size: 34, font: F.title, align: 'right', lineH: 1.02, name: 'What is next' }),
  tag('Sample: put in your own weeks')
], { title: 'Planning Process', seconds: 36, covers: 'Planning Process: timeline, task assignments, documented planning meetings', who: 'Krishay, then each of you says your own line', say: 'Here is our timeline. [Week one]: team roles. Then we booked Room 2008, made the permission slip, built the lessons and the website, and sent our flyer to the Sprague principal. Now workshops run every Monday and Tuesday, and next is Showcase Day. Gagan: I led the website and the lessons. Krishay: I handled the room and the permission slips. Woody: I ran the flyers and the outreach. [We met every week and wrote notes after each meeting.] Here is one page.' });

/* 5. Budget ---------------------------------------------------------------------------------------------------- */
const money = (y, pic, what, more, amt, o = {}) => [
  sticker(pic, 112, y, 96, { edge: false, rot: o.rot || 0 }),
  text(what, 232, y + 2, 400, 48, { size: 38, font: F.black, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(more, 232, y + 50, 580, 44, { size: 29, font: F.medium, color: SOFT, valign: 'middle', lineH: 1 }),
  text(amt, 640, y + 2, 236, 56, { size: o.size || 44, font: F.black, color: N, align: 'right', valign: 'middle', lineH: 1 })
];
const spent = (i, pic, what, n) => { const y = 344 + i * 68; return [
  sticker(pic, 984, y - 3, 66, { edge: false }),
  text(what, 1066, y, 450, 60, { size: 34, font: F.title, valign: 'middle', lineH: 1 }),
  { rect: true, x: 1484, y: y + 12, w: Math.round(n / 60 * 200), h: 36, fill: B, radius: 6, name: 'Bar: ' + what },
  text('$' + n, 1690, y, 124, 60, { size: 40, font: F.black, align: 'right', valign: 'middle', lineH: 1 })
]; };
const sum = (x, w, n, cap, color = N) => [mid(n, x, 800, w, 126, { size: 118, font: F.black, color, spacing: -2.6, name: cap }), mid(cap, x, 924, w, 48, { size: 34, font: F.title, color: SOFT })];
add('day', [
  scene('day', { right: 'money', size: 280 }), heading('day', '', 'BUDGET', 'Full income/expense breakdown: donations, in-kind, revenue', { size: 128 }),
  paper(84, 266, 820, 500, { behind: B, pin: 'clip', pinDx: 340, pinSize: 92, pinRot: 40, pinUp: 0.42 }),
  text('Money in', 116, 276, 500, 60, { size: 46, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  money(346, 'heart', 'Donations', 'from [who donated]', '$130'),
  money(456, 'school', 'In-kind support', 'Room 2008 and teacher supervision', 'No charge', { size: 40 }),
  money(566, 'ticket', 'Revenue', 'Wristbands are earned, never sold', '$0'),
  rule(116, 680, 756), text('Total in', 116, 692, 400, 62, { size: 42, font: F.black, valign: 'middle', lineH: 1 }), text('$130', 600, 692, 276, 62, { size: 50, font: F.black, color: B, align: 'right', valign: 'middle', lineH: 1 }),
  paper(954, 266, 882, 500, { behind: Y, pin: 'clip', pinDx: 372, pinSize: 92, pinRot: 40, pinUp: 0.42 }),
  text('Money out', 984, 276, 400, 60, { size: 46, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }), text('[We kept every receipt]', 1300, 280, 400, 54, { size: 30, font: F.title, color: SOFT, align: 'right', valign: 'middle', lineH: 1, name: 'Receipts' }),
  spent(0, 'pizza', 'Pizza, donuts and drinks', 60), spent(1, 'ticket', 'Wristbands', 24), spent(2, 'laptop', 'Website domain', 12), spent(3, 'megaphone', 'Flyer printing', 10), spent(4, 'pencil', 'Supplies', 6),
  rule(986, 690, 828), text('Total out', 986, 698, 400, 60, { size: 42, font: F.black, valign: 'middle', lineH: 1 }), text('$112', 1540, 698, 274, 60, { size: 50, font: F.black, color: B, align: 'right', valign: 'middle', lineH: 1 }),
  sum(84, 330, '$130', 'budget'), mid('−', 414, 800, 90, 126, { size: 100, font: F.black, color: B }), sum(504, 320, '$112', 'spent'), mid('=', 824, 800, 100, 126, { size: 100, font: F.black, color: B }),
  mid('$18', 924, 800, 260, 126, { size: 118, font: F.black, spacing: -2.6, name: 'What is left' }),
  wordmark('UNDER BUDGET', 1204, 808, 84), text('so far, and workshops are still running', 1190, 924, 650, 48, { size: 33, font: F.title, color: SOFT, valign: 'middle', lineH: 1 }),
  tag()
], { title: 'Budget', seconds: 36, covers: 'Budget: income and expenses by category, donations, in-kind support, revenue, and the outcome', who: 'Woody', say: 'Money came in three ways. $[130] in donations from [who donated]. Room 2008 and two supervising teachers as in-kind support, at no charge. And zero revenue on purpose, because wristbands are earned with canned goods, never sold. Money went out in five categories. The biggest is food: pizza, donuts and drinks, $[60]. Then wristbands, our website domain, flyers and supplies. That is $[112] out of $[130], so we are $[18] under budget. [Say what the money left over is for.]' });

/* 6. Logistics -------------------------------------------------------------------------------------------------- */
// The room, drawn to be read across a table: walls, door, screen, five tables of three, who stands where.
const PX = 84, PY = 262, PW = 1010, PH = 572;
const tbl = (x, y) => [{ rect: true, x: PX + x, y: PY + y, w: 238, h: 72, fill: C.sky, line: B, lineW: 3, radius: 10, name: 'Table' }, [0, 1, 2].map((i) => [sticker('laptop', PX + x + 12 + i * 74, PY + y + 4, 64, { edge: false, name: 'Laptop' }), { rect: true, x: PX + x + 22 + i * 74, y: PY + y + 80, w: 46, h: 36, fill: B, radius: 12, name: 'Student seat' }])];
const dot = (x, y, fill, name) => ({ oval: true, x: PX + x, y: PY + y, w: 46, h: 46, fill, line: N, lineW: 3, name });
const say6 = (t, x, y, w, o = {}) => text(t, PX + x, PY + y, w, 40, Object.assign({ size: 28, font: F.head, valign: 'middle', lineH: 1 }, o));
const R6 = { s: 112, hs: 42, ws: 32, wh: 88 };
const way = (i, pic, size, headT, words) => { const x = 84 + i * 462; return [
  place(pic, x + 62, GY + 5, size),
  text(headT, x + 142, 872, 260, 52, { size: 38, font: F.black, color: Y, valign: 'middle', spacing: -0.5, lineH: 1, name: headT }),
  text(words, x + 142, 924, 268, 80, { size: 29, font: F.medium, color: WH, lineH: 1.04, name: headT + ': words' })
]; };
add('night', [
  scene('night', { right: 'alarm', size: 270 }), heading('night', '', 'LOGISTICS', 'Venue, vendors, staffing, layout diagrams', { size: 128 }),
  block(PX, PY, PW, PH, 'night', { fill: B, radius: 10 }), { rect: true, x: PX, y: PY, w: PW, h: PH, fill: WH, radius: 10, name: 'Plan sheet' },
  { rect: true, x: PX + 18, y: PY + 18, w: PW - 36, h: PH - 36, fill: 'F6FAFF', line: N, lineW: 5, name: 'The walls of Room 2008' },
  text([['Room 2008', B, { font: F.black, size: 38, breakLine: true }], ['15 seats, 5 tables of 3', N]], PX + 42, PY + 34, 330, 88, { size: 27, font: F.head, lineH: 1.02, name: 'Layout title' }),
  { rect: true, x: PX + 372, y: PY + 30, w: 270, h: 16, fill: N, radius: 6, name: 'Projector screen' }, say6('Projector screen', 372, 48, 270, { align: 'center' }),
  dot(484, 94, Y, 'Leader'), say6('1 leader teaches', 540, 97, 250),
  tbl(60, 176), tbl(386, 176), tbl(712, 176), tbl(221, 346), tbl(551, 346),
  dot(319, 240, Y, 'Leader'), dot(645, 240, Y, 'Leader'), say6('2 leaders help', 558, 296, 220, { align: 'center' }),
  { rect: true, x: PX + 58, y: PY + 356, w: 138, h: 70, fill: Y, line: N, lineW: 3, radius: 10, name: 'Canned goods table' }, [0, 1, 2].map((i) => place('can', PX + 86 + i * 41, PY + 418, { h: 54 })), say6('Canned goods', 25, 430, 204, { align: 'center' }),
  { rect: true, x: PX + 814, y: PY + 356, w: 138, h: 70, fill: Y, line: N, lineW: 3, radius: 10, name: 'Snack table' }, sticker('pizza', PX + 820, PY + 358, 66, { edge: false }), sticker('donut', PX + 882, PY + 360, 60, { edge: false }), say6('Snacks', 814, 430, 138, { align: 'center' }),
  { rect: true, x: PX + 52, y: PY + PH - 26, w: 160, h: 18, fill: Y, line: N, lineW: 3, name: 'Door' }, say6('Door', 52, PH - 68, 160, { align: 'center' }),
  dot(232, PH - 78, N, 'Teacher'), dot(286, PH - 78, N, 'Teacher'), say6('2 teachers supervise', 344, PH - 75, 300),
  row('night', 'school', 1140, 258, 720, 'Venue', 'Room 2008, Bridgeland High School', R6),
  row('night', 'clipboard', 1140, 382, 720, 'Staff', 'Mr. Mosley and Mr. Watson supervise. The three of us teach.', R6),
  row('night', 'bag', 1140, 548, 720, 'Vendors', '[wristband maker], [print shop], and [pizza place]', R6),
  row('night', 'laptop', 1140, 714, 720, 'Gear', 'Students code in the browser, so there is nothing to install', R6),
  way(0, 'backpack', { h: 116 }, '3:10 PM', 'Drop-off, right after middle school'), way(1, 'door', { h: 120 }, '55 minutes', 'In the room the whole time'), way(2, 'shield', { h: 116 }, 'Wait inside', 'With a teacher, never outside'), way(3, 'car', { w: 132 }, '4:05 PM', 'A teacher walks each one to the car'),
  [0, 1, 2].map((i) => pen(84 + (i + 1) * 462 - 38, 898, 56, B)),
  tag('Sample layout')
], { title: 'Logistics', seconds: 36, covers: 'Logistics: venue, vendors, staffing, a layout diagram, and the arrival and pick-up route', who: 'Krishay', say: 'Our venue is Room 2008 at Bridgeland High School. This is our layout: 15 seats, one for each spot. One of us teaches at the screen and two help at the tables. Mr. Mosley and Mr. Watson supervise, and the canned goods table is the first thing students see at the door. Our vendors are [wristband maker], [print shop] and [pizza place]. The bottom row is the route we planned for every student: drop-off at 3:10, 55 minutes in the room, then they wait inside until a teacher walks them to the car at 4:05.' });

/* 7. Marketing & Promotion ---------------------------------------------------------------------------------- */
const voice = (i, pic, to, words) => { const y = 262 + i * 218; return [
  sticker(pic, 700, y + 24, 116), bubble(866, y, 440, 164, { at: 76, line: B }),
  text(to, 892, y + 14, 400, 46, { size: 34, font: F.black, color: B, valign: 'middle', spacing: -0.5, lineH: 1, name: to }),
  text(words, 892, y + 64, 398, 84, { size: 30, font: F.title, lineH: 1.03, name: to + ': the message' })
]; };
const count = (i, n, what) => { const y = 346 + i * 178; return [
  text(n, 1392, y, 210, 104, { size: 96, font: F.black, valign: 'middle', spacing: -2.4, lineH: 1, name: what }),
  text(what, 1606, y, 220, 104, { size: 34, font: F.title, valign: 'middle', lineH: 1.02, name: what }),
  i < 2 ? fat(1452, y + 138, 58, B, 90) : null
]; };
add('night', [
  scene('night', { right: 'megaphone', size: 270 }), heading('night', 'MARKETING &', 'PROMOTION', 'Targeted strategies used to promote the event'),
  frame('flyer.png', 84, 268, 330, 'night', { name: 'our flyer for Sprague families', blockFill: Y, line: WH }).map((el) => el && Object.assign(el, { rot: -4 })),
  frame('site-home.png', 236, 594, 430, 'night', { name: 'our website', blockFill: B, line: WH }).map((el) => el && Object.assign(el, { rot: 3 })),
  text([['3 platforms: ', Y, { font: F.black }], ['a flyer with a QR code, our website, and email', WH]], 84, 846, 590, 96, { size: 33, font: F.title, lineH: 1.06, name: 'Platforms' }),
  voice(0, 'backpack', 'To students', 'Crack secret codes, build a quiz game, eat pizza.'),
  voice(1, 'house', 'To parents', 'It is free. A teacher walks your child to your car.'),
  voice(2, 'school', 'To the principal', 'Only 15 spots, for Sprague students, right after school.'),
  paper(1360, 262, 480, 600, { behind: B, rot: 0 }),
  text('How we measured it', 1392, 284, 430, 58, { size: 40, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  count(0, '300', 'flyers given out'), count(1, '85', 'QR code scans'), count(2, '15', 'sign-ups: every spot'),
  place('can', 760, GY + 5, { h: 112 }), place('can', 836, GY + 5, { h: 124 }), place('can', 912, GY + 5, { h: 112 }),
  text([['New idea: ', Y, { font: F.black }], ['the ticket is 3 canned goods, and our website counts every can', WH]], 980, 896, 850, 96, { size: 35, font: F.title, lineH: 1.04, name: 'New idea' }),
  tag()
], { title: 'Marketing & Promotion', seconds: 36, covers: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach, innovation', who: 'Woody', say: 'We told one story three ways. Students heard: crack secret codes, build a quiz game, eat pizza. Parents heard: it is free, and a teacher walks your child to your car. The principal heard: only 15 spots, for Sprague students, right after school. We used a flyer with a QR code, our website and email. And we counted: [300] flyers, [85] scans, [15] sign-ups. Our new idea is the ticket itself. You cannot buy it. You earn it with canned goods, and our website counts every can.' });

/* 8. Legal & Risk Management ------------------------------------------------------------------------------- */
const ifs = (i, pic, bad, good) => { const y = 316 + i * 106; return [
  sticker(pic, 900, y, 92), text(bad, 1016, y - 2, 830, 48, { size: 35, font: F.black, color: WH, valign: 'middle', spacing: -0.4, lineH: 1, name: 'If: ' + bad }),
  text(good, 1016, y + 46, 830, 46, { size: 31, font: F.title, color: Y, valign: 'middle', lineH: 1, name: 'Then: ' + good }), i < 4 ? rule(1016, y + 96, 820, '2F4F86', 3) : null
]; };
const TICKS = ['Emergency contact', 'Adults allowed to pick up', 'Allergies and medical needs', 'Yes or no to photos', "Parent's signature"];
add('night', [
  scene('night', { right: 'shield', size: 270 }), heading('night', 'LEGAL & RISK', 'MANAGEMENT', 'Contracts, insurance, permits, safety plans'),
  paper(92, 268, 700, 350, { behind: B, rot: -1.2 }),
  text('Contract: the permission slip', 130, 288, 640, 56, { size: 41, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1, rot: -1.2 }),
  TICKS.map((t, i) => [sticker('check', 128 + i * 0.9, 353 + i * 50, 42, { edge: false, rot: -1.2, name: 'Tick' }), text(t, 188 + i, 349 + i * 50, 560, 48, { size: 33, font: F.title, valign: 'middle', lineH: 1, rot: -1.2 })]),
  row('night', 'umbrella', 92, 654, 730, 'Insurance', '[What covers the sessions]', { s: 92, hs: 40, ws: 32, wh: 48 }),
  row('night', 'idcard', 92, 758, 730, 'Permits', '[Who approved the room, and when]', { s: 92, hs: 40, ws: 32, wh: 48 }),
  text('Our risk plan: if this happens...', 900, 250, 900, 58, { size: 43, font: F.black, color: WH, valign: 'middle', spacing: -0.7, lineH: 1 }),
  ifs(0, 'alarm', 'A parent is late', 'The student waits inside with a teacher'),
  ifs(1, 'door', 'Someone not on the slip comes', 'The student stays with us'),
  ifs(2, 'bandage', 'A student is hurt or sick', 'Teachers call the parent, and 911 if needed'),
  ifs(3, 'can', 'Glass or opened food is donated', 'We only take sealed canned goods'),
  ifs(4, 'phone', 'A student overshares online', 'Accounts use made-up nicknames, never real names'),
  { rect: true, x: 92, y: 872, w: 1748, h: 126, fill: Y, radius: 14, name: 'Safety plan' }, sticker('shield', 104, 846, 164, { rot: -6 }),
  text([['Safety plan: no one waits outside', N, { font: F.black, size: 44, breakLine: true }], ['Adults supervise every session, and a teacher walks each student to someone named on the slip', N]], 290, 874, 1530, 122, { size: 33, font: F.title, valign: 'middle', lineH: 1.03, name: 'Safety plan: words' })
], { title: 'Legal & Risk Management', seconds: 36, covers: 'Legal & Risk Management: contracts, insurance, permits, safety plan, documentation, risk scenarios', who: 'Krishay', say: 'Our contract is a permission slip, signed by a parent for every student. It lists who can pick them up, an emergency contact, allergies, and a yes or no to photos. For insurance, [say what covers the sessions]. For permits, [say who approved Room 2008]. Then we planned for what could go wrong. A late parent: the student waits inside with a teacher. Someone not on the slip: the student stays with us. A student gets hurt: teachers call the parent, and 911 if needed. It comes down to one rule. No one waits outside.' });

/* 9. Execution Summary: the date, the photos, and one session minute by minute ------------------------------ */
// The real run sheet of the first workshop, drawn to scale: 32 px for each minute.
const RUN = [[5, 'Cans in,|wristbands|out', Y, N], [4, 'Log in', ICE, N], [21, 'Learn: guess what the code|does, run it, change it', B, WH], [12, 'Code lab:|fix real bugs', ICE, N], [9, 'Build a|codename maker', B, WH], [4, 'Quiz', Y, N]];
let at9 = 0;
const runBar = RUN.map(([m, words, fill, ink], i) => { const x = 80 + at9 * 32, w = m * 32; at9 += m; return [
  { rect: true, x, y: 800, w: w - 6, h: 84, fill, radius: 10, name: 'Minutes: ' + words.replace(/\|/g, ' ') },
  mid(i === 0 || m > 8 ? `${m} min` : `${m}`, x, 800, w - 6, 84, { size: 38, font: F.black, color: ink, name: 'Minutes' }),
  text(words.split('|').map((ln, k, all) => [ln, WH, k < all.length - 1 ? { breakLine: true } : {}]), x - (m < 6 ? 6 : 0), 894, w + (m < 6 ? 12 : -6), 112, { size: 27, font: F.title, color: WH, align: 'center', lineH: 1.02, name: 'What happens' })
]; });
add('night', [
  scene('night', { right: 'camera', size: 270 }), heading('night', 'EXECUTION', 'SUMMARY', 'Date of event, and photos'),
  polaroid('Students coding. Only students whose slip says yes to photos.', 'Coding in Room 2008', 96, 290, 540, 412, { rot: -2.5, back: Y }),
  polaroid('The canned goods table, filling up', 'Canned goods for MESA Outreach', 690, 292, 540, 412, { rot: 1.5, back: B, capSize: 30 }),
  polaroid('A teacher walking a student out', 'Pick-up at 4:05 PM', 1284, 290, 540, 412, { rot: -1.5, back: Y }),
  text([['First workshop: [date]. ', Y, { font: F.black }], ['[N] so far, and every one is planned to the minute:', WH]], 80, 734, 1700, 56, { size: 39, font: F.title, valign: 'middle', lineH: 1, name: 'One session' }),
  runBar
], { title: 'Execution Summary: the day', seconds: 34, covers: 'Execution Summary: date of the event, photo evidence, how it ran', who: 'Gagan', say: 'Our first workshop was on [date], and we have run [N] so far. Here it is in pictures: students coding, the canned goods table, and a teacher walking a student to the car. The bar at the bottom is our real run sheet from day one. Five minutes to collect cans and hand out wristbands, four to log in, twenty-one to learn, twelve in the code lab, nine to build their own codename maker, and a quiz. 55 minutes, planned to the minute.' });

/* 10. Execution Summary: challenges ------------------------------------------------------------------------ */
const TILT = [-1.2, 0.9, -0.7, 1.1];
const hurdle = (i, pic, bad, good, learned) => { const x = 84 + i * 446, w = 414, rot = TILT[i]; return [
  box(x, 286, w, 214, 'night', { lineW: 4 }), sticker(pic, x - 14, 236, 104, { rot: -6 }),
  text('The challenge', x + 100, 296, 300, 40, { size: 28, font: F.title, color: MIST, valign: 'middle', lineH: 1 }),
  text(bad, x + 26, 344, w - 44, 150, { size: 35, font: F.black, color: WH, spacing: -0.4, lineH: 1.02, name: 'Challenge' }),
  fat(x + w / 2, 540, 66, Y, 90),
  { rect: true, x: x + 12, y: 594, w, h: 206, fill: B, radius: 6, rot, name: 'Note, behind' }, { rect: true, x, y: 582, w, h: 206, fill: Y, radius: 6, rot, name: 'Note' },
  text([['What we did', '5B4A00', { font: F.title, size: 28, breakLine: true }], [good, N]], x + 26, 594, w - 40, 188, { size: 35, font: F.black, spacing: -0.4, lineH: 1.03, rot, name: 'What we did' }),
  sticker('bulb', x - 10, 820, 92), text('We learned', x + 82, 822, 300, 40, { size: 28, font: F.title, color: Y, valign: 'middle', lineH: 1 }),
  text(learned, x + 82, 864, w - 84, 140, { size: 33, font: F.title, color: WH, lineH: 1.04, name: 'What we learned' })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), heading('night', 'EXECUTION', 'SUMMARY', 'Challenges and how they were handled'),
  hurdle(0, 'alarm', 'Drop-off was set before middle school let out', 'We moved it to 3:10 PM, after their last bell', "Check the other school's schedule first"),
  hurdle(1, 'can', '"Bring food" could mean food that spoils', 'Every page and flyer now says canned goods', 'Say exactly what to bring'),
  hurdle(2, 'laptop', 'Beginners had nothing installed', 'Python that runs in the browser, on our website', 'Make the first step easy'),
  hurdle(3, 'warning', '[Something that went wrong during a session]', '[What you did on the spot]', '[What you changed after]')
], { title: 'Execution Summary: challenges', seconds: 32, covers: 'Execution Summary: challenges, how they were handled, and what we learned', who: 'Gagan, then Krishay for the last one', say: 'Not everything went to plan. Our first drop-off time was before middle school lets out. Mr. Mosley caught it, so we moved it to 3:10. We asked for food, and that could mean food that spoils, so now everything we print says canned goods. Beginners had nothing installed, so we put Python in the browser. Krishay: And in one session, [say what went wrong, and what you did on the spot]. Each one changed how we plan.' });

/* 11. Evaluation & Reflection: the numbers ------------------------------------------------------------------ */
const came = (i, label, n) => { const h = Math.round(n * 17), x = 176 + i * 172; return [
  { rect: true, x, y: 660 - h, w: 128, h, fill: i === 3 ? Y : B, radius: 10, name: `Bar: ${label} workshop, ${n} students` },
  mid(String(n), x - 10, 660 - h - 62, 148, 60, { size: 50, font: F.black, spacing: -1, name: 'Students at the ' + label }),
  mid(label, x - 20, 676, 168, 44, { size: 32, font: F.title, color: SOFT })
]; };
const goalBar = (i, n, g, what) => { const y = 328 + i * 142, w = 868; return [
  text([[String(n), B, { font: F.black, size: 56 }], [` of ${g} `, N, { font: F.black, size: 40 }], [what, N]], 968, y, w, 66, { size: 36, font: F.title, valign: 'middle', lineH: 1, name: 'Goal: ' + what }),
  { rect: true, x: 968, y: y + 70, w, h: 44, fill: WH, line: N, lineW: 4, radius: 12, name: 'Goal bar' },
  { rect: true, x: 972, y: y + 74, w: Math.round((w - 8) * n / g), h: 36, fill: n === g ? Y : B, radius: 9, name: 'Goal bar, filled: ' + what }
]; };
add('day', [
  scene('day', { right: 'trophy', size: 270 }), heading('day', 'EVALUATION &', 'REFLECTION', 'Attendance and satisfaction metrics, budget outcome (under/over)'),
  card(84, 270, 800, 462, 'day', { blockFill: B }),
  text('Attendance grew at every workshop', 120, 282, 740, 56, { size: 39, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1 }),
  [['1st', 9], ['2nd', 12], ['3rd', 14], ['4th', 15]].map(([l, n], i) => came(i, l, n)), rule(140, 660, 688),
  mid('4.8', 84, 774, 280, 150, { size: 146, font: F.black, spacing: -3, name: 'Satisfaction' }),
  [0, 1, 2, 3, 4].map((i) => sticker('star', 384 + i * 98, 762, 98, { name: 'Star' })),
  text([['out of 5 from families', N, { font: F.black, size: 40, breakLine: true }], ['12 parent surveys so far', SOFT]], 392, 868, 520, 112, { size: 34, font: F.title, lineH: 1.04, name: 'Satisfaction: words' }),
  text('Our three goals', 968, 262, 700, 58, { size: 43, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1 }),
  goalBar(0, 15, 15, 'spots filled'), goalBar(1, 45, 90, 'canned goods so far'), goalBar(2, 3, 6, 'projects finished so far'),
  paper(968, 780, 868, 208, { fill: Y, behind: N, rot: -0.8, pinSize: 84, pinDx: 350 }),
  mid('$18', 996, 792, 280, 180, { size: 138, font: F.black, spacing: -3, rot: -0.8, name: 'Budget outcome' }),
  text([['under budget', N, { font: F.black, size: 52, breakLine: true }], ['$112 spent of $130', N]], 1290, 800, 380, 166, { size: 37, font: F.title, valign: 'middle', lineH: 1.04, rot: -0.8, name: 'Budget outcome: words' }),
  sticker('money', 1662, 812, 150, { rot: 8, edge: false }),
  tag()
], { title: 'Evaluation & Reflection: the numbers', seconds: 34, covers: 'Evaluation & Reflection: attendance and satisfaction metrics, budget outcome, each goal against its result', who: 'Woody', say: 'So, did it work? Attendance grew at every workshop, from [9] students to [15]. Families rated us [4.8] out of 5 across [12] surveys. Now our three goals. We filled [15] of 15 spots. We are at [45] of 90 canned goods, and [say how you reach 90]. Students have finished [3] of 6 projects. And we are $[18] under budget.' });

/* 12. Evaluation & Reflection: feedback and lessons --------------------------------------------------------- */
const lesson = (i, rot, fill, headT, words) => { const x = 84 + i * 596, w = 556; return [
  paper(x, 670, w, 312, { fill, behind: i === 1 ? B : N, rot, pinDx: 208 }),
  text([[headT, N, { font: F.black, size: 45, breakLine: true }], [words, N]], x + 32, 692, w - 58, 278, { size: 38, font: F.title, lineH: 1.07, rot, name: headT })
]; };
add('day', [
  scene('day', { right: 'trophy', size: 270 }), heading('day', 'EVALUATION &', 'REFLECTION', 'Lessons learned, recommendations, evidence of attendee feedback'),
  polaroid('A screenshot of your survey results', 'Our parent survey, [date]', 92, 276, 496, 344, { rot: -2, back: B, capSize: 30 }),
  bubble(690, 262, 540, 262, { tail: 'down', at: 60 }), text('["A parent\'s own words from the survey."]', 722, 278, 480, 226, { size: 37, font: F.title, valign: 'middle', lineH: 1.08, name: 'Parent quote' }),
  sticker('house', 660, 534, 96), text('[Parent of a 7th grader]', 776, 558, 460, 50, { size: 34, font: F.head, color: SOFT, valign: 'middle', lineH: 1 }),
  bubble(1290, 262, 540, 262, { tail: 'down', at: 60 }), text('["A student\'s own words."]', 1322, 278, 480, 226, { size: 37, font: F.title, valign: 'middle', lineH: 1.08, name: 'Student quote' }),
  sticker('backpack', 1262, 534, 96), text('[6th grader]', 1378, 558, 460, 50, { size: 34, font: F.head, color: SOFT, valign: 'middle', lineH: 1 }),
  lesson(0, -1.2, Y, 'What worked', '[The trade: 3 canned goods for a wristband. Everyone brought theirs.]'),
  lesson(1, 0.8, WH, 'What did not', '[We are only halfway to 90 cans: each student brings 3 just once.]'),
  lesson(2, -0.8, ICE, 'What we will do next', '[A second round of 3 cans each: 15 students make 90.] Then maybe a summer series.'),
  tag('Sample: use your own words')
], { title: 'Evaluation & Reflection: feedback and lessons', seconds: 34, covers: 'Evaluation & Reflection: evidence of attendee feedback, lessons learned, improvement recommendations', who: 'Woody, then all three', say: 'Here is what families told us. [Read the parent quote.] [Read the student quote.] Gagan: What worked was [the trade, 3 canned goods for a wristband]. Krishay: What did not work: [we are only halfway to 90 cans, because each student brings 3 one time]. Woody: So next, [a second round. Three more cans each from 15 students gets us to 90]. After that, we may keep going this summer.' });

/* 13. Still running, thank you, and the sources -------------------------------------------------------------- */
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  logoTile(70, 54, 190, -8),
  place('laptop', 118, GY + 5, { h: 270 }),
  place('shield', 1734, GY + 5, { h: 372 }),
  mid('And we are...', 360, 52, 1200, 88, { size: 66, font: F.title, color: B, spacing: -1 }),
  wordmark('STILL RUNNING', 0, 126, 168, { cx: 960 }),
  mid('Every Monday and Tuesday, through the end of the school year. Next: Showcase Day.', 160, 346, 1600, 60, { size: 38, font: F.title }),
  wordmark('THANK YOU. WE ARE OPEN TO QUESTIONS.', 0, 418, 62, { cx: 960, marker: false, color: B, spacing: -0.6 }),
  mid('sparkwrist.xyz', 560, 504, 800, 64, { size: 44, font: F.title }),
  card(400, 598, 1120, 372, 'day', { blockFill: Y }),
  text('Sources and credits', 436, 608, 1040, 54, { size: 36, font: F.black, color: B, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text([['Statistic: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043). Our lessons follow the CSTA K-12 Computer Science Standards, docs.python.org, CISA Secure Our World, Google Be Internet Awesome and Common Sense Education.', N, { breakLine: true }], ['Stickers: OpenMoji, recolored (CC BY-SA 4.0). Arrows: Handy Arrows by DaryaKro, recolored (CC BY 4.0). Pattern: Hero Patterns (CC BY 4.0). Marker: Rough Notation (MIT). Our website runs Python with Skulpt and CodeMirror. Every screenshot is ours.', N]], 436, 664, 1056, 302, { size: 28, font: F.medium, lineH: 1.07, name: 'Sources' })
], { title: 'Still running, thank you', seconds: 14, covers: 'Closing; adherence to guidelines: sources and copyrighted material documented', who: 'All three', say: 'And we are not done. SparkWrist is still running every Monday and Tuesday, through the end of the school year. Our sources are on this slide. Thank you. We are open to questions.' });

module.exports = slides;
