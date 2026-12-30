/* SparkWrist Workshops: the FBLA Event Planning slides, fifth version, 13 slides.
 *
 * One slide for the opening, then the eight rows of the judges' rating sheet in the sheet's order (two slides each
 * for Event Overview, Execution Summary and Evaluation & Reflection), and one to close. Each slide's title is the
 * row's name and the line under it is the sheet's own wording for that row, so a judge can tick each item as it goes by.
 * The look is described in kit.js. A longer, 30 slide telling of the same deck is in deck-30.js.
 *
 * SAMPLES: a slide with a small dashed "Sample" flag holds made-up numbers, and anything in [brackets] is a prompt
 * for the team's own words. Both are listed in SAMPLES-TO-REPLACE.md. Everything else comes from design/FACTS.md. */
const K = require('./kit.js');
const { C, F, T, W, GY, text, width, mark, hl, title, sub, head, sticker, place, doodle, swoop, ground, sky, scene, box, block, frame, photo, list, tab, sample, logoMark, chartLook } = K;
const N = C.navy, B = C.blue, Y = C.yellow, WH = C.white, SOFT = '4A5B78', MIST = 'C9D9F8';

const slides = [];
const add = (mode, items, notes) => slides.push({ bg: T[mode].bg, items: items.flat(Infinity).filter(Boolean), notes, mode });
const stand = (name, x, size, o = {}) => sticker(name, x, GY - Math.round(size * 0.9), size, o);
const card = (x, y, w, h, mode = 'day', o = {}) => [o.block === false ? null : block(x, y, w, h, mode, { fill: o.blockFill }), box(x, y, w, h, mode, o.box || {})];
const go = (x, y, size = 80, color = N, o = {}) => doodle('arrow-38', x, y, size, Object.assign({ rot: 45, color, fat: 2.2, name: 'Hand-drawn arrow' }, o));
const white = { fill: WH, line: WH };
// The logo as a tilted sticker: plain shapes, so it stays editable.
const logoTile = (x, y, size, rot) => [
  { rect: true, x: x + 12, y: y + 12, w: size, h: size, fill: B, radius: 22, rot, name: 'Logo tile shadow' },
  { rect: true, x, y, w: size, h: size, fill: WH, line: N, lineW: 6, radius: 22, rot, name: 'Logo tile' },
  Object.assign(logoMark(x + size * 0.17, y + size * 0.17, size * 0.66), { rot })
];

/* 1. Title ------------------------------------------------------------------------------------------------- */
// Laid out like the studied deck's title slide: three centred lines that grow, the names stacked under them,
// three things in a row on the strip (ours are the 3 canned goods), and one big thing standing at each side.
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  sticker('spark', 150, 84, 120, { rot: -12, name: 'Small spark' }), sticker('spark', 64, 196, 64, { rot: 10, name: 'Small spark' }),
  text('FBLA EVENT PLANNING', 360, 110, 1200, 76, { size: 60, font: F.head, color: N, align: 'center', valign: 'middle', spacing: 2.2, lineH: 1 }),
  text('SPARKWRIST', 260, 188, 1400, 120, { size: 100, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -1.6, lineH: 1, name: 'Title, first part' }),
  hl('WORKSHOPS', 960, 294, 180, { name: 'Title' }),
  text([['Gagan Aduri', N, { breakLine: true }], ['Krishay Kondapalli', N, { breakLine: true }], ['Woody Liu', N]], 560, 528, 800, 168, { size: 43, font: F.title, align: 'center', valign: 'middle', lineH: 1.22, name: 'Names' }),
  text('Bridgeland High School', 560, 714, 800, 44, { size: 32, font: F.head, color: N, align: 'center', valign: 'middle' }),
  place('laptop', 128, GY + 5, { h: 300 }),
  place('shield', 1718, GY + 5, { h: 400 }),
  place('can', 824, GY + 5, { h: 178 }), place('can', 960, GY + 5, { h: 194 }), place('can', 1096, GY + 5, { h: 178 }),
  text([['Still running', B, { font: F.black, breakLine: true }], ['every Monday and Tuesday', B]], 56, 500, 470, 96, { size: 35, font: F.title, lineH: 1.14, name: 'Note' }),
  doodle('curve-31', 172, 610, 44, { color: B, name: 'Hand-drawn arrow' })
], { title: 'Title', seconds: 8, covers: 'Introduction: the event, the team, the school', who: 'All three', say: 'Hi judges. We are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops.' });

