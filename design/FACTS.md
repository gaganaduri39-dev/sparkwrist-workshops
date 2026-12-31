# SparkWrist facts for the redesign

Every page uses these facts and nothing else. Do not add numbers, dates, quotes or testimonials.

| Fact | Use exactly | Source |
| --- | --- | --- |
| What it is | Free after-school workshops for 6th to 8th graders: Python and cybersecurity | Owner's brief |
| How long it runs | Through the end of the school year. It may continue over the summer and next year. Never say "6 weeks" as the length. | Owner, 29 Dec |
| Projects | 6 projects, ending with Showcase Day | Owner's brief |
| When | Every Monday and Tuesday | Owner, 19 Dec |
| Drop-off | 3:10 PM (middle school lets out at 3:05 PM) | Mr. Mosley's correction, confirmed by owner |
| Pick-up | 4:05 PM (a 55-minute session) | Owner, 19 Dec |
| Where | Room 2008, Bridgeland High School | Owner's brief |
| Ticket in | Bring 3 canned goods to get a wristband. Say "canned goods", not "food", so nobody brings perishable food. | Owner's brief, wording per Mr. Mosley |
| Where the food goes | Every can goes to MESA Outreach | Owner's brief |
| Food drive goal | 90 canned goods. Each student logs what they handed in on their own page, 3 at most. The site shows the real total against the goal. | Owner, 29 Dec |
| Spots | Limited: up to 15 students, and only those 15 are in the sessions | Owner, 29 Dec |
| Run by | Gagan Aduri, Krishay Kondapalli and Woody Liu | Owner's brief |
| Supervised by | Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher) | Owner's brief; spelling "Mosley" per Mr. Mosley |
| What kind of project | An FBLA Event Planning project | Owner's brief |
| Headline | "Learn to code. Stay safe online." Mr. Mosley picked this title because it says what the event is. | Mr. Mosley's feedback on the flyers |

## Never

- Never call it school-sponsored.
- Never show calendar dates: none are known yet.
- Never spell the adviser's name "Mosely" (the live site does in 3 places in `js/content.js`; the redesign fixes it).
- Never say "2:55 PM" (the old drop-off time) or "bring food" without the number and "canned goods".
- Never ask a student for a real name, email, school, age or photo.

## Theme (owner, 19 Dec): blue, white and yellow

The same theme as the current site and the FBLA deck.

| Color | Hex | Where it is used |
| --- | --- | --- |
| Blue | #2F6FEB | The brand color: the logo wordmark, the blue band on the home page, buttons and links on white, progress fills |
| White | #FFFFFF | Pages and work surfaces |
| Yellow | #FFD23F | The accent: the main button on blue, a flat highlight behind one key phrase, the "you are here" mark, the Correct moment, the small Ask Sparky button. Text on yellow is navy. Never yellow text on white. |
| Pale blue | #EAF2FF | Quiet bands and tints |
| Navy | #13294B | Text, the code editor, the footer |
| Coral | #FF6B57 | Only the W in the logo |

Fonts: Mona Sans for all text. JetBrains Mono only inside code.

## Motion (owner asked for professional animations)

Short and purposeful: 100, 150, 200 or 300 ms; ease-out in, ease-in out; only opacity and transform; no bounce, no looping decoration; everything still when the device asks for reduced motion.

## Banned patterns (owner feedback)

No uppercase letter-spaced labels. No code font outside code. No strip of big numbers. No boxed food-drive ticket. No small label line above headings. No colored stripe on one edge of a box. No pill badges on plain text.

## Banned by the owner: fact strips
Never put a row of facts joined by separators, in any form. That means dots, bullets, pipes, slashes, middle dots or tick marks in a line, like "Mondays and Tuesdays, 3:10 to 4:05 PM • Bridgeland High School • Free with 3 canned goods". It also means small grey "meta lines" under buttons and rows of tick-marked facts under a hero or closing band. Put facts in a real section with headings and sentences (for example "When and where"), or leave them out of that screen.

## For the FBLA slides only

| Fact | Use exactly | Source |
| --- | --- | --- |
| Where it starts | Sprague Middle School. Gagan and Woody went there, in its first graduating class. | Owner, 29 Dec |
| The problem number | 31,254 internet crime reports to the FBI in 2025 came from people under 20, who lost $67.1 million. Say reports, not people. It matches what the lessons teach (passwords, phishing). | FBI Internet Crime Complaint Center, 2025 Annual Report, page 6: https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf |
| The old problem number | 37% of U.S. public middle schools reported cyberbullying among students at least once a week. It is a share of schools, not of students. Dropped from the sixth deck, because no lesson is about bullying. | NCES School Survey on Crime and Safety, 2021 to 2022 (NCES 2024-043) |
| Still to confirm | Who did which job, the dates, the budget, the outreach and attendance numbers, insurance and permits, and how 15 students reach 90 canned goods. These are samples on the slides until the team confirms them. | `deck/SAMPLES-TO-REPLACE.md` |
