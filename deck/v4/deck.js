/* SparkWrist Workshops: the FBLA Event Planning slides, fourth version.
 *
 * The slides follow the Event Planning rating sheet in its own order and use its own words as titles
 * (Event Overview, Planning Process, Budget, Logistics, Marketing & Promotion, Legal & Risk Management,
 * Execution Summary, Evaluation & Reflection), so a judge can tick each row as it goes by.
 *
 * NUMBERS AND WORDS IN [BRACKETS] ARE SAMPLES, NOT FACTS. Replace each with the real one before presenting
 * (in PowerPoint: search for "[" ). The charts hold sample numbers too: right-click a chart, Edit Data.
 * Everything without brackets comes from design/FACTS.md. */
const K = require('./kit.js');
const { C, F, GREY, LINE, MIST, text, title, sub, label, body, big, panel, rule, photo, shot, ink, logo, foot, dot, icon, chartLook } = K;
const W = C.white, N = C.navy, B = C.blue, Y = C.yellow;

const slides = [];
const add = (bg, items, notes) => slides.push({ bg, items: items.flat(Infinity).filter(Boolean), notes });

/* 1. Title ------------------------------------------------------------------------------------------- */
add(N, [
  ink(0, 0, 1920, 920),
  logo(120, 84, 84, '#FFFFFF'),
  text('Learn to code.\nStay safe online.', 120, 216, 1500, 380, { size: 168, font: F.title, color: W, lineH: 0.96, spacing: -4, valign: 'middle', name: 'Title' }),
  text('Free after-school Python and cybersecurity workshops\nfor 6th to 8th graders', 120, 612, 1300, 124, { size: 44, font: F.medium, color: MIST, lineH: 1.25 }),
  text('Gagan Aduri, Krishay Kondapalli and Woody Liu', 120, 768, 1300, 54, { size: 40, font: F.head, color: W, valign: 'middle' }),
  text('FBLA Event Planning, Bridgeland High School', 120, 826, 1300, 48, { size: 32, font: F.body, color: MIST, valign: 'middle' }),
  { rect: true, x: 0, y: 920, w: 1920, h: 160, fill: Y, name: 'Yellow band' },
  text('Still running', 120, 920, 540, 160, { size: 76, font: F.title, color: N, valign: 'middle', spacing: -2 }),
  text('Every Monday and Tuesday, through the end of the school year', 690, 920, 1150, 160, { size: 36, font: F.head, color: N, valign: 'middle', lineH: 1.15 })
], { title: 'Title', seconds: 15, covers: 'Introduction: the event, the team, the school',
  say: 'Hi, we are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. Our event is SparkWrist Workshops: free after-school Python and cybersecurity workshops for 6th to 8th graders. They are still running every Monday and Tuesday.' });

/* 2. Why this event ---------------------------------------------------------------------------------- */
const step = (n, x, ic, head, line) => [
  panel(x, 582, 540, 394),
  dot(n, x + 44, 614, 84),
  icon(ic, x + 404, 610, 92, B),
  text(head, x + 44, 722, 470, 124, { size: 48, font: F.title, lineH: 1.06, valign: 'top', spacing: -0.6 }),
  text(line, x + 44, 856, 470, 100, { size: 31, color: GREY, valign: 'top', lineH: 1.22 })
];
add(W, [
  title('Why This', 'Event'),
  sub('Event Overview: the problem, and our answer in three steps'),
  big('37%', 116, 258, 640, 270, { size: 270 }),
  text('of U.S. public middle schools reported cyberbullying among their students at least once a week.', 760, 268, 1060, 200, { size: 48, font: F.head, lineH: 1.14 }),
  text('Source: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043, Table 5)', 760, 470, 1060, 76, { size: 27, color: GREY, lineH: 1.28 }),
  step(1, 120, 'can', 'Bring 3 canned goods', 'Every can goes to MESA Outreach.'),
  step(2, 690, 'band', 'Get a wristband', 'The wristband is the ticket in.'),
  step(3, 1260, 'shield', 'Learn to code, stay safe online', 'Taught by high school students.'),
  foot()
], { title: 'Why this event', seconds: 30, covers: 'Event Overview: the rationale behind the purpose',
  say: 'Here is why we planned it. 37 percent of U.S. public middle schools reported cyberbullying among their students at least once a week. That is from the National Center for Education Statistics. Our answer has three steps. A middle schooler brings 3 canned goods, and every can goes to MESA Outreach. They get a wristband, which is their ticket in. Then we teach them real Python and how to stay safe online.' });

