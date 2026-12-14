// Speaker notes for the 13 slides: what to say, how many seconds, and which rubric words the slide covers.
// The same notes go under each slide in the PowerPoint file and into deck/speaker-notes.md.
// Run  node deck/build/notes.js  to write deck/speaker-notes.md.
//
// Anything in [brackets] is a sample or a prompt. Replace it with the real fact before you present.
const NOTES = [
  {
    n: 1, name: 'Cover', seconds: 15,
    rubric: 'None yet. This is the opening, so no mark is lit on the wristband.',
    say: [
      'Hi, we are Gagan Aduri, Krishay Kondapalli and Woody Liu, from Bridgeland High School.',
      'This is SparkWrist Workshops: free after-school workshops where middle schoolers learn real Python and how to stay safe online.'
    ]
  },
  {
    n: 2, name: 'The problem and our answer', seconds: 35,
    rubric: 'Sets up the purpose of the event. No mark is lit yet.',
    say: [
      'Here is the problem. 37% of middle schools report cyberbullying at least once a week. That is higher than elementary schools or high schools. The number comes from the National Center for Education Statistics, for the 2021-22 school year.',
      'Our answer has three steps. One: a student brings [3] food items and gets a wristband, good for all 6 workshops. Two: they learn real Python and how to stay safe online. Three: the food helps families. It all goes to [food bank / pantry name].'
    ]
  },
  {
    n: 3, name: 'Event overview', seconds: 30,
    rubric: 'Event overview: purpose, goals, target audience, type of event. Mark 1 lights up.',
    say: [
      'Our purpose is to teach middle schoolers real Python and online safety, and to collect food for [food bank / pantry name].',
      'We set two goals: [60] wristbands earned and 6 workshops run.',
      'Our target audience is 6th to 8th graders who are new to coding.',
      'The type of event is a free after-school workshop series with a food drive, at Bridgeland High School.'
    ]
  },
  {
    n: 4, name: 'Planning process', seconds: 35,
    rubric: 'Planning process: timeline, task assignments, planning meetings. Mark 2 lights up.',
    say: [
      'We planned in three phases over [8] weeks.',
      'Plan, in [weeks 1 to 3]: [Name] led [the schedule and the room]. Build, in [weeks 4 to 6]: [Name] led [the lessons and the website]. Launch, in [weeks 7 and 8]: [Name] led [the flyers and sign-ups].',
      'We held [8] weekly planning meetings. [In one sentence: what you checked at each meeting.]'
    ]
  },
  {
    n: 5, name: 'Budget', seconds: 35,
    rubric: 'Budget: income and expenses, donations, in-kind support, revenue. Mark 3 lights up.',
    say: [
      'Our budget was [$70] and we spent [$52], so we finished [$18] under budget. The money went to [wristbands], [flyers and printing] and [snacks].',
      'Donations: [partner clubs / sponsors] gave [$60] in cash, which covered every cost. In-kind support: a classroom at Bridgeland High School [at no cost], and [loaner laptops]. Revenue: zero dollars. A wristband is earned with food. It is never sold.',
      'All [410] food items go to [food bank / pantry name], and cash is [held by Mr. Mosely through the school\'s finances].'
    ],
    tip: 'To change the chart: right-click it and choose Edit Data, then type your real amounts. The brackets around the amounts are part of the label format. To remove them, click an amount on the chart, open Format Data Labels, then Number, and choose Currency with 0 decimal places. Then fix the amounts in the sentences on this slide to match.'
  },
  {
    n: 6, name: 'Logistics', seconds: 35,
    rubric: 'Logistics: venue, vendors, staffing, layout. Mark 4 lights up.',
    say: [
      'Our venue is a classroom at Bridgeland High School. Drop-off is at 2:55 PM, and each workshop is 55 minutes.',
      'Our vendors were [wristband supplier] and [print shop].',
      'For staffing, [3] student leaders teach, and Mr. Mosely and a computer science teacher supervise.',
      'This is the room layout: [6] pods of [4] students, with the screen at the front and a leader near every pod.'
    ],
    tip: 'The room plan is a group of shapes. To match your real room, right-click it, choose Group, then Ungroup, and copy or delete tables and seats.'
  },
  {
    n: 7, name: 'Marketing and promotion', seconds: 35,
    rubric: 'Marketing and promotion: messaging tailored to each audience, a variety of platforms, measurable outreach. Mark 5 lights up.',
    say: [
      'We tailored our message to each audience. To students: [Crack codes and build your own security tools.] To parents: [Free, supervised, and your child learns to stay safe online.]',
      'We used a variety of platforms: a flyer sent to [middle schools], the SparkWrist website, and partner clubs at our school.',
      'Our outreach is measurable. [300] flyers went out. [85] people scanned the QR code, which is [28%]. [64] signed up, which is [75%] of the scans.'
    ],
    tip: 'To change the chart: right-click it and choose Edit Data, then type your real numbers. The brackets around the numbers are part of the label format. To remove them, click a number on the chart, open Format Data Labels, then Number, and choose General. Then work out the two percentages again and fix them in the text beside the chart.'
  },
  {
    n: 8, name: 'Legal and risk management', seconds: 35,
    rubric: 'Legal and risk management: contracts, insurance, permits, safety plan. Mark 6 lights up.',
    say: [
      'Contracts: [what we signed, and with whom]. Insurance: [how the event is covered]. Permits: [how the room was booked and approved].',
      'Our safety plan has four parts. Mr. Mosely, our FBLA adviser, and a computer science teacher supervise. Every student has a signed parent permission form. At pick-up, students wait inside and a teacher walks each one to the parent\'s car, so no child waits outside. And online, students use made-up nicknames, never real names or emails.'
    ]
  },
  {
    n: 9, name: 'Workshop day', seconds: 35,
    rubric: 'Workshop day: the date, real photos, and the timeline from drop-off to pick-up. Mark 7 lights up.',
    say: [
      'This is workshop day, [month day, year]. [Point at each photo and say what is happening in it.]',
      'Drop-off is at 2:55 PM. We start with a warm-up, then we teach, then students write code in the code lab, then they build their project. That is 55 minutes.',
      'Pick-up is right after: students wait inside, and a teacher walks each one to the car.'
    ],
    tip: 'To add a photo: click a dashed frame, open Shape Format, then Shape Fill, then Picture, and pick your photo. Then delete the words inside the frame.'
  },
  {
    n: 10, name: 'Challenges', seconds: 30,
    rubric: 'Challenges: what went wrong, and what we did about it. Mark 7 stays lit.',
    say: [
      'Did everything go as planned? Not even close.',
      '[Challenge 1], so we [what we did about it]. [Challenge 2], so we [what we did about it]. [Challenge 3], so we [what we did about it].',
      '[End with one sentence on what fixing these taught you.]'
    ]
  },
  {
    n: 11, name: 'Results', seconds: 40,
    rubric: 'Results: attendance, satisfaction, under or over budget, donation total. Mark 8 lights up, so the whole wristband is lit.',
    say: [
      'Here are our results. Attendance went from [14] students at the first workshop to [28] at the last one.',
      'Parents rated us [4.8] out of 5, from [22] surveys. We finished [$18] under budget. And students brought in [410] food items for [food bank / pantry name].',
      'Our goals were [60] wristbands and 6 workshops. [Say whether you met each goal, with the real numbers.]'
    ],
    tip: 'To change the chart: right-click it and choose Edit Data, then type your real attendance. The brackets around the numbers are part of the label format. To remove them, click a number on the chart, open Format Data Labels, then Number, and choose General.'
  },
  {
    n: 12, name: 'Feedback and lessons', seconds: 30,
    rubric: 'Feedback and lessons: a parent\'s feedback, what worked, what didn\'t, lesson learned, next time.',
    say: [
      'One parent told us: [read the quote].',
      'What worked: [what worked]. What didn\'t: [what didn\'t work].',
      'The lesson we learned: [the lesson we learned]. Next time, we will [what we will change next time].'
    ]
  },
  {
    n: 13, name: 'Impact and thank you', seconds: 30,
    rubric: 'Impact: the donation total in one line. Then questions.',
    say: [
      'Here is our impact: [410] food items for families in our community, through [food bank / pantry name].',
      '[Add one sentence on what the students can do now that they could not do before.]',
      'Thank you. We are open to questions.'
    ]
  }
];