/* 2. Why this event: the problem, then the solution in three steps ---------------------------------------- */
const step = (x, n, words, pic, o = {}) => [
  card(x, 574, 520, 372, 'day', { blockFill: o.block || Y, box: { lineW: 5 } }),
  text(`Step #${n}`, x + 30, 588, 460, 76, { size: 58, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -1.2, lineH: 1 }),
  text(words, x + 30, 668, 460, 116, { size: 40, font: F.title, color: N, align: 'center', valign: 'middle', lineH: 1.12 }),
  sticker(pic, x + 190, 790, 140, { rot: o.rot || 0, edge: false })
];
add('day', [
  scene('day'),
  text([['EVENT OVERVIEW: ', N], ['WE NOTICED A PROBLEM...', B]], 84, 54, 1500, 96, { size: 64, font: F.title, valign: 'middle', spacing: -1.2, lineH: 1, name: 'Title' }),
  doodle('underline-30', 122, 372, 450, { h: 80, color: Y, name: 'Marker strokes under the number' }),
  text('37%', 84, 138, 520, 250, { size: 232, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -6, lineH: 1 }),
  text('OF U.S. PUBLIC MIDDLE SCHOOLS', 650, 160, 1000, 80, { size: 60, font: F.black, color: B, valign: 'middle', spacing: -1.4, lineH: 1 }),
  text('reported cyberbullying among students at least once a week', 650, 244, 1000, 110, { size: 44, font: F.title, color: N, lineH: 1.14 }),
  text('Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043)', 650, 366, 1000, 70, { size: 25, font: F.head, color: '24447A', lineH: 1.24 }),
  text('The Solution...', 84, 462, 520, 96, { size: 60, font: F.title, color: N, valign: 'middle', spacing: -1, lineH: 1 }),
  text('SPARKWRIST', 560, 456, 900, 108, { size: 100, font: F.black, color: B, valign: 'middle', spacing: -2.4, lineH: 1 }),
  step(110, 1, [['Bring', N, { breakLine: true }], ['3 canned goods', B, { font: F.black }]], 'can'),
  step(700, 2, [['Get a ', N], ['wristband', B, { font: F.black }], [': your ticket in', N]], 'ticket', { rot: -8, block: B }),
  step(1290, 3, [['Learn to code', B, { font: F.black }], [' and stay safe online', N]], 'laptop'),
  go(632, 716, 70), go(1222, 716, 70)
], { title: 'Event Overview: why this event', seconds: 32, covers: 'Event Overview: the rationale, and the event in three steps', who: 'Gagan', say: 'We noticed a problem. 37 percent of U.S. public middle schools reported cyberbullying among students at least once a week. Middle schoolers are online, and it is not always safe. We cannot fix that alone, but we can teach students to protect themselves. Our solution is SparkWrist Workshops, in three steps: bring 3 canned goods for MESA Outreach, get a wristband as your ticket in, then learn to code and stay safe online.' });

/* 3. Event Overview ------------------------------------------------------------------------------------------- */
const ov = (i, pic, headT, words, fill, o = {}) => { const y = 286 + i * 226; return [
  card(960, y, 870, 200, 'day', { blockFill: fill }),
  sticker(pic, 984, y + 40, 120, { edge: false }),
  text(headT, 1130, y + 14, 680, 58, { size: 44, font: F.black, color: B, valign: 'middle', spacing: -0.7, lineH: 1 }),
  text(words, 1130, y + 76, 680, 118, { size: o.size || 34, font: F.medium, color: N, lineH: 1.18 })
]; };
add('day', [
  scene('day'), head('day', 'EVENT', 'OVERVIEW', 'Purpose, goals, target audience, event type'),
  text('Our purpose', 96, 284, 700, 62, { size: 52, font: F.black, color: N, valign: 'middle', spacing: -1, lineH: 1 }),
  text('Teach middle schoolers real Python and how to stay safe online.', 96, 350, 790, 100, { size: 37, font: F.medium, color: N, lineH: 1.2 }),
  text('Our goals', 96, 476, 700, 62, { size: 52, font: F.black, color: N, valign: 'middle', spacing: -1, lineH: 1 }),
  list([[['Fill all ', false], ['15 spots', true]], [['90 canned goods', true], [' for MESA Outreach', false]], [['6 projects', true], [', ending with Showcase Day', false]]], 110, 552, 780, 'day', { size: 37, gap: 76 }),
  frame('home-hero.png', 96, 790, 500, 'day', { name: 'our website, sparkwrist.xyz' }),
  doodle('arrow-86', 622, 800, 110, { flip: true, rot: -50, color: B, fat: 1.6, name: 'Hand-drawn arrow' }),
  text('Our own website, sparkwrist.xyz', 640, 880, 280, 100, { size: 33, font: F.title, color: B, lineH: 1.16 }),
  ov(0, 'backpack', 'Target audience', '6th to 8th graders, starting with Sprague Middle School, where two of us went', Y),
  ov(1, 'calendar', 'Event type', 'A free after-school workshop series with a canned goods drive', B),
  ov(2, 'bulb', 'Rationale', 'Online safety for the grades that need it, with time to build 6 real projects.', Y, { size: 32 })
], { title: 'Event Overview', seconds: 34, covers: 'Event Overview: purpose, goals, target audience, event type, rationale', who: 'Gagan', say: 'Our purpose is to teach middle schoolers real Python and how to stay safe online. We set three goals: fill all 15 spots, collect 90 canned goods for MESA Outreach, and finish 6 projects ending with Showcase Day. Our target audience is 6th to 8th graders, starting with Sprague Middle School, which two of us attended. The event type is a free after-school workshop series with a canned goods drive, because a series gives time for real projects.' });