/* 3. Event Overview ---------------------------------------------------------------------------------- */
const tile = (x, y, head, line) => [panel(x, y, 530, 284), label(head, x + 38, y + 28, 460), body(line, x + 38, y + 92, 462, 180, { size: 36, lineH: 1.18 })];
add(W, [
  title('Event', 'Overview'),
  sub('Free workshops where 3 canned goods are the ticket in'),
  tile(120, 262, 'Purpose', 'Teach middle schoolers real Python and how to stay safe online.'),
  tile(674, 262, 'Goals', 'Fill all 15 spots. Collect 90 canned goods for MESA Outreach.'),
  tile(120, 562, 'Target audience', '6th to 8th graders, starting with Sprague Middle School.'),
  tile(674, 562, 'Event type', 'A free after-school workshop series with a canned goods drive.'),
  shot('home-hero.png', 1240, 262, 560, { name: 'our website, sparkwrist.xyz' }),
  shot('tracker.png', 1240, 492, 560, { name: 'the food drive tracker on our website' }),
  text('Our own website, sparkwrist.xyz. Parents sign up there, and it counts the canned goods live.', 1240, 716, 560, 120, { size: 28, color: GREY, lineH: 1.28 }),
  panel(120, 866, 1680, 112, { fill: Y }),
  text([['Why they fit: ', N, { font: F.title }], ['middle schoolers are online every day, the wristband gets them in the door, and a series gives them time to build real projects.', N]], 156, 866, 1608, 112, { size: 31, font: F.head, lineH: 1.2, valign: 'middle' }),
  foot()
], { title: 'Event Overview', seconds: 35, covers: 'Event Overview: purpose, goals, target audience, event type',
  say: 'Our purpose is to teach middle schoolers real Python and how to stay safe online. Our goals are to fill all 15 spots and collect 90 canned goods for MESA Outreach. Our target audience is 6th to 8th graders, starting with Sprague Middle School, which two of us attended. The event type is a free after-school workshop series with a canned goods drive. They fit together because middle schoolers are online every day, the wristband gets them in the door, and a series gives them time to build real projects.' });

/* 4. Planning Process -------------------------------------------------------------------------------- */
const stop = (i, when, what, now) => { const x = 120 + i * 348; return [
  now ? { oval: true, x: x, y: 268, w: 76, h: 76, fill: Y, line: N, lineW: 5, name: 'Now' } : { oval: true, x: x + 8, y: 276, w: 60, h: 60, fill: B, name: `Stop ${i + 1}` },
  text(when, x, 362, 330, 50, { size: 34, font: F.title, color: now ? N : B, valign: 'middle' }),
  text(what, x, 416, 322, 150, { size: 31, lineH: 1.2 })
]; };
const who = (x, name, did) => [panel(x, 650, 540, 160), text(name, x + 40, 664, 470, 62, { size: 42, font: F.title, valign: 'middle', spacing: -0.5 }), text(did, x + 40, 728, 470, 60, { size: 32, color: GREY, valign: 'middle' })];
add(W, [
  title('Planning', 'Process'),
  sub('[8] weeks of planning, [8] weekly meetings'),
  rule(158, 306, 1400, 0, { rule: LINE, lineW: 6 }),
  stop(0, '[Week 1]', 'Team roles set'),
  stop(1, '[Weeks 2 to 3]', 'Room 2008 booked, permission slip made'),
  stop(2, '[Weeks 4 to 6]', 'Lessons and website built'),
  stop(3, '[Weeks 7 to 8]', 'Flyer made, email sent to Sprague\'s principal'),
  stop(4, '[Date] to now', 'Workshops running every Monday and Tuesday', true),
  label('Who did what', 120, 586, 600),
  who(120, 'Gagan Aduri', 'Website and lessons'),
  who(690, 'Krishay Kondapalli', 'Room and permission slips'),
  who(1260, 'Woody Liu', 'Flyers and outreach'),
  icon('calendar', 120, 862, 60, B),
  text([['Planning meetings: ', N, { font: F.title }], ['[one a week, 8 in all, with notes after each one]', N]], 200, 836, 920, 112, { size: 34, valign: 'middle', lineH: 1.2 }),
  photo('A page of our meeting notes', 1260, 830, 540, 150),
  foot()
], { title: 'Planning Process', seconds: 35, covers: 'Planning Process: timeline, task assignments, planning meetings',
  say: 'We planned for [8] weeks and met once a week. First we set team roles. Then we booked Room 2008 and made the permission slip. Next we built the lessons and the website. Then we made the flyer and emailed the principal of Sprague. Now the workshops run every Monday and Tuesday. Gagan led the website and lessons, Krishay the room and permission slips, and Woody the flyers and outreach.' });

