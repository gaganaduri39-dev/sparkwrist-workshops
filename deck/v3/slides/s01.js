/* Slide 1: COVER (APPROVED BY THE USER: "I love this"). Built like the winning deck's cover: everything centred,
 * the site's own art cut off in the bottom corners, sun and cloud in the top corners, pale day sky.
 * Do not change this slide's look. */
const L = require('../lib.js');
const K = require('../siteart.js');
const { C, F } = L;

const items = [
  K.sun({ x: 1660, y: -170, d: 420 }),
  K.cloud({ x: -70, y: 70, w: 330 }),
  K.pills({ x: 1590, y: 470, w: 140, n: 2 }),
  { html: L.logoHtml(128, '#' + C.navy), x: 360, y: 150, w: 1200, h: 150, align: 'center', name: 'SparkWrist logo', alt: 'SPARKWRIST' },
  { text: 'WORKSHOPS', x: 260, y: 290, w: 1400, h: 170, size: 150, font: F.title, color: C.blue, align: 'center', name: 'Title' },
  { text: [{ text: 'Gagan Aduri', breakLine: true }, { text: 'Krishay Kondapalli', breakLine: true }, { text: 'Woody Liu' }],
    x: 560, y: 500, w: 800, h: 130, size: 36, bold: true, color: C.navy, align: 'center', lineH: 1.12, name: 'Team names' },
  { text: 'From Bridgeland High School', x: 460, y: 646, w: 1000, h: 44, size: 32, font: F.head, color: C.blueDark, align: 'center', name: 'School line' },
  K.artItem('home-00', { x: -40, bottom: 1110, h: 560, name: 'Sparky on the site\'s island (site art)' }, { trim: 1 }),
  K.artItem('home-01', { x: 1548, bottom: 1120, h: 560, name: 'Laptop and lock islands (site art)' }, { trim: 1 })
];

module.exports = {
  bg: C.sky,
  items,
  notes: {
    title: 'Cover',
    seconds: 15,
    covers: 'Introduction: event name, team, school',
    say: 'Hi, we are Gagan Aduri, Krishay Kondapalli and Woody Liu from Bridgeland High School. This is SparkWrist Workshops: after-school coding and online safety workshops where the ticket in is three cans of food.'
  }
};