/* 4. Planning Process ----------------------------------------------------------------------------------------- */
// Laid out like the studied deck's "Level 1, 2, 3" slide: a tall picture standing at the left, and stages that climb
// to the right because the thing standing in each one is bigger than the last, with a hand-drawn arrow from each to
// the next. The boxes are its three-step slide's: a heading with a line under it, words centred, each box a shade
// stronger. The boxes run on behind the strip, so the strip is drawn after them.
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
  text(when, SX + i * SP + 8, TOP[i] + 14, SW - 16, 52, { size: 40, font: F.black, color: N, align: 'center', valign: 'middle', spacing: -0.7, lineH: 1, name: 'Stage: when' }),
  doodle(line, midOf(i) - w / 2, TOP[i] + 68, w, { h: 15, fat: w < 180 ? 4 : 0, color: i === 4 ? N : B, name: 'Hand-drawn underline' }),
  text(what.split('|').map((ln, k, all) => [ln, N, k < all.length - 1 ? { breakLine: true } : {}]), SX + i * SP + 12, TOP[i] + 90, SW - 24, 76, { size: 30, font: F.title, color: N, align: 'center', lineH: 1.14, name: 'Stage: what' }),
  place(pic, midOf(i), GY + 5, size)
]; });
const hop = (i) => { const join = SX + (i + 1) * SP + 4; return swoop('curve-4', [join - 64, TOP[i] - 14], [join + 62, TOP[i + 1] - 14], { color: N }); };
add('day', [
  sky('day', { right: 'calendar', size: 250 }), head('day', 'PLANNING', 'PROCESS', 'Timeline, task assignments, planning meetings'),
  bars, photo('Close-up of a page of our meeting notes', 56, 496, 400, GY - 496 + 34, 'day', { block: false }), ground('day'),
  text([['Documented', N, { breakLine: true }], ['planning meetings', N]], 56, 277, 430, 100, { size: 42, font: F.black, color: N, spacing: -0.8, lineH: 1.04, name: 'Heading: planning meetings' }),
  text([['[8 weekly meetings,', N, { breakLine: true }], ['with notes after each]', N]], 56, 388, 430, 80, { size: 33, font: F.title, lineH: 1.12, name: 'Our meetings' }),
  text('Task assignments', 540, 274, 700, 56, { size: 42, font: F.black, color: N, valign: 'middle', spacing: -0.8, lineH: 1 }),
  list([[['Gagan', true], [': website and lessons', false]], [['Krishay', true], [': room and permission slips', false]], [['Woody', true], [': flyers and outreach', false]]], 552, 344, 800, 'day', { size: 40, gap: 64, iconSize: 56 }),
  sample({ x: 1010, y: 282, w: 470, t: 'Sample: your weeks, and who did what' }),
  text('Timeline', 540, 660, 400, 56, { size: 42, font: F.black, color: N, valign: 'middle', spacing: -0.8, lineH: 1 }),
  inBars, [0, 1, 2, 3].map(hop),
  place('flag', 1812, TOP[4] + 5, { h: 150 }),
  text([['Next:', N, { breakLine: true }], ['Showcase Day', B, { font: F.black, size: 40 }]], 1316, 384, 408, 96, { size: 34, font: F.title, align: 'right', lineH: 1.06, name: 'What is next' })
], { title: 'Planning Process', seconds: 36, covers: 'Planning Process: timeline, task assignments, documented planning meetings', who: 'Krishay, then each of you says your own line', say: 'Here is our timeline. [Week one]: team roles. Then we booked Room 2008, made the permission slip, built the lessons and the website, and sent our flyer to the Sprague principal. Now workshops run every Monday and Tuesday, and next is Showcase Day. Gagan: I led the website and the lessons. Krishay: I handled the room and the permission slips. Woody: I ran the flyers and the outreach. [We met once a week and wrote notes after every meeting.] Here is a page of them.' });