/* 5. Budget ------------------------------------------------------------------------------------------ */
const row = (y, what, amount, o = {}) => [
  text(what, 164, y, 660, 52, { size: o.bold ? 34 : 32, font: o.bold ? F.title : F.body, valign: 'middle' }),
  text(amount, 780, y, 200, 52, { size: o.bold ? 34 : 32, font: o.bold ? F.title : F.head, align: 'right', valign: 'middle' })
];
add(W, [
  title('Budget'),
  sub('$[18] under budget'),
  panel(120, 262, 900, 706),
  label('Income', 164, 274, 400),
  row(330, 'Donations', '$[60]'),
  row(380, 'In-kind: Room 2008 and teacher supervision', '$0'),
  row(430, 'Revenue: wristbands are never sold', '$0'),
  row(480, 'Total income', '$[60]', { bold: true }),
  rule(164, 544, 816, 0),
  label('Expenses', 164, 552, 400),
  row(608, 'Wristbands', '$[24]'),
  row(658, 'Flyer printing', '$[10]'),
  row(708, 'Website domain', '$[12]'),
  row(758, 'Supplies', '$[6]'),
  rule(164, 822, 816, 0),
  row(832, 'Total spent', '$[52]', { bold: true }),
  row(888, 'Budget', '$[70]', { bold: true }),
  { chart: 'bar', name: 'Budget chart', x: 1070, y: 262, w: 740, h: 440, data: [{ name: 'Dollars', labels: ['Budget', 'Spent', 'Donated'], values: [70, 52, 60] }],
    opts: chartLook({ barDir: 'col', chartColors: [B], barGapWidthPct: 55, dataLabelFormatCode: '"$["0"]"', valAxisLabelFormatCode: '"$"0', dataLabelPosition: 'outEnd', valAxisMinVal: 0, valAxisMaxVal: 80, valAxisMajorUnit: 20, catAxisLabelFontSize: 17, dataLabelFontSize: 18 }) },
  panel(1070, 730, 730, 232, { fill: Y }),
  big('$[18]', 1100, 730, 400, 232, { size: 132, color: N }),
  text('under budget. Donations covered everything we spent.', 1500, 730, 280, 232, { size: 31, lineH: 1.22, valign: 'middle', font: F.head }),
  foot()
], { title: 'Budget', seconds: 40, covers: 'Budget: full income and expense breakdown, donations, in-kind support, revenue',
  say: 'Our budget was $[70] and we spent $[52], so we finished $[18] under budget. On the income side we received $[60] in donations, which covered everything we spent. Room 2008 and teacher supervision were in-kind support, so the venue cost us nothing. Our revenue was zero on purpose: wristbands are earned with canned goods, never sold. Our expenses were the wristbands, flyer printing, the website domain and supplies.' });

