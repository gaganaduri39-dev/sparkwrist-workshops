/* Slide 4: PLANNING PROCESS (day). The approved cover's look: flat sky, title centred at the top in the WORKSHOPS
 * type, coral line under it, crisp scenery in its own spots (the sun cut off by the top edge left of the title, a cloud
 * on the right edge), the site's star card cut off in the bottom-right corner.
 * The timeline is the site's own Plan / Build / Launch islands on their dotted route (its blue block taken off),
 * floating across the middle. Five stops, left to right: Week 1 on the Plan island, Weeks 2-3 a star on the route,
 * Weeks 4-6 on the Build island, Weeks 7-8 a star on the route, Workshop 1 on the Launch island with its flag.
 * Each stop's weeks and task sit above it; each person's job sits under the island of their phase. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

// the route: v1-06 without its blue block, 1760 px wide, its left pill cut off by the left edge
const noBlock = (s) => s.replace(/<rect width="1680" height="330"[^>]*><\/rect>/, '');
const R = { x: -20, y: 500, w: 1760 };
const k = R.w / 1680;
const ux = (u) => Math.round(R.x + u * k), uy = (u) => Math.round(R.y + u * k);
const STOP = { plan: ux(260), seg1: ux(545), build: ux(840), seg2: ux(1115), launch: ux(1420) };   // x of each stop
const ROUTE_Y = uy(156);

const date = (t) => ({ text: t, color: C.coral, font: F.head, breakLine: true });
// a stop's label, centred on the stop, sitting on a line just above the islands
// The boxes are anchored at the bottom, so if PowerPoint sets the lines a little taller the text grows upward,
// away from the islands, never down onto them.
const LAB_BOTTOM = R.y - 16;
function label(runs, cx, w, lines, name) {
  const h = lines * 40 + 4;
  return { text: runs, x: Math.round(cx - w / 2), y: LAB_BOTTOM - h, w, h, size: 34, bold: true, color: C.navy, align: 'center', valign: 'bottom', lineH: 1.0, name };
}
// a person's job under their island: a star, then the name and the job
const NAME_Y = R.y + 348;
function person(nameRuns, x, w, name) {
  return [K.star({ x, y: NAME_Y + 6, d: 36, name: 'Star bullet' }),
    { text: nameRuns, x: x + 52, y: NAME_Y, w, h: 90, size: 34, bold: true, color: C.navy, lineH: 1.05, name }];
}

const items = [
  // scenery: the sun cut off by the top edge, left of the title; a cloud cut off by the right edge
  K.sun({ x: -40, y: -176, d: 310 }),
  K.cloud({ x: 1752, y: 126, w: 230 }),

  // title and the line under it
  { text: [{ text: 'PLANNING ', color: C.navy }, { text: 'PROCESS', color: C.blue }], x: 160, y: 38, w: 1600, h: 140, size: 112, font: F.title, align: 'center', name: 'Title' },
  { text: '8 WEEKS, 8 WEEKLY MEETINGS', x: 460, y: 176, w: 1000, h: 56, size: 42, font: F.head, color: C.coral, align: 'center', name: 'Weeks and meetings' },

  // the timeline: the site's Plan / Build / Launch islands on their dotted route
  K.artItem('v1-06', { x: R.x, y: R.y, w: R.w, name: 'Timeline: Plan, Build, Launch islands (site art)' }, { edit: noBlock }),
  K.star({ x: STOP.seg1 - 26, y: ROUTE_Y - 26, d: 52, name: 'Timeline stop: Weeks 2-3' }),
  K.star({ x: STOP.seg2 - 26, y: ROUTE_Y - 26, d: 52, name: 'Timeline stop: Weeks 7-8' }),

  // the stops, left to right
  label([date('Week 1'), { text: 'Team roles set' }], STOP.plan, 300, 2, 'Timeline: Week 1, team roles set'),
  label([date('Weeks 2-3'), { text: 'Room 2008', breakLine: true }, { text: 'booked,', breakLine: true }, { text: 'permission form' }], STOP.seg1, 344, 4, 'Timeline: Weeks 2-3, Room 2008 booked, permission form'),
  label([date('Weeks 4-6'), { text: 'Lessons and', breakLine: true }, { text: 'website' }], STOP.build, 260, 3, 'Timeline: Weeks 4-6, lessons and website'),
  label([date('Weeks 7-8'), { text: 'Flyers to', breakLine: true }, { text: 'parents' }], STOP.seg2, 240, 3, 'Timeline: Weeks 7-8, flyers to parents'),
  label([{ text: 'Workshop 1', font: F.head, size: 40, breakLine: true }, { text: '2:55 PM, Room 2008', color: C.coral }], STOP.launch, 360, 2, 'Timeline: Workshop 1'),

  // who did what, under the island of their phase
  ...person([{ text: 'Krishay: ', color: C.blueDark }, { text: 'room and', breakLine: true }, { text: 'permission forms' }], ux(95), 330, 'Task: Krishay'),
  ...person([{ text: 'Gagan: ', color: C.blueDark }, { text: 'website', breakLine: true }, { text: 'and lessons' }], ux(675), 300, 'Task: Gagan'),
  ...person([{ text: 'Woody: ', color: C.blueDark }, { text: 'flyers', breakLine: true }, { text: 'and partner clubs' }], ux(1255), 320, 'Task: Woody'),

  // the site's star card, cut off by the bottom-right corner
  K.artItem('food-01', { x: 1690, y: 892, h: 244, name: 'Star card with a check flag (site art)' }, { trim: 1 })
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Planning process',
    seconds: 35,
    covers: 'Timeline, task assignments, planning meetings',
    say: 'We planned for 8 weeks and met 8 times, once a week. In week 1 we set team roles, in weeks 2 and 3 we booked Room 2008 and set up the permission Google Form, in weeks 4 to 6 we built the lessons and the website, and in weeks 7 and 8 the flyers went to middle school parents. Workshop 1 was at 2:55 PM in Room 2008. Gagan led the website and lessons, Krishay the room and permission forms, and Woody the flyers and partner clubs.'
  }
};
