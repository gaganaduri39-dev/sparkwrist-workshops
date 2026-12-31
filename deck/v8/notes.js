/* What each of us says, slide by slide. make.js puts it into the PowerPoint notes; tools/notes.js writes speaker-notes.md from it.
 * [Brackets] are samples or prompts: replace them with what is true. KEY marks the one press that starts the second half of a slide. */
const KEY = '>> PRESS THE KEY ONCE';
const talk = [
  { who: 'All three', row: 'Introduction: the event, the team, the school',
    say: ['Gagan: Hi, judges. I\'m Gagan.', 'Krishay: I\'m Krishay.', 'Woody: And I\'m Woody. We\'re from Bridgeland High School, and this is SparkWrist Workshops.'] },
  { who: 'Gagan', row: 'Event Overview: the rationale',
    say: ['We noticed a problem. In 2025, the FBI got more than 31,000 internet crime reports from people under 20. They lost more than $67 million.', 'We can\'t stop the scammers. But we can teach middle schoolers how the tricks work, before one lands in their inbox.', KEY, 'That\'s SparkWrist. You bring 3 canned goods. You get a wristband, and that\'s your ticket in. Then you learn to code, and to stay safe online.'],
    tip: 'Let the number stop rolling before you read it. Hold up a real wristband when you say "ticket".' },
  { who: 'Gagan', row: 'Event Overview: purpose, goals, target audience, event type, and why they fit together',
    say: ['Our purpose is to teach middle schoolers real Python and online safety. We set three goals for the school year: fill 15 spots, collect 90 canned goods for MESA Outreach, [what they do, in five words], and finish 6 projects.', KEY, 'We started with Sprague Middle School, because two of us went there. It\'s a series, because nobody learns to code in one day. And we ask for cans, not money, so every family can come.'] },
  { who: 'Krishay, then each of you says your own job', row: 'Planning Process: timeline, task assignments, documented planning meetings',
    say: ['Krishay: We had [8 weekly meetings], with notes after each one. Here\'s a page. I [booked Room 2008 and wrote the permission slip].', 'Gagan: I [built the website and wrote the lessons, with help from an AI tool].', 'Woody: I [made the flyer and emailed the principal].', KEY, 'Krishay: We started on [date] with our roles and our budget. Then came the room, the lessons and the flyer. We opened on [date], and now we run every Monday and Tuesday. It ends with Showcase Day, when students present their projects to their families.'],
    tip: 'Put one page of your real meeting notes on the table when you say "Here\'s a page".' },
  { who: 'Woody', row: 'Budget: income and expenses by category, donations, in-kind support, revenue, and the outcome',
    say: ['Here\'s every dollar. We raised $[130], donated by [who]. Room 2008, two teachers and [the laptops] were given to us, and that\'s worth about $[value]. Our revenue is zero, on purpose: you earn a wristband, we never sell one.', 'We planned each line before we bought anything. The biggest one is food.', KEY, 'We planned to spend $[130]. We spent $[112]. So we\'re $[18] under budget, and that pays for [what comes next].'],
    tip: 'Put the folder with your real receipts on the table. Skip the line about planning if you didn\'t set the amounts first.' },
  { who: 'Krishay', row: 'Logistics: venue, vendors, staffing, a layout diagram, and arrival and pick-up',
    say: ['This is Room 2008. Blue is a student: 15 seats, one for every spot. Yellow is us: one teaches, and two walk around and help. Navy is Mr. Mosley and Mr. Watson, who supervise.', 'Students come in at 3:10 and hand in their cans at the back table. Our vendors are [wristband maker], [print shop] and [who sells the pizza and donuts]. And nobody has to install anything, because the code runs on our own website.', KEY, 'At 4:05, a teacher walks each student out to the car.'],
    tip: 'Watch the navy and blue dots by the door when you press the key.' },
  { who: 'Woody', row: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach, innovation',
    say: ['We had three audiences, so we wrote three messages. For students: earn a wristband, you can\'t buy one. For parents: it\'s free, two teachers supervise, and one walks your child to your car. For Sprague\'s principal: an email, because the principal can reach every family.', KEY, 'And we counted. [300] flyers at [where], [85] scans of the QR code, [15] sign-ups.', 'The new idea is the ticket. You can\'t buy it. You earn it with 3 canned goods, and our website counts every can.'],
    tip: 'Keep the principal on slides 4, 7 and 10 only if the email was sent.' },
  { who: 'Krishay', row: 'Legal & Risk Management: contracts, insurance, permits, safety plan, documentation, risk scenarios',
    say: ['Our contract is this permission slip. A parent signs one for every student. It covers pick-up, allergies and photos. For insurance, [what covers the workshops]. For permits, [who approved the room, and when].', 'Our first safety rule: no one waits outside.', KEY, 'Then we asked what could go wrong. If a parent is late, the student waits inside with a teacher. If someone isn\'t on the slip, they can\'t take the student. If a student is hurt or sick, [a teacher helps first], and we call the parent. And [name] checks every slip for allergies before we serve pizza.'],
    tip: 'Lay a blank permission slip and the room approval on the table when you say "this permission slip".' },
  { who: 'Gagan', row: 'Execution Summary: date of the event, photo evidence, how it ran',
    say: ['Our first workshop was on [date], and we\'ve run [N] so far. That\'s [name], teaching. [One true moment from that day: something a student made, asked or said.]', KEY, 'Now watch the clock. This is day one, 3:10 to 4:05. Five minutes for cans and wristbands [and pizza], four to log in, and then we code. 42 of the 55 minutes are spent on code.'],
    tip: 'Don\'t say any student\'s name.' },
  { who: 'Gagan, then whoever fixed the last one', row: 'Execution Summary: challenges, real-time problem solving, and what we learned',
    say: ['Gagan: Not everything went to plan. Drop-off was before middle school even let out, so we moved it to 3:10. We asked for food, but food can spoil, so now it\'s canned goods only. And the families we needed were at another school, so we put a QR code on a flyer and emailed the principal.', KEY, 'The one who fixed it: Then, in the middle of a workshop, [what went wrong]. So I [what you did on the spot]. Now we [what you do every time].'],
    tip: 'Spend the most time on the last one. The rating sheet asks for real-time problem solving.' },
  { who: 'Woody', row: 'Evaluation & Reflection: attendance, satisfaction, budget outcome, goals against results',
    say: ['So, did it work? We went from [9] students to [15]. It grew because [the real reason]. [N] students rated us, [4.8] out of 5. [N] parents did too, [4.7].', KEY, 'Here are the goals we showed you at the start. 15 spots: full. 90 canned goods: we\'re at [45], so halfway. 6 projects: [3] done, with an average grade of [3.5] out of 4. And we\'re $[18] under budget.'],
    tip: 'Put the filled-in surveys on the table, with no names showing.' },
  { who: 'Woody, then all three', row: 'Evaluation & Reflection: attendee feedback, lessons learned, improvement recommendations',
    say: ['Woody: Here\'s what a parent told us. [Read the parent\'s words.] And a student. [Read the student\'s words.]', KEY, 'Gagan: Our purpose was to keep students safe online, so we measured it. On the same quiz, they got [4] of 8 right on day one, and [7] of 8 now.', 'Krishay: What didn\'t work was our math. 15 students with 3 cans each is 45, not 90.', 'Woody: So we\'re running a second round of cans on [date]. And after every workshop, we do a short survey and fix one thing.'] },
  { who: 'All three', row: 'Closing, and sources for everything we used',
    say: ['Gagan: And SparkWrist isn\'t over. We\'re back in Room 2008 every Monday and Tuesday until the end of the school year.', 'Krishay: So far, that\'s [15] students, [45] canned goods and [3] projects.', 'Woody: Our sources are on this slide. Thank you. Ask us anything.'],
    tip: 'Leave this slide up for the questions. Take everything back with you at the end.' }
];
/* seconds: counted from the words, at 150 a minute, plus a breath at the key and at each change of speaker */
const words = (t) => t.say.filter((l) => l !== KEY).join(' ').replace(/^(\w+( \w+)*): /gm, '').split(/\s+/).length;
talk.forEach((t) => { t.s = Math.round(words(t) / 2.5 + (t.say.includes(KEY) ? 1 : 0) + Math.max(0, t.say.filter((l) => /^(Gagan|Krishay|Woody|The one who fixed it):/.test(l)).length - 1) * .5); });
const questions = [
  ['Gagan', 'How do your lessons fix the problem on your second slide?', 'Students build the defenses themselves. [So far they have built a vault with a code to crack, and a secret code machine.] Then, in projects 4 and 5, they make a password checker and a phishing quiz game, so they learn how the tricks work by coding them.'],
  ['Gagan', 'What were those FBI reports about?', 'The biggest type was extortion, 13,110 reports. Then personal data breaches, 2,601, and phishing, 2,380. That\'s on page 32 of the report. We teach students to keep private information private, and to spot a message that\'s trying to trick them.'],
  ['Gagan', 'Did you build all of this yourselves?', '[Say only what is true. For example: we planned the event, the rules and the lessons. We used an AI tool, Claude, to help write the website\'s code and lay out these slides. We can explain how any lesson works.]'],
  ['Gagan', 'How do you know they learned anything?', 'Every project has a checklist with four points, and we grade each one out of 4. The average so far is [3.5]. And on the same 8-question safety quiz, they went from [4] right to [7].'],
  ['Woody', '15 students with 3 cans each is 45. How do you get to 90?', '[A second round. 3 more cans each is 45 more, and that makes 90.]'],
  ['Woody', 'Why canned goods and not a fee?', 'It keeps the workshops free for every family, and every can goes to MESA Outreach.'],
  ['Woody', 'What if a family can\'t bring cans?', '[Say what you really do. For example: they still get a wristband, and we don\'t make it a big deal.]'],
  ['Woody', 'How did you work out what the donated room and help are worth?', '[Say how. For example: the district\'s price for renting a room, times our hours.]'],
  ['Woody', 'You have $18 left. What pays for the rest of the school year?', '[Say who donates next, or what you will stop buying.]'],
  ['Krishay', 'You serve food. What about allergies?', 'The permission slip asks about allergies and medical needs. [Say who reads the slips before the pizza comes out.]'],
  ['Krishay', 'When do the students eat?', '[Say when, and how long it takes.]'],
  ['Krishay', 'Where do the laptops come from?', 'A student\'s own laptop helps, but it\'s not required. [Say who lends the rest.]'],
  ['Krishay', 'Who is responsible for the students?', 'Mr. Mosley and Mr. Watson supervise. At pick-up a teacher walks each student to the car, and they only leave with a parent or someone named on the slip.'],
  ['Krishay', 'What if the Wi-Fi goes down?', '[Say your backup plan.]'],
  ['Krishay', '15 students signed up. Why did [9] come to the first one?', '[Say the real reason, and what you changed after that day.]'],
  ['Gagan', 'What would you change if you started again?', 'We\'d check the middle school\'s bell schedule first. Our first drop-off time was before they let out.'],
  ['Gagan', 'What happens next?', 'We run every Monday and Tuesday through the end of the school year, and it ends with Showcase Day. We may keep going over the summer and next year.']
];
const text = (n) => { const t = talk[n - 1]; return [`${t.who.toUpperCase()}, about ${t.s} seconds`, '', ...t.say.flatMap((l) => [l, '']), ...(t.tip ? ['DO: ' + t.tip, ''] : []), 'JUDGES\' SHEET: ' + t.row, ...(n === 13 ? ['', 'PRACTICE QUESTIONS', ...questions.flatMap(([w, q, a]) => ['', `${q} (${w})`, a])] : [])].join('\n'); };
module.exports = { talk, questions, text, KEY };