/* 6. Logistics --------------------------------------------------------------------------------------- */
const pod = (x, y) => [
  { rect: true, x, y, w: 200, h: 88, fill: C.sky, line: B, lineW: 3, radius: 14, name: 'Table' },
  [0, 1, 2].map((i) => ({ oval: true, x: x + 12 + i * 64, y: y + 100, w: 48, h: 48, fill: B, name: 'Student seat' }))
];
const fact = (y, ic, head, line, h = 160) => [icon(ic, 1080, y + 2, 58, B), label(head, 1162, y, 630), body(line, 1162, y + 58, 648, h - 58, { size: 32, lineH: 1.2 })];
add(W, [
  title('Logistics'),
  sub('Room 2008, Bridgeland High School'),
  { rect: true, x: 120, y: 262, w: 900, h: 640, fill: W, line: N, lineW: 5, radius: 22, name: 'Room 2008 outline' },
  { rect: true, x: 370, y: 286, w: 400, h: 24, fill: N, radius: 8, name: 'Projector screen' },
  text('Projector screen', 370, 316, 400, 44, { size: 28, color: GREY, align: 'center', valign: 'middle' }),
  { oval: true, x: 543, y: 372, w: 54, h: 54, fill: Y, line: N, lineW: 4, name: 'Student leader' },
  { oval: true, x: 412, y: 600, w: 46, h: 46, fill: Y, line: N, lineW: 4, name: 'Student leader' }, { oval: true, x: 702, y: 600, w: 46, h: 46, fill: Y, line: N, lineW: 4, name: 'Student leader' },
  { rect: true, x: 150, y: 742, w: 110, h: 64, fill: C.sky, line: N, lineW: 3, radius: 10, name: 'Canned goods table' },
  text('Canned goods', 142, 694, 200, 44, { size: 28, color: GREY, valign: 'middle' }),
  pod(180, 470), pod(470, 470), pod(760, 470), pod(350, 668), pod(630, 668),
  text('Key', 150, 280, 200, 40, { size: 28, font: F.title, valign: 'middle' }),
  { oval: true, x: 150, y: 328, w: 28, h: 28, fill: B, name: 'Key: student' }, text('Student', 190, 322, 190, 40, { size: 28, color: GREY, valign: 'middle' }),
  { oval: true, x: 150, y: 370, w: 28, h: 28, fill: Y, line: N, lineW: 2, name: 'Key: leader' }, text('Leader', 190, 364, 190, 40, { size: 28, color: GREY, valign: 'middle' }),
  { oval: true, x: 150, y: 412, w: 28, h: 28, fill: N, name: 'Key: teacher' }, text('Teacher', 190, 406, 190, 40, { size: 28, color: GREY, valign: 'middle' }),
  { oval: true, x: 870, y: 716, w: 54, h: 54, fill: N, name: 'Teacher' }, { oval: true, x: 870, y: 784, w: 54, h: 54, fill: N, name: 'Teacher' },
  text('2 teachers', 800, 842, 194, 44, { size: 28, color: GREY, align: 'center', valign: 'middle' }),
  { rect: true, x: 160, y: 890, w: 140, h: 24, fill: Y, line: N, lineW: 4, name: 'Door' },
  text('Door: students wait inside', 316, 838, 400, 44, { size: 28, color: GREY, valign: 'middle' }),
  text('Layout: [5 tables of 3], one seat for each of the 15 spots', 120, 918, 900, 50, { size: 30, font: F.head, color: N, align: 'center', valign: 'middle' }),
  fact(262, 'pin', 'Venue', 'Room 2008, after school on Mondays and Tuesdays, 3:10 to 4:05 PM.'),
  fact(432, 'people', 'Staffing', 'Mr. Mosley (FBLA adviser) and Mr. Watson (computer science teacher) supervise every session. The three of us teach.', 200),
  fact(640, 'band', 'Vendors', '[Wristband maker] for wristbands, [print shop] for flyers.'),
  fact(810, 'laptop', 'Equipment', 'Students code in the browser on our site. Nothing to install.'),
  foot()
], { title: 'Logistics', seconds: 35, covers: 'Logistics: venue, vendors, staffing, layout diagram',
  say: 'Our venue is Room 2008 at Bridgeland High School, after school on Mondays and Tuesdays from 3:10 to 4:05. Here is our layout: [5 tables of 3], one seat for each of our 15 spots, with one of us at the projector and two helping at the tables. The canned goods table is by the door. For staffing, Mr. Mosley, our FBLA adviser, and Mr. Watson, a computer science teacher, supervise every session, and the three of us teach. Our vendors are [wristband maker] and [print shop]. Students code in the browser on our site, so there is nothing to install.' });