const words = (s) => s.split(/\s+/).filter(Boolean).length;
// The text that goes under a slide in PowerPoint.
function forPowerPoint(note) {
  return 'About ' + note.seconds + ' seconds.\n\nSAY\n' + note.say.join('\n') + '\n\nRUBRIC WORDS\n' + note.rubric + (note.tip ? '\n\nEDITING TIP (do not read out)\n' + note.tip : '');
}
function markdown() {
  let total = 0;
  const rows = NOTES.map((x) => { total += x.seconds; return `| ${x.n} | ${x.name} | ${x.seconds} | ${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')} |`; });
  return `# SparkWrist Workshops: speaker notes

FBLA Event Planning. 13 slides, 7 minutes in total (${total} seconds).

Anything in [brackets] is a sample or a prompt. Replace it with the real fact before you present, on the slide and in what you say.
Do not call the event school-sponsored.

| Slide | Heading | Seconds | Clock when you finish it |
| --- | --- | --- | --- |
${rows.join('\n')}

The wristband strip at the bottom of every slide has 8 marks. One more mark lights up each time a part of the rubric is covered:
none on slides 1 and 2, one more on each of slides 3 to 8, seven on slides 9 and 10, and all eight from slide 11 on.

${NOTES.map((x) => `## ${x.n}. ${x.name} (${x.seconds} seconds)

**Rubric words:** ${x.rubric}

**Say:**

${x.say.map((p) => '> ' + p).join('\n>\n')}
${x.tip ? '\n**Editing tip (do not read out):** ' + x.tip + '\n' : ''}`).join('\n')}`;
}

module.exports = { NOTES, forPowerPoint, markdown };

if (require.main === module) {
  const fs = require('fs'), path = require('path');
  const out = path.join(__dirname, '..', 'speaker-notes.md');
  fs.writeFileSync(out, markdown());
  const total = NOTES.reduce((s, x) => s + x.seconds, 0);
  console.log('wrote', out, '|', NOTES.length, 'slides |', total, 'seconds');
  NOTES.forEach((x) => { const w = words(x.say.join(' ')); console.log(String(x.n).padStart(2), x.name.padEnd(28), String(x.seconds).padStart(3) + 's', String(w).padStart(4) + ' words', Math.round(w / x.seconds * 60) + ' words a minute'); });
}
