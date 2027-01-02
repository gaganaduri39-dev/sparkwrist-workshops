/* What each of us says, slide by slide. make.js puts it into the PowerPoint notes; tools/notes.js writes speaker-notes.md from it.
 * [Brackets] are samples or prompts: replace them with what is true. KEY marks the press that starts the second half of slides 6, 8 and 12; every other slide plays by itself. */
const KEY = '>> PRESS THE KEY ONCE';
const talk = [
  { who: 'All three', row: 'Introduction: the event, the team, the school',
    say: ['Gagan: Hi, I\'m Gagan.', 'Krishay: I\'m Krishay.', 'Woody: And I\'m Woody. We go to Bridgeland High School, and this is SparkWrist Workshops.'] },
  { who: 'Gagan', row: 'Event Overview: the rationale',
    say: ['That\'s how many internet crime reports the FBI got in 2025 from people under 20. More than 31,000. Together they lost over 67 million dollars.', 'A lot of online scams use the same few tricks. So we wanted to show middle schoolers how they work, before one lands in their inbox.'],
    tip: 'Say nothing while the number rolls. Start when it stops.' },
  { who: 'Gagan', row: 'Event Overview: purpose, goals, target audience, event type, and why they fit together',
    say: ['So that\'s what we do. SparkWrist is a free workshop series, after school, for 6th to 8th graders. They learn real Python, and they learn how to stay safe online.', 'To get in, you bring 3 canned goods, and you get one of these. It\'s your ticket.', 'These are our goals for the school year. 15 students. 90 canned goods for MESA Outreach, [what they do, in five words]. And 6 projects, finished by every student.', 'We started with Sprague Middle School, because two of us went there. It\'s a series, because nobody learns to code in one day. And we ask for cans, so nobody has to pay a fee.'],
    tip: 'Hold up a real wristband when you say "one of these".' },
  { who: 'Krishay, then each of you says your own job', row: 'Planning Process: timeline, task assignments, documented planning meetings',
    say: ['Krishay: We had [8] planning meetings, and we took notes at every one. We decided who does what, when, and how much we could spend. Then I [got us Room 2008 and wrote the permission slip].', 'Gagan: I [built the website and wrote the lessons, with help from an AI tool].', 'Woody: And I [made the flyers and emailed the principal at Sprague].', 'Krishay: We opened on [date]. Now we\'re in there every Monday and Tuesday, and it ends with Showcase Day, when students present to their families.'],
    tip: 'Show the judges a page of your real meeting notes when you say "notes".' },
  { who: 'Woody', row: 'Budget: income and expenses by category, donations, in-kind support, revenue, and the outcome',
    say: ['We started with $[130], all of it donated by [who]. Every step down is something we paid for. The biggest one is food, $[60] for pizza, donuts and drinks. Then wristbands, our web address, flyers and supplies.', 'That leaves $[18]. We\'d planned to spend all of it, so we\'re under budget, and the rest goes to [what comes next].', 'Some things were given to us: the room, two teachers\' time and [the laptops]. That would\'ve cost about $[value]. And our revenue is zero, because we don\'t sell anything.'],
    tip: 'Put the folder with your real receipts on the table. Skip "we\'d planned to spend all of it" if you didn\'t set the amounts first.' },
  { who: 'Krishay', row: 'Logistics: venue, vendors, staffing, a layout diagram, and arrival and pick-up',
    say: ['This is Room 2008 at 3:10. The blue dots are students. They come in, drop their cans at the back table and find a seat. 15 seats, one for every spot.', 'The yellow ones are us. One of us teaches, and the other two walk around and help. The dark ones are Mr. Mosley and Mr. Watson, who supervise.', 'Our vendors are [who makes the wristbands], [who prints the flyers] and [who we buy the food from]. And nobody has to install anything, because the code runs on our own website.', KEY, 'At 4:05, a teacher walks each student out to the car. [The other one stays in the room with everyone else.]'],
    tip: 'The students start walking in by themselves. Point at the door when you press the key.' },
  { who: 'Woody', row: 'Marketing & Promotion: tailored messaging, varied platforms, measurable outreach, innovation',
    say: ['We made two flyers, because parents and students care about different things. Parents want to know that it\'s free and who\'s watching. Students get this one: come for the pizza, stay for the Python.', 'We also [emailed the principal at Sprague], so the families there could hear about it. And it all points to our website.', 'Then we counted. We gave out [300] flyers at [where]. [85] people scanned the code, and [15] signed up.', 'Our new idea is the ticket. You get in by bringing 3 canned goods, and our website counts every can.'],
    tip: 'Say "come for the pizza" the way you\'d say it to a friend. Keep the principal here and on slide 4 only if the email was sent.' },
  { who: 'Krishay', row: 'Legal & Risk Management: contracts, insurance, permits, safety plan, documentation, risk scenarios',
    say: ['We have one rule that comes before everything else. No one waits outside.', KEY, 'Students stay in the room until a teacher walks them to the car. They only leave with a parent or someone on the permission slip.', 'That slip is our contract. It covers pick-up, allergies and photos. Our insurance is [what covers the workshops]. And [who] approved the room on [date].', 'We also planned for bad days. If a parent is late, the student waits inside with a teacher. If a student gets hurt, [a teacher helps first] and we call the parent. And before we open the pizza, [name] checks every slip for allergies.'],
    tip: 'Hold up a blank permission slip when you say "That slip".' },
  { who: 'Gagan', row: 'Execution Summary: date of the event, photo evidence, how it ran',
    say: ['Our first workshop was on [date]. That\'s [name], teaching. [Tell one true moment from that day: something a student made, asked or said.]', 'We had 55 minutes, and 42 of them went to code. We\'ve run [N] workshops so far.'],
    tip: 'Don\'t say any student\'s name.' },
  { who: 'Gagan, then whoever fixed the last one', row: 'Execution Summary: challenges, real-time problem solving, and what we learned',
    say: ['Gagan: So, what went wrong? Our first drop-off time was before middle school even let out. Nobody could have made it. So we moved it to 3:10.', 'Then we asked people to bring food, and we realized food can spoil. Now it\'s canned goods only.', 'The one who fixed it: And in the middle of one workshop, [what went wrong]. So I [what you did on the spot]. Now we [what you do every time].'],
    tip: 'Spend the most time on the last one. The rating sheet asks for real-time problem solving.' },
  { who: 'Woody', row: 'Evaluation & Reflection: attendance, satisfaction, budget outcome, goals against results',
    say: ['So did it work? [9] students came to the first workshop, and [15] came to the latest one. It grew because [the real reason].', 'We hand out a survey with no names on it. [N] students gave us [4.8] out of 5, and [N] parents gave us [4.7].', 'Now back to our goals. 15 students: done. 90 canned goods: we\'re at [45], so halfway. 6 projects each: [3] done so far, with an average grade of [3.5] out of 4. And we\'re still $[18] under budget.'],
    tip: 'Put the filled-in surveys on the table.' },
  { who: 'Woody, then all three', row: 'Evaluation & Reflection: attendee feedback, lessons learned, improvement recommendations',
    say: ['Woody: One parent wrote this on the survey. [Read it out loud, slowly.]', 'Gagan: We wanted students to be safer online, so we tested that too. Same quiz, twice, 8 questions. On day one they got [4] right. Now they get [7].', KEY, 'Krishay: We also got our can goal wrong. 15 students with 3 cans each is 45, and our goal is 90. So [we\'re doing a second round of cans].', 'Woody: And after every workshop, we read the surveys and fix one thing.'] },
  { who: 'All three', row: 'Closing, and sources for everything we used',
    say: ['Gagan: And we\'re still running.', 'Krishay: We\'re back in Room 2008 every Monday and Tuesday until the end of the school year.', 'Woody: Thank you. What questions do you have?'],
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
  ['Woody', 'How does $[60] feed 15 students at every workshop?', '[Say how many workshops it covered, and who gave the rest.]'],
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