/* 7. Marketing & Promotion --------------------------------------------------------------------------- */
const said = (y, to, words) => [panel(120, y, 1100, 138), text(to, 160, y, 310, 138, { size: 36, font: F.title, color: B, valign: 'middle' }), text(words, 470, y, 720, 138, { size: 33, lineH: 1.18, valign: 'middle' })];
// Measurable outreach: one bar per step, drawn to scale (the widest is 300). Change a number and drag its bar to match.
const reach = (i, what, n) => { const y = 792 + i * 62, w = Math.max(14, Math.round(n / 300 * 600)); return [
  text(what, 120, y, 300, 46, { size: 30, align: 'right', valign: 'middle' }),
  { rect: true, x: 440, y: y + 3, w, h: 40, fill: B, radius: 6, name: `Bar: ${what}` },
  text(`[${n}]`, 440 + w + 16, y, 200, 46, { size: 32, font: F.title, valign: 'middle' })
]; };
add(W, [
  title('Marketing &', 'Promotion'),
  sub('One message, told three ways'),
  said(262, 'To students', 'Bring 3 canned goods, get a wristband, learn to code.'),
  said(412, 'To parents', 'Free, two teachers supervise, and a teacher walks your child to your car.'),
  said(562, 'To the principal', 'An email with our flyer: only 15 spots for Sprague students.'),
  text([['Platforms: ', B, { font: F.title }], ['flyer with a QR code, our website, email to Sprague', N]], 120, 714, 1100, 56, { size: 33, valign: 'middle' }),
  reach(0, 'Flyers given out', 300), reach(1, 'QR code scans', 85), reach(2, 'Sign-ups', 15),
  shot('flyer.png', 1300, 258, 500, { name: 'our flyer', radius: 12 }),
  text('Our flyer for Sprague families', 1300, 912, 500, 44, { size: 26, color: GREY, align: 'center', valign: 'middle' }),
  foot()
], { title: 'Marketing & Promotion', seconds: 40, covers: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach',
  say: 'We used one message, told three ways. To students: bring 3 canned goods, get a wristband, and learn to code. To parents: it is free, two teachers supervise, and a teacher walks your child to your car. To the principal: an email with our flyer, and only 15 spots for Sprague students. We used three platforms: a flyer with a QR code, our website, and email. And we measured it: [300] flyers were given out, [85] people scanned the QR code, and [15] students signed up.' });

/* 8. Legal & Risk Management ------------------------------------------------------------------------- */
const legal = (y, head, line, h = 160) => [icon('circle-check', 120, y + 2, 58, B), label(head, 200, y, 700), body(line, 200, y + 58, 770, h - 58, { size: 32, lineH: 1.2 })];
const risk = (y, ifs, then, lines = 1) => [
  text(ifs, 1070, y, 700, lines * 46 + 8, { size: 36, font: F.title, color: Y, valign: 'top', lineH: 1.1 }),
  text(then, 1070, y + lines * 46 + 14, 700, 130, { size: 31, color: W, lineH: 1.22 })
];
add(W, [
  title('Legal & Risk', 'Management'),
  sub('One rule: no one waits outside'),
  legal(262, 'Contracts', 'A signed permission slip for every student, collected with a Google Form.'),
  legal(432, 'Insurance', '[What covers the sessions: confirm with Mr. Mosley and say it here.]'),
  legal(602, 'Permits', '[Who approved Room 2008 for after-school use, and when.]'),
  legal(772, 'Safety plan', 'Students stay in the room. At pick-up they wait inside, and a teacher walks each one to the parent\'s car.', 200),
  panel(1020, 262, 790, 706, { fill: N }),
  text('If this happens', 1070, 284, 690, 66, { size: 44, font: F.title, color: W, valign: 'middle' }),
  risk(376, 'A parent is late', 'The student waits inside with a teacher.'),
  rule(1070, 500, 690, 0, { rule: '2A4573' }),
  risk(524, 'Someone not on the slip comes', 'The student is not released to them.'),
  rule(1070, 650, 690, 0, { rule: '2A4573' }),
  risk(674, 'A student shares personal details online', 'Accounts use made-up nicknames. The site never asks a student for a real name, email, school, age or photo.'),
  foot()
], { title: 'Legal & Risk Management', seconds: 35, covers: 'Legal & Risk Management: contracts, insurance, permits, safety plans, risk scenarios',
  say: 'For contracts, every parent signs a permission slip, which we collect with a Google Form. For insurance, [say what covers the sessions]. For permits, [say who approved Room 2008 for after-school use]. Our safety plan comes down to one rule: no one waits outside. We also planned for risks. If a parent is late, the student waits inside with a teacher. If someone who is not on the permission slip comes, the student is not released. And online, accounts use made-up nicknames, so students never share who they are.' });