/* 5. Budget ---------------------------------------------------------------------------------------------------- */
const line = (y, what, amt, o = {}) => [
  text(what, 130, y, 640, 46, { size: o.bold ? 36 : 33, font: o.bold ? F.black : F.medium, color: N, valign: 'middle', lineH: 1 }),
  text(amt, 720, y, 250, 46, { size: o.bold ? 40 : 35, font: o.bold ? F.black : F.title, color: o.bold ? B : N, align: 'right', valign: 'middle', lineH: 1 })
];
add('day', [
  scene('day', { right: 'money', size: 280 }), head('day', '', 'BUDGET', 'Full income/expense breakdown: donations, in-kind, revenue'),
  card(90, 306, 920, 656, 'day', { blockFill: B }),
  text('Income', 130, 318, 500, 52, { size: 40, font: F.black, color: B, valign: 'middle', spacing: -0.6, lineH: 1 }),
  line(374, 'Donations from [who donated]', '$60'),
  line(420, 'In-kind: Room 2008 and supervision', 'No charge'),
  line(466, 'Revenue: wristbands are never sold', '$0'),
  line(516, 'Total income', '$60', { bold: true }),
  { rule: N, x: 130, y: 576, w: 840, h: 0, lineW: 4, name: 'Line' },
  text('Expenses by category', 130, 586, 600, 52, { size: 40, font: F.black, color: B, valign: 'middle', spacing: -0.6, lineH: 1 }),
  line(642, 'Wristbands', '$24'), line(688, 'Flyer printing', '$10'), line(734, 'Website domain', '$12'), line(780, 'Supplies', '$6'),
  { rule: N, x: 130, y: 836, w: 840, h: 0, lineW: 4, name: 'Line' },
  line(846, 'Total spent', '$52', { bold: true }), line(896, 'Budget we set at the start', '$70', { bold: true }),
  card(1090, 306, 740, 330, 'day', { blockFill: Y }),
  { chart: 'bar', name: 'Budget chart', x: 1108, y: 318, w: 704, h: 306, data: [{ name: 'Dollars', labels: ['Budget', 'Spent', 'Donated'], values: [70, 52, 60] }],
    opts: chartLook({ barDir: 'col', chartColors: [B], barGapWidthPct: 55, dataLabelFormatCode: '"$"0', valAxisLabelFormatCode: '"$"0', dataLabelPosition: 'outEnd', valAxisMinVal: 0, valAxisMaxVal: 80, valAxisMajorUnit: 20, catAxisLabelFontSize: 18, dataLabelFontSize: 20 }) },
  text('So far...', 1096, 668, 400, 64, { size: 50, font: F.title, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  text('$18', 1090, 716, 460, 170, { size: 170, font: F.black, color: N, valign: 'middle', spacing: -5, lineH: 1, name: 'The number' }),
  hl('UNDER BUDGET', 1452, 886, 72),
  sample({ x: 1526, y: 680 })
], { title: 'Budget', seconds: 34, covers: 'Budget: income and expenses by category, donations, in-kind support, revenue; the budget outcome', who: 'Woody', say: 'Our income came three ways: $[60] in donations from [who donated], Room 2008 and teacher supervision as in-kind support at no charge, and zero revenue on purpose, because wristbands are earned, never sold. We spent $[24] on wristbands, $[10] on flyers, $[12] on the website domain and $[6] on supplies. That is $[52] of a $[70] budget, so we are $[18] under budget so far.' });

/* 6. Logistics -------------------------------------------------------------------------------------------------- */
const table = (x, y) => [{ rect: true, x, y, w: 230, h: 92, fill: C.sky, line: B, lineW: 4, radius: 14, name: 'Table' }, [0, 1, 2].map((i) => ({ oval: true, x: x + 14 + i * 74, y: y + 104, w: 54, h: 54, fill: B, name: 'Student seat' }))];
const lab = (t, x, y, w, o = {}) => text(t, x, y, w, 46, Object.assign({ size: 33, font: F.head, color: N, valign: 'middle', lineH: 1 }, o));
const leader = (x, y) => ({ oval: true, x, y, w: 56, h: 56, fill: Y, line: N, lineW: 4, name: 'Student leader' });
// the diagram is drawn 1100 x 640 and placed at 0.82 of that
const RK = 0.82, RX = 90, RY = 312;
const room = [
  { rect: true, x: 0, y: 0, w: 1100, h: 640, fill: WH, line: WH, lineW: 5, radius: 22, name: 'Room 2008' },
  { rect: true, x: 350, y: 24, w: 400, h: 24, fill: N, radius: 8, name: 'Projector screen' }, lab('Projector screen', 330, 54, 440, { align: 'center' }),
  leader(522, 108),
  table(110, 196), table(435, 196), table(760, 196), leader(363, 300), leader(688, 300),
  table(272, 396), table(598, 396),
  lab('Canned goods', 20, 404, 250), { rect: true, x: 36, y: 452, w: 150, h: 78, fill: C.sky, line: N, lineW: 4, radius: 10, name: 'Canned goods table' },
  { oval: true, x: 960, y: 412, w: 60, h: 60, fill: N, name: 'Teacher' }, { oval: true, x: 960, y: 486, w: 60, h: 60, fill: N, name: 'Teacher' }, lab('2 teachers', 870, 552, 240, { align: 'center' }),
  { rect: true, x: 60, y: 608, w: 170, h: 26, fill: Y, line: N, lineW: 4, name: 'Door' }, lab('Door: students wait inside', 252, 588, 560),
  text('Key', 30, 16, 200, 44, { size: 33, font: F.black, valign: 'middle', lineH: 1 }),
  { oval: true, x: 32, y: 66, w: 30, h: 30, fill: B, name: 'Key: student' }, lab('Student', 76, 58, 220),
  { oval: true, x: 32, y: 108, w: 30, h: 30, fill: Y, line: N, lineW: 3, name: 'Key: leader' }, lab('Leader', 76, 100, 220),
  { oval: true, x: 32, y: 150, w: 30, h: 30, fill: N, name: 'Key: teacher' }, lab('Teacher', 76, 142, 220)
].flat(Infinity).map((el) => Object.assign({}, el, { x: Math.round(el.x * RK + RX), y: Math.round(el.y * RK + RY), w: Math.round(el.w * RK), h: Math.round(el.h * RK) },
  el.size ? { size: Math.round(el.size * RK) } : {}, el.radius ? { radius: Math.round(el.radius * RK) } : {}, el.lineW ? { lineW: Math.max(2, Math.round(el.lineW * RK)) } : {}));
const lg = (i, key, words, o = {}) => { const y = 426 + i * 106; return [box(1050, y, 780, 92, 'night', white), text([[key, B, { font: F.black }], [words, N, { font: F.title }]], 1076, y, 740, 92, { size: o.size || 34, valign: 'middle', lineH: 1.08 })]; };
add('night', [
  scene('night', { right: 'alarm', size: 270 }), head('night', '', 'LOGISTICS', 'Venue, vendors, staffing, layout diagrams'),
  block(RX, RY, Math.round(1100 * RK), Math.round(640 * RK), 'night', { fill: B }), room,
  text('Layout diagram: Room 2008, 15 seats', 90, 858, 902, 56, { size: 36, font: F.title, color: WH, align: 'center', valign: 'middle' }),
  sample({ x: 341, y: 922, w: 400, t: 'Sample layout: 5 tables of 3' }),
  box(1050, 312, 780, 96, 'night', white),
  sticker('alarm', 1066, 316, 88, { edge: false }),
  text('3:10 PM drop-off', 1164, 312, 300, 96, { size: 34, font: F.black, color: N, valign: 'middle', spacing: -0.5, lineH: 1 }),
  go(1468, 334, 52, B),
  text('4:05 PM pick-up', 1556, 312, 270, 96, { size: 34, font: F.black, color: N, valign: 'middle', spacing: -0.5, lineH: 1 }),
  lg(0, 'Venue: ', 'Room 2008, Bridgeland High School'),
  lg(1, 'Staff: ', 'Mr. Mosley and Mr. Watson supervise', { size: 33 }),
  lg(2, 'Staff: ', 'the 3 of us teach'),
  lg(3, 'Vendors: ', '[wristband maker], [print shop]'),
  lg(4, 'Gear: ', 'students code in the browser')
], { title: 'Logistics', seconds: 34, covers: 'Logistics: venue, vendors, staffing, layout diagram', who: 'Krishay', say: 'For logistics, our venue is Room 2008 at Bridgeland High School. Drop-off is 3:10 and pick-up is 4:05. Mr. Mosley and Mr. Watson supervise, and the three of us teach. Our vendors were [wristband maker] and [print shop]. Students code in the browser, so nothing to install. This is our layout: 15 seats, one for each spot. One of us teaches at the projector, two help at the tables, and the canned goods table is by the door.' });

/* 7. Marketing & Promotion ---------------------------------------------------------------------------------- */
const said = (i, to, words) => { const y = 250 + i * 196; return [
  box(676, y, 580, 180, 'night'),
  text(to, 702, y + 10, 540, 52, { size: 34, font: F.black, color: Y, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(words, 702, y + 64, 532, 110, { size: 29, font: F.medium, color: WH, lineH: 1.18 })
]; };
const reach = (i, what, n) => { const y = 344 + i * 152, w = Math.max(26, Math.round(n / 300 * 470)); return [
  text(String(n), 1326, y, 190, 76, { size: 66, font: F.black, color: N, valign: 'middle', spacing: -1.5, lineH: 1 }),
  text(what, 1500, y, 310, 76, { size: 31, font: F.title, color: N, valign: 'middle', lineH: 1.1 }),
  { rect: true, x: 1326, y: y + 84, w, h: 26, fill: B, radius: 8, name: `Bar: ${what}` }
]; };
add('night', [
  scene('night', { right: 'megaphone', size: 270 }), head('night', 'MARKETING &', 'PROMOTION', 'Targeted strategies used to promote the event'),
  frame('flyer.png', 76, 262, 340, 'night', { name: 'our flyer for Sprague families', blockFill: Y, line: WH }).map((el) => el && Object.assign(el, { rot: -4 })),
  frame('handout-1.png', 316, 318, 310, 'night', { name: 'the handout we sent with the flyer', blockFill: B, line: WH }).map((el) => el && Object.assign(el, { rot: 3 })),
  text('Our flyer, and the handout sent with it', 50, 760, 600, 44, { size: 27, font: F.title, color: MIST, align: 'center', valign: 'middle' }),
  said(0, 'Tailored to students', 'Bring 3 canned goods, get a wristband, learn to code.'),
  said(1, 'Tailored to parents', 'Free. Two teachers supervise. A teacher walks your child to your car.'),
  said(2, 'Tailored to the principal', 'Our flyer and a handout by email: only 15 spots for Sprague students.'),
  block(1296, 250, 540, 572, 'night', { fill: B }), box(1296, 250, 540, 572, 'night', white),
  text('Measurable outreach', 1326, 262, 490, 66, { size: 42, font: F.black, color: B, valign: 'middle', spacing: -0.8, lineH: 1 }),
  reach(0, 'flyers given out', 300), reach(1, 'QR code scans', 85), reach(2, 'sign-ups: every spot filled', 15),
  text([['Varied platforms: ', Y, { font: F.black }], ['a flyer with a QR code, our website, and email', WH]], 60, 862, 1460, 64, { size: 36, font: F.title, valign: 'middle' }),
  sample({ x: 1532, y: 874 })
], { title: 'Marketing & Promotion', seconds: 36, covers: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach', who: 'Woody', say: 'We had one message and told it three ways. To students: bring 3 canned goods, get a wristband, learn to code. To parents: it is free, two teachers supervise, and a teacher walks your child to your car. To the Sprague principal: our flyer and a handout, and only 15 spots. We used three platforms, a QR flyer, our website and email, and we measured each step: [300] flyers given out, [85] QR code scans, [15] sign-ups.' });

/* 8. Legal & Risk Management ------------------------------------------------------------------------------- */
const doc = (i, headT, words) => { const y = 250 + i * 156; return [
  box(90, y, 850, 142, 'night'),
  text(headT, 120, y + 6, 780, 48, { size: 37, font: F.black, color: Y, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(words, 120, y + 54, 800, 82, { size: 28, font: F.medium, color: WH, lineH: 1.16 })
]; };
const risk = (i, ifs, then) => { const y = 326 + i * 150; return [
  text(ifs, 1036, y, 760, 48, { size: 35, font: F.black, color: WH, valign: 'middle', spacing: -0.4, lineH: 1 }),
  text(then, 1036, y + 48, 760, 82, { size: 29, font: F.medium, color: MIST, lineH: 1.18 })
]; };
add('night', [
  scene('night', { right: 'shield', size: 270 }), head('night', 'LEGAL & RISK', 'MANAGEMENT', 'Contracts, insurance, permits, safety plans'),
  doc(0, 'Contracts', 'A permission slip from a parent for every student: a Google Form on sparkwrist.xyz'),
  doc(1, 'Insurance', '[What covers the sessions. Ask Mr. Mosley and say it here.]'),
  doc(2, 'Permits', '[Who approved Room 2008 for after-school use, and when.]'),
  { rect: true, x: 90, y: 722, w: 850, h: 230, fill: Y, radius: 18, name: 'Safety plan card' },
  text('Safety plan: no one waits outside', 120, 728, 780, 52, { size: 38, font: F.black, color: N, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text('Adult supervision at every session. Students stay in the room and wait inside at pick-up. A teacher walks each one to the car. Released only to a parent or someone named on the slip.', 120, 780, 800, 166, { size: 28, font: F.title, color: N, lineH: 1.2 }),
  box(1000, 250, 830, 702, 'night'),
  text('Risk scenarios: if this happens', 1036, 262, 760, 58, { size: 42, font: F.black, color: Y, valign: 'middle', spacing: -0.6, lineH: 1 }),
  risk(0, 'A parent is late', 'The student waits inside with a teacher.'),
  risk(1, 'Someone not on the slip comes', 'The student is not released to them.'),
  risk(2, 'A student overshares online', 'Accounts use made-up nicknames, never real names.'),
  risk(3, '[A student is hurt or feels sick]', '[What you do. Ask Mr. Mosley.]')
], { title: 'Legal & Risk Management', seconds: 34, covers: 'Legal & Risk Management: contracts, insurance, permits, safety plan, documentation, risk scenarios', who: 'Krishay', say: 'Our safety plan is one rule: no one waits outside. For contracts, a parent fills in a permission slip for every student, a Google Form on our website. For insurance, [say what covers the sessions]. For permits, [say who approved Room 2008]. Students stay in the room, and at pick-up a teacher walks each one to the car. We also planned for risks: a late parent, someone not on the slip, and oversharing online.' });

/* 9. Execution Summary: the date, the photos, and how a session runs --------------------------------------- */
const beat = (i, when, what) => { const x = 110 + i * 288; return [
  text(when, x, 716, 270, 52, { size: 36, font: F.black, color: Y, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text(what, x, 772, 262, 150, { size: 27, font: F.medium, color: WH, lineH: 1.2 })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), head('night', 'EXECUTION', 'SUMMARY', 'Date of event: [date], and photos'),
  photo('Students coding in Room 2008 (no faces, unless the slip covers photos)', 96, 282, 560, 340, 'night', { rot: -2, blockFill: Y }),
  photo('The canned goods table', 688, 276, 540, 340, 'night', { rot: 1.5, blockFill: B }),
  photo('A teacher walks a student out', 1262, 282, 560, 340, 'night', { rot: -1.5, blockFill: Y }),
  box(90, 690, 1740, 262, 'night'),
  beat(0, '3:10 PM', 'Students arrive and log in with a nickname'),
  beat(1, 'Warm-up', 'A puzzle the whole room works on'),
  beat(2, 'Teach', 'One idea at a time on the projector'),
  beat(3, 'Code lab', 'Students write and run Python'),
  beat(4, 'Project', 'They build their own tool'),
  beat(5, '4:05 PM', 'Pick-up, after a short quiz')
], { title: 'Execution Summary: the day', seconds: 32, covers: 'Execution Summary: date of the event, photo evidence, how it ran', who: 'Gagan', say: 'Our first workshop was on [date], with [N] sessions since. Here it is in pictures: students coding, the canned goods table, and a teacher walking a student out. Every session is 55 minutes. Students arrive at 3:10 and log in with a made-up nickname. We warm up, teach one idea, then they write Python and build their own tool. After a short quiz, pick-up is at 4:05.' });

/* 10. Execution Summary: challenges ------------------------------------------------------------------------ */
const fix = (i, bad, good) => { const y = 300 + i * 166; return [
  box(90, y, 1740, 142, 'night'),
  text(bad, 130, y, 700, 142, { size: 40, font: F.black, color: WH, valign: 'middle', spacing: -0.5, lineH: 1.1 }),
  go(858, y + 30, 72, Y),
  text(good, 990, y, 800, 142, { size: 38, font: F.title, color: Y, valign: 'middle', lineH: 1.14 })
]; };
add('night', [
  scene('night', { right: 'camera', size: 270 }), head('night', 'EXECUTION', 'SUMMARY', 'Challenges and how they were handled'),
  text('The challenge', 130, 256, 600, 40, { size: 28, font: F.title, color: MIST, valign: 'middle', lineH: 1 }),
  text('How we handled it', 990, 256, 600, 40, { size: 28, font: F.title, color: MIST, valign: 'middle', lineH: 1 }),
  fix(0, 'Beginners had nothing installed', 'Python that runs in the browser:\nnothing to install'),
  fix(1, '[Something that went wrong\nduring a session]', '[What you did about it]'),
  fix(2, 'Parents were at another school', 'A flyer with a QR code,\nand an email to the principal'),
  fix(3, 'Pick-up at a busy high school', 'A teacher walks each student\nto the car')
], { title: 'Execution Summary: challenges', seconds: 24, covers: 'Execution Summary: challenges and how they were handled', who: 'Gagan', say: 'Not everything went to plan. Beginners had nothing installed, so we run Python in the browser. [Say what went wrong in a session, and what you did.] Parents were at another school, so we sent a QR flyer. And for pick-up, a teacher walks each student out.' });

/* 11. Evaluation & Reflection: the numbers ------------------------------------------------------------------ */
const goal = (i, n, g, words) => { const y = 250 + i * 176; return [
  box(980, y, 850, 160, 'night'),
  text(n, 996, y, 250, 160, { size: 88, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -2, lineH: 1 }),
  text(g, 1262, y + 14, 550, 42, { size: 26, font: F.title, color: MIST, valign: 'middle', lineH: 1 }),
  text(words, 1262, y + 58, 550, 94, { size: 33, font: F.title, color: WH, lineH: 1.16 })
]; };
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Attendance and satisfaction metrics, budget outcome (under/over)', { subSize: 48 }),
  block(90, 250, 830, 470, 'night', { fill: B }), box(90, 250, 830, 470, 'night', white),
  text('Attendance: students at each workshop', 124, 262, 780, 56, { size: 34, font: F.black, color: B, valign: 'middle', spacing: -0.6, lineH: 1 }),
  { chart: 'line', name: 'Attendance chart', x: 104, y: 322, w: 802, h: 386, data: [{ name: 'Students', labels: ['1st', '2nd', '3rd', '4th'], values: [9, 12, 14, 15] }],
    opts: chartLook({ chartColors: [B], lineSize: 5, lineDataSymbolSize: 12, dataLabelPosition: 't', valAxisMinVal: 0, valAxisMaxVal: 18, valAxisMajorUnit: 3, catAxisLabelFontSize: 18, dataLabelFontSize: 20 }) },
  box(90, 756, 830, 190, 'night'),
  text('4.8', 104, 756, 300, 190, { size: 124, font: F.black, color: Y, align: 'center', valign: 'middle', spacing: -3, lineH: 1 }),
  text([['Satisfaction', Y, { font: F.black, breakLine: true }], ['out of 5, from 12 parent surveys', WH]], 420, 756, 480, 190, { size: 36, font: F.title, valign: 'middle', lineH: 1.18 }),
  goal(0, '15', 'Goal: fill all 15 spots', 'of 15 spots filled'),
  goal(1, '45', 'Goal: 90 canned goods', 'so far. [How we get from 45 to 90]'),
  goal(2, '[N]', 'Goal: 6 projects, ending with Showcase Day', 'of 6 projects finished so far'),
  goal(3, '$18', 'Budget outcome', 'under budget so far'),
  sample({ x: 90, y: 962 })
], { title: 'Evaluation & Reflection: the numbers', seconds: 34, covers: 'Evaluation & Reflection: attendance and satisfaction metrics, budget outcome, each goal against its result', who: 'Woody', say: 'Our results so far. Attendance grew every workshop, from [9] students to [15], which fills all 15 spots. Parents rated us [4.8] out of 5 across [12] surveys. Students have donated [45] of our 90 canned goods, [and here is how we reach 90]. They have finished [N] of 6 projects. And we are $[18] under budget so far.' });

/* 12. Evaluation & Reflection: feedback and lessons --------------------------------------------------------- */
const quote = (y, words, who) => [
  block(90, y, 800, 262, 'night', { fill: B }), box(90, y, 800, 262, 'night', white),
  sticker('bubble', 60, y - 40, 116),
  text(words, 184, y + 28, 680, 150, { size: 38, font: F.title, color: N, lineH: 1.2 }),
  text(who, 184, y + 190, 680, 48, { size: 28, font: F.head, color: SOFT, valign: 'middle' })
];
const note = (x, rot, fill, headT, words) => [
  { rect: true, x: x + 12, y: 322, w: 280, h: 470, fill: '0C1B36', radius: 6, rot, name: 'Note shadow' },
  { rect: true, x, y: 310, w: 280, h: 470, fill, radius: 6, rot, name: 'Note' },
  text([[headT, N, { font: F.black, size: 36, breakLine: true }], [words, N, { font: F.medium, size: 29 }]], x + 22, 364, 236, 396, { valign: 'top', lineH: 1.2, rot, name: 'Note words' }),
  sticker('pushpin', x + 92, 252, 96, { rot: rot * 3 })
];
add('night', [
  scene('night', { right: 'trophy', size: 270 }), head('night', 'EVALUATION &', 'REFLECTION', 'Lessons learned and improvement recommendations, evidence of attendee feedback', { subSize: 39 }),
  quote(290, "[A parent's own words from the survey go here.]", '[Parent of a 7th grader, from our survey]'),
  quote(622, "[A student's own words go here.]", '[6th grader]'),
  note(960, -3, Y, 'What worked', '[The trade: 3 canned goods for a wristband.]'),
  note(1262, 2, WH, 'What did not', '[More students signed up than came each week.]'),
  note(1564, -2, 'A9C8FF', 'How we will improve', '[Text parents a reminder the day before each workshop.]'),
  sample({ x: 1222, y: 836, w: 360, t: 'Sample: use your own' })
], { title: 'Evaluation & Reflection: feedback and lessons', seconds: 32, covers: 'Evaluation & Reflection: evidence of attendee feedback, lessons learned, improvement recommendations', who: 'Woody', say: 'Here is what families told us. [Read the parent quote.] [Read the student quote.] What worked: [the trade, 3 canned goods for a wristband]. What did not: [more students signed up than came each week]. How we will improve: [a reminder to parents the day before].' });

/* 13. Still running, thank you, and the sources -------------------------------------------------------------- */
add('day', [
  ground('day'),
  sticker('spark', 1640, -74, 370, { rot: 10, name: 'Corner sticker' }),
  logoTile(70, 54, 190, -8),
  place('laptop', 118, GY + 5, { h: 270 }),
  place('shield', 1734, GY + 5, { h: 372 }),
  text('And we are...', 360, 60, 1200, 84, { size: 66, font: F.title, color: B, align: 'center', valign: 'middle', spacing: -1, lineH: 1 }),
  hl('STILL RUNNING', 960, 144, 168, { name: 'Title' }),
  text('Every Monday and Tuesday, through the end of the school year. Next: Showcase Day.', 200, 348, 1520, 60, { size: 38, font: F.title, color: N, align: 'center', valign: 'middle' }),
  text('THANK YOU. WE ARE OPEN TO QUESTIONS.', 200, 430, 1520, 90, { size: 62, font: F.black, color: B, align: 'center', valign: 'middle', spacing: -1.2, lineH: 1 }),
  text('sparkwrist.xyz', 560, 520, 800, 60, { size: 42, font: F.title, color: N, align: 'center', valign: 'middle' }),
  card(400, 612, 1120, 356, 'day', { blockFill: Y }),
  text('Sources and credits', 436, 622, 1040, 52, { size: 36, font: F.black, color: B, valign: 'middle', spacing: -0.5, lineH: 1 }),
  text('Statistic: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043). Our lessons follow the CSTA K-12 Computer Science Standards, docs.python.org, CISA Secure Our World, Google Be Internet Awesome and Common Sense Education.\nStickers: OpenMoji, recolored (CC BY-SA 4.0). Arrows: Handy Arrows by DaryaKro, recolored (CC BY 4.0). Pattern: Hero Patterns (CC BY 4.0). Our website runs Python with Skulpt and CodeMirror. Every screenshot is our own website.', 436, 678, 1050, 284, { size: 25, font: F.medium, color: N, lineH: 1.26 })
], { title: 'Still running, thank you', seconds: 16, covers: 'Closing; adherence to guidelines: sources and copyrighted material documented', who: 'All three', say: 'And we are not done. SparkWrist is still running every Monday and Tuesday, through the end of the school year, and maybe beyond. Our sources are on this slide. Thank you. We are open to questions.' });

module.exports = slides;