/* 9. Execution Summary: the day ----------------------------------------------------------------------- */
const beat = (i, when, what) => { const x = 152 + i * 274; return [text(when, x, 728, 256, 60, { size: 40, font: F.title, color: B, valign: 'middle' }), text(what, x, 792, 250, 160, { size: 30, lineH: 1.22 })]; };
add(W, [
  title('Execution', 'Summary'),
  sub('First workshop: [date]. [N] sessions held so far, and still running.'),
  photo('The canned goods table', 120, 258, 540, 420),
  photo('Students coding in Room 2008', 690, 258, 540, 420),
  photo('A teacher walks a student out', 1260, 258, 540, 420),
  panel(120, 706, 1680, 262),
  beat(0, '3:10 PM', 'Students arrive and log in with a nickname'),
  beat(1, 'Warm-up', 'A puzzle the whole room works on'),
  beat(2, 'Teach', 'One idea at a time on the projector'),
  beat(3, 'Code lab', 'Students write and run Python'),
  beat(4, 'Project', 'They build their own tool'),
  beat(5, '4:05 PM', 'A short quiz, then pick-up'),
  foot()
], { title: 'Execution Summary: the day', seconds: 35, covers: 'Execution Summary: date of the event, photos',
  say: 'Our first workshop was on [date]. We have held [N] sessions so far, every Monday and Tuesday, and they are still running. Here is the day in pictures: the canned goods table, students coding in Room 2008, and pick-up. Every session is 55 minutes. Students arrive at 3:10 and log in with a made-up nickname. We warm up with a puzzle, teach one idea at a time, then they write Python in the code lab and build their own tool. At 4:05 a teacher walks each student to the parent\'s car.' });

/* 10. Execution Summary: challenges ------------------------------------------------------------------- */
const fix = (y, bad, good) => [
  text(bad, 120, y, 1020, 60, { size: 42, font: F.title, valign: 'middle', spacing: -0.5 }),
  icon('arrow', 120, y + 72, 48, B),
  text(good, 186, y + 64, 950, 64, { size: 34, color: B, font: F.head, valign: 'middle' })
];
add(W, [
  title('Execution', 'Summary'),
  sub('Challenges, and how we handled them'),
  fix(266, 'Beginners had nothing installed', 'We built a Python editor that runs in the browser.'),
  rule(120, 420, 1020, 0),
  fix(442, 'Long loops froze the page', 'We rebuilt it: 100,000 steps now run in about half a second.'),
  rule(120, 596, 1020, 0),
  fix(618, 'Reaching parents at another school', 'A flyer with a QR code, and an email to the principal.'),
  rule(120, 772, 1020, 0),
  fix(794, 'Pick-up at a busy high school', 'A teacher walks each student to the parent\'s car.'),
  shot('student.png', 1230, 258, 560, { name: 'a student\'s code, checked on our site' }),
  text('The editor we built: every check passed', 1180, 890, 660, 44, { size: 25, color: GREY, align: 'center', valign: 'middle' }),
  foot()
], { title: 'Execution Summary: challenges', seconds: 30, covers: 'Execution Summary: challenges and how they were handled',
  say: 'Not everything went to plan. Beginners had nothing installed, so we built a Python editor that runs in the browser. Long loops froze the page, so we rebuilt how it runs them: now 100,000 steps take about half a second. We had to reach parents at another school, so we made a flyer with a QR code and emailed the principal. And pick-up at a busy high school had to be safe, so a teacher walks each student to the parent\'s car.' });

/* 11. Evaluation & Reflection: results ---------------------------------------------------------------- */
const stat = (y, n, words, fill) => [panel(1040, y, 770, 164, { fill: fill || C.sky }), big(n, 1060, y, 330, 164, { size: 104, color: fill === N ? Y : B, align: 'center' }), text(words, 1400, y, 390, 164, { size: 31, lineH: 1.2, valign: 'middle', color: fill === N ? W : N, font: F.head })];
add(W, [
  title('Evaluation &', 'Reflection'),
  sub('Results so far. The workshops are still running.'),
  label('Students at each workshop', 120, 256, 800),
  { chart: 'line', name: 'Attendance chart', x: 100, y: 310, w: 900, h: 400, data: [{ name: 'Students', labels: ['Workshop 1', 'Workshop 2', 'Workshop 3', 'Workshop 4'], values: [9, 12, 14, 15] }],
    opts: chartLook({ chartColors: [B], lineSize: 5, lineDataSymbolSize: 12, dataLabelPosition: 't', valAxisMinVal: 0, valAxisMaxVal: 18, valAxisMajorUnit: 3, dataLabelFormatCode: '"["0"]"', catAxisLabelFontSize: 16, dataLabelFontSize: 18 }) },
  shot('tracker-left.png', 120, 736, 270, { name: 'the food drive goal on our website' }),
  text('Our website counts every can a student logs, live, toward the goal of 90.', 420, 736, 570, 230, { size: 31, lineH: 1.24, valign: 'middle' }),
  stat(262, '[15]', 'of 15 spots filled'),
  stat(442, '[45]', 'of 90 canned goods donated so far', N),
  stat(622, '[4.8]', 'out of 5, from [12] parent surveys'),
  stat(802, '$[18]', 'under budget'),
  foot()
], { title: 'Evaluation & Reflection: results', seconds: 35, covers: 'Evaluation & Reflection: attendance and satisfaction metrics, budget outcome',
  say: 'Here are our results so far, and because the workshops are still running, they keep growing. Attendance grew at every workshop, from [9] students at the first to [15] at the fourth, which fills all 15 spots. Students have donated [45] of our 90 canned goods for MESA Outreach, and our website counts every can live. Parents rated us [4.8] out of 5 across [12] surveys. And we finished $[18] under budget.' });

/* 12. Evaluation & Reflection: feedback and lessons --------------------------------------------------- */
const quote = (y, words, who) => [panel(120, y, 840, 330), text(words, 168, y + 40, 744, 190, { size: 42, font: F.head, lineH: 1.2 }), text(who, 168, y + 246, 744, 50, { size: 29, color: GREY, valign: 'middle' })];
const learned = (y, ic, head, line, color = B) => [icon(ic, 1030, y + 2, 62, color), label(head, 1114, y, 690, { color }), body(line, 1114, y + 62, 690, 140, { size: 36, lineH: 1.2 })];
add(W, [
  title('Evaluation &', 'Reflection'),
  sub('Attendee feedback and lessons learned'),
  quote(262, '[A parent\'s own words from the survey go here.]', '[Parent of a 7th grader]'),
  quote(622, '[A student\'s own words go here.]', '[6th grader]'),
  learned(282, 'circle-check', 'What worked', '[The trade: 3 canned goods for a wristband.]'),
  learned(512, 'circle-x', 'What didn\'t', '[More students signed up than came each week.]', N),
  learned(742, 'arrow', 'Next time', '[Text parents a reminder the day before each workshop.]'),
  foot()
], { title: 'Evaluation & Reflection: feedback and lessons', seconds: 30, covers: 'Evaluation & Reflection: evidence of attendee feedback, lessons learned, improvement recommendations',
  say: 'Here is what families told us. [Read the parent quote.] [Read the student quote.] What worked: [the trade, 3 canned goods for a wristband]. What did not: [more students signed up than came each week]. So next time, [we will text parents a reminder the day before each workshop].' });

/* 13. Still running, thank you ------------------------------------------------------------------------ */
add(N, [
  ink(0, 0, 1920, 1080),
  logo(120, 84, 66, '#FFFFFF'),
  text('sparkwrist.xyz', 1300, 84, 500, 66, { size: 36, font: F.head, color: W, align: 'right', valign: 'middle' }),
  text([['Still ', W], ['running.', Y]], 120, 240, 1500, 230, { size: 200, font: F.title, lineH: 1, spacing: -5, valign: 'middle', name: 'Title' }),
  text('Every Monday and Tuesday, through the end of the school year.\nWe may continue over the summer and into next year.', 120, 492, 1400, 140, { size: 44, font: F.medium, color: W, lineH: 1.28 }),
  text('Thank you. We are open to questions.', 120, 700, 1500, 100, { size: 72, font: F.title, color: W, valign: 'middle', spacing: -1.5 }),
  text('Sources: National Center for Education Statistics, School Survey on Crime and Safety, 2021 to 2022. Our lessons follow the CSTA K-12 Computer Science Standards, docs.python.org and CISA\'s Secure Our World.', 120, 916, 1000, 120, { size: 26, color: W, lineH: 1.3 })
], { title: 'Still running, thank you', seconds: 25, covers: 'Closing: what comes next, sources',
  say: 'And we are not done. The workshops are still running every Monday and Tuesday through the end of the school year, and we may continue over the summer and into next year. Our statistic comes from the National Center for Education Statistics, and our lessons follow the CSTA computer science standards. Thank you. We are open to questions.' });

module.exports = slides;
