# SparkWrist journeys, click by click (before the redesign)

Written 2026-12-19 from the captures in `design/current/` and the code at commit `aaa6c20`. Nothing in the site was changed.

**Review pass (2026-12-19).** A sample of steps (A1, A3, A9, A12, A13, B4, B13, B20-B23, C3-C6, C10, and the phone notes) was re-checked against the screenshots and the code. Corrections made in place: A12 (the safety bullet is scoped to student accounts), B21 (what the capture actually shows), the phone header row count, and a note that the weekdays exist in the owner's deck. The site code is unchanged between `aaa6c20` and the current `HEAD`.

**How to read this**

- Screenshots are relative to `design/` (for example `current/home/screenshot-390.png`). `y≈` is the pixel row in that full-page image.
- Code is `file:line` from the repo root.
- Every moment where someone could go wrong is labelled:
  - **CONFUSED**: they can go on, but they misread what the screen means or what to do next.
  - **STUCK**: they cannot go on without outside help.
  - **BORED**: nothing new or useful for them, or effort with no visible payoff.
  - **TRUST**: something that makes a parent (or student, or leader) doubt the program, the data or the site.
- Steps that were not captured (the same layout as a captured screen) say so.

---

## A. A parent lands on the home page, understands it, trusts it, signs their kid up

**Who:** the parent of a 6th grader. They got the link from a school newsletter and open it on a phone (390 wide). Desktop differences are noted.

**Can it be done?**

- **Yes, the sign-up can be completed** (A11).
- **No, the parent cannot find out which day or dates the workshops are.** The site does not say anywhere (`js/content.js:33,105`). The owner's FBLA deck does say "Mondays and Tuesdays at 2:55 PM in Room 2008" with pick-up at 3:50 (`deck/v3/slides/s06.js:55`, `s09.js:104`), so the facts exist; they just never reached the site (audit §5 row 16). The six calendar dates are in neither.
- **The sign-up alone is not the whole job.** A separate Google Form permission slip is required too (A9, A11).

| Step | What they do | What they see | Moment |
| --- | --- | --- | --- |
| A1 | Open sparkwrist.xyz | `current/home/screenshot-390.png` y=0-844:<br>• a 3-line dark banner: "Sign-ups are open. Free for 6th to 8th graders, after school at Bridgeland High School. Sign up"<br>• the logo and a hamburger<br>• a blue hero: "Bring food. Get a wristband. Learn to code."<br>• the pitch line (3 food items, free, 6 weeks, coding and cybersecurity, grades 6-8, MESA Outreach)<br>• two buttons: white "Workshop log in", yellow "Sign up"<br>• "New here? Make your account"<br>• a yellow island with a robot | **TRUST:** in five seconds they learn what, for whom, cost and school. They do **not** learn:<br>• who is in charge (no adult name, no photo, no school mark);<br>• when;<br>• whether it is safe.<br>The art (flat islands, waving robot) reads as a kids' game app, not a school program. |
| A2 | Look at the two hero buttons | "Workshop log in" comes first; "Sign up" second (`index.html:57-58`) | **CONFUSED:** the first and most prominent choice is for students and leaders. "New here? Make your account" under them is the **student** account. A parent who taps it lands on a form that needs a class code from a whiteboard (A2a). |
| A2a | (if they tap "Make your account") | `current/app-signup/screenshot-390.png`: "Make your workshop account", a robot bubble "Pick a made-up nickname, never your real name. The class code is on the board." | **STUCK:** there is no class code at home (`js/app.js:159`, `api.js:157`). The only way out is the logo or the footer. |
| A3 | Scroll | The topic chips auto-scroll sideways in a dark strip (`current/home/screenshot-390.png` y≈770-835). The round Ask Sparky pill covers the end of a chip (y≈780-830). | **BORED:** a moving list of 15 topic words that all link to the same page (`js/site.js:88`). |
| A4 | Keep scrolling | "Try it. This is real Python." A list of four programs, then a dark editor with Run (`current/home/screenshot-390.png` y≈880-1800). Lines are cut at the right edge (y≈1290-1500). | **BORED:** a parent on a phone is not going to run `codename.py`. It is about 900 px of scroll before any reassurance. |
| A5 | Keep scrolling | "Six weeks, six projects": three cards with code snippets and an email mock (y≈1900-3190) | **CONFUSED:** "six projects" over three cards. The page never shows all six. |
| A6 | Tap the "Week 5 Spot the Phish" card | It goes to `learn.html#path`. That page opens on the **Week 1** tab (`js/site.js:122,203`; `current/learn/screenshot-390.png` y≈3120-3700). | **CONFUSED:** they tapped Week 5 and got Week 1. |
| A7 | Back, scroll to "What is SparkWrist Workshops?" | At about y≈3300 of 7922 on the phone (y≈2380 of 6083 at 1440): "our FBLA Event Planning project. High schoolers teach 6th to 8th graders..." Then a screen recording in a fake browser frame. | **TRUST:** the first plain explanation is 40% of the way down. It says "high schoolers teach" before any adult is named. |
| A8 | Scroll to "Who runs it" | Three **robot heads** for Gagan Aduri, Krishay Kondapalli and Woody Liu. Under them: "Supervised by Mr. Mosely, our FBLA adviser, and a computer science teacher." (`current/home/screenshot-390.png` y≈5330-6230; `js/content.js:108,341-345`) | **TRUST:** real people hidden behind cartoons. One supervising adult is unnamed (CONTEXT: Mr. Rayvan Watson), and the other has no first name (Mr. Thomas Mosely). |
| A9 | Open the menu and tap "Parents" | `current/parents/screenshot-390.png`:<br>• a blue header with drifting pills;<br>• "Safety and supervision" with four check-circle bullets (y≈390-880);<br>• a blue "Fill out the permission slip" button (y≈915-960);<br>• "Questions? Email us at <personal Gmail>";<br>• then "When and where" (y≈1090). | **TRUST (good):** the four safety bullets are the best reassurance on the site: always supervised, walked to the car, listed adults only, nicknames.<br>**CONFUSED:** is the permission slip the sign-up? It opens a Google Form in a new tab (`js/site.js:270-272`). A parent can fill it in, close the tab and think they are done.<br>**TRUST:** the contact is a personal Gmail address (`js/content.js:25`). |
| A10 | Read "When and where" | "When: After school. Drop-off is at 2:55 PM." "Where: A classroom at Bridgeland High School." "How long: 55 minutes per session." "Supervision: Mr. Mosely, our FBLA adviser, and a computer science teacher." (y≈1080-1435) | **STUCK:** which day of the week, which dates, what time is pick-up? None of it is on the site (`js/content.js:33,104-109`). The only way to find out is to email. |
| A11 | Read the FAQ | "Questions parents ask": nine closed accordion rows (y≈1820-2400) | **BORED:** nine taps to read nine one-line answers. "How long is each session?" repeats the card above. "Is it safe?" repeats the bullets. |
| A12 | Tap "Sign up" (menu or banner) | `current/order/screenshot-390.png`:<br>• "Back to the workshops page";<br>• "Sign up for the workshops";<br>• fields: Parent or guardian name, Student's first name ("More than one student? Add all their first names."), Grade, Parent email ("We only use this to send workshop reminders."), Number of students attending (− 1 +);<br>• a blue Sign up button. Below it is a "Your sign-up ... Free" box. | **TRUST** (minor): the Parents page said "We never ask for a real name, email or birthday" (`js/content.js:334`). This form asks for the student's first name and an email (`js/order.js:17,23`). The bullet does open with "Student accounts use a made-up nickname…", but the "never ask" sentence is absolute, and at 390 the Ask Sparky pill sits on it (`current/parents/screenshot-390.png` y≈780-830).<br>**CONFUSED:** two ways to enter siblings (names in one box plus a stepper).<br>**CONFUSED:** a checkout-style summary with "Free" in a price slot.<br>**CONFUSED:** no mention of the permission slip and no date. |
| A13 | Fill in and tap "Sign up" | `current/order-submitted/screenshot-390.png`:<br>• "You're in, Demo!";<br>• "1 student signed up: Sam (7th grade)";<br>• a green box "Bring your food items on the first day to get your wristband";<br>• "What's next" (four bullets);<br>• "Questions? <email>" as plain text;<br>• "Back to the workshops page". | **TRUST:** "First workshop: After school. Drop-off is at 2:55 PM. at A classroom at Bridgeland High School" is a broken sentence with no date (`js/order.js:90`).<br>**TRUST:** no confirmation email ever arrives. The server only stores the row (`api.js:356-363`). If they close the tab, they have no record.<br>**CONFUSED:** bullet 2, "Fill out the permission slip", is a second form somewhere else. Easy to skip.<br>**TRUST:** the page is stock Bootstrap (plain card, green `alert-success`) and looks like a different site. |
| A14 | (any time) Tap the yellow Ask Sparky pill | "Hi, I'm Sparky! I help with tech trouble and with this week's lesson." Quick chips: "I can't log in", "My code has an error"... (`js/content.js:129-131`) | **CONFUSED:** the only help on the site is a student homework bot. There is no parent help and no "contact a person" button. |

**What the parent still does not know when they leave:**

- the day and dates;
- the pick-up time;
- the computer science teacher's name;
- the leaders' faces;
- that the permission slip is a must;
- that the slogan's "Bring a can" really means 3 food items (`js/content.js:14` vs `:18`).

---

## B. A brand-new 6th grader makes an account, finishes Week 1 and turns in the project

**Who:** a 6th grader in the workshop room at Week 1, on a school Chromebook (about 1366-1440 wide). The leader has written the class code on the board. Phone (390) differences are noted.

**Can it be done?**

- **Yes.** Every step works, and the project can be turned in.
- **But "finishes Week 1" is unlikely in one session.** The Week 1 plan is 60 minutes for a 55-minute slot, and it skips the drill (`js/content.js:572-580,469`).
- The app does not count the week as finished without the drill (`js/app.js:14`).
- **Doing the project does not count toward "finished" at all.**

| Step | What they do | What they see | Moment |
| --- | --- | --- | --- |
| B1 | Type sparkwrist.xyz | `current/home/screenshot-1440.png` y=0-900: the hero with a yellow "Sign up" and a white "Workshop log in" | **CONFUSED:** the brightest button, "Sign up", is the **parent** form (`index.html:58`). A kid who taps it gets "Parent or guardian name" (`current/order/screenshot-1440.png`). The right link is the small underlined "New here? Make your account" (y≈708). |
| B2 | Tap "Make your account" | `current/app-signup/screenshot-1440.png`:<br>• a robot bubble;<br>• "Make your workshop account";<br>• an "I'm a student / I'm a leader" switch;<br>• fields: Pick a nickname, Grade, Wristband number (optional), Class code, Password. | **CONFUSED:** "Wristband number (optional, it's printed on your band)". The bands may not have numbers (the wristband phrase is still a placeholder, `js/content.js:20`), and they are handed out the same day.<br>**CONFUSED:** the leader switch is one click away. |
| B3 | Fill in and tap "Make my account" | If the nickname is taken: "Someone already has that nickname. Add a number to make it yours." appears **under the password field**, at the bottom (`api.js:163`, `js/app.js:166`). If the password is 7 characters, a different message appears next try (`api.js:160`). | **CONFUSED:** errors arrive one at a time with no field highlighted. There is no show-password toggle.<br>**STUCK** (at home or if absent): no class code (`api.js:157`). Absent at Week 1 means no account until Week 2. |
| B4 | Account made | `current/student-home-new/screenshot-1440.png`:<br>• "Welcome, Nova7";<br>• "Level 1 · Rookie · 0 XP" with an empty bar;<br>• "200 more XP to reach Explorer";<br>• a navy "Start: Week 1 step by step";<br>• a robot bubble "Hi, I'm Sparky! Press Start, and ask me if you get stuck." | **(good)** One obvious next action.<br>**BORED / discouraging** below the fold: an 840 px island map, then "0 of 6 weeks finished", then 12 skill cards at "0 of 12 skills learned", then six "Not turned in" chips (y≈500-2530).<br>**CONFUSED:** Week 4's island is the same "done" yellow as Week 1 (`js/ui.js:145,204`). |
| B5 | Tap "Start" | `current/week-1-lesson/screenshot-1440.png`:<br>• a blue header "Hello, Python";<br>• "0 of 5 tasks done · about 60 minutes";<br>• task 1 "Step by step" open at "Step 1 of 11: Warm-up: the human computer", with two to-dos: "Tell your leader, one step at a time, how to draw a smiley face." | Fine in the room. At home it is a dead step (**BORED**). |
| B6 | "Next step" twice | `current/week-1-lesson-code/screenshot-1440.png`: "Step 3 of 11: Your first line". An editor with three `print` lines, **Run**, and output "Hello, world! / I am learning Python / 5". Then "Now break it on purpose: delete one quote mark and run." | **(good)** This is the best teaching moment. On error, the red box gives a plain hint plus the real `SyntaxError` (`js/pyrun.js:97-98`). |
| B7 | Steps 4-7 | Variables, `input()` (type the answer in a box under the output), text vs numbers, "Why a codename?" (not captured; same layout) | **BORED:** step 7 is text only, no code (`js/content.js:443-446`). |
| B8 | Step 8 "Code lab": tap "Open the Code lab task" | It jumps to task 2 (`js/app.js:391`) | **CONFUSED:**<br>• Step by step stays "To do" forever unless they come back and reach step 11 (`js/app.js:309`; `current/week-1-codelab-error/screenshot-1440.png` y≈480);<br>• lesson steps 8-11 run Code lab, Project, Drill, Quiz, but the task list runs Code lab, Drill, Quiz, Project (`js/content.js:448-477` vs `js/app.js:8`). |
| B9 | Code lab, challenge 1 "Fix the bugs": tap Run | `current/week-1-codelab-error/screenshot-1440.png`: a red box "Something to fix. Python couldn't read your code on line 2..." and `SyntaxError: bad input on line 2` (y≈1265-1365) | **(good)** A clear, actionable error. |
| B10 | Tap "Check my code" before fixing | Three rows, each with a white box holding a dash: "Runs with no errors / Prints red wolf / Prints Codename ready". A pink bar: "Not yet. Press Run to see what your code does, fix it, then check again." (y≈1500-1680) | **CONFUSED:** a dash looks like "not checked yet", not "failed". There is no expected vs actual output, so the kid can't see what "Prints red wolf" compared against. |
| B11 | Fix three bugs, check again | `current/week-1-codelab-pass/screenshot-1440.png`: three green ticks, "Challenge passed. On to the next one.", "Next challenge" | **(good)** |
| B12 | Challenges 2 and 3 (not captured; same layout) | "Ask and answer", then "How many PINs?" (needs `int()`; checks run the code with 4 and with 6, `js/content.js:518-522`) | **CONFUSED** (for the leader helping): the intro reads "use an answer, fix three bugs, and do math", which is not the tab order (`js/content.js:480`). The leader's tip says the bugs are in "Challenge 2" (`js/content.js:453`). |
| B13 | "Next: Drill" | `current/week-1-drill/screenshot-1440.png`: "Get 8 right to finish". Eight dashed dots. A question card with three answers and keys 1-2-3. | **CONFUSED:** hovering an answer paints it the same yellow as "done" (`css/style.css:623`).<br>**BORED:** at least 8 questions, and missed ones return. The leader script says to skip the drill in class (`js/content.js:469`), but the week can't be finished without it. |
| B14 | Answer one wrong | `current/week-1-drill-feedback/screenshot-1440.png`: the picked answer in pink, the right one in green, "Not quite. No quotes, so Python looks inside the variable called name. This kind of question will come back..." and "Next question" | **(good)** The explanation is short and specific. |
| B15 | Quiz: answer 3, tap "Check my answers" | `current/week-1-quiz-result/screenshot-1440.png`: green and pink rows, a "why" under each, "2 of 3 right. You passed! Finish the code lab too to finish this week." | **CONFUSED:** if they skipped the drill, the message never mentions it (`js/app.js:522` vs `:14`).<br>**BORED:** the right answers are shown at once, so a retake is just clicking the green one. |
| B16 | Project: read it | `current/week-1-project/screenshot-1440.png`:<br>• "Not turned in yet.";<br>• "What to build" (5 numbered steps);<br>• a collapsed "Finished early? Stretch goals";<br>• a starter editor with **4** numbered comments;<br>• "Check my code";<br>• a "Note to your leader" box;<br>• "Turn in". | **CONFUSED:**<br>• step 1 says "Ask at least 2 questions", while the starter's "# 1." means "ask one more", and the check and rubric say "at least 3 questions" (`js/content.js:535,547,558,565`);<br>• the numbers in the list and the numbers in the code don't match. |
| B17 | Write the code, Run, type the answers | Output "Welcome, agent Blue Fox 42!" (`current/week-1-project-turned-in/screenshot-1440.png` y≈1810-1965) | **(good)** |
| B18 | "Check my code" | Four green ticks and "All checks passed. Nice work." (y≈2110-2280) | **(good)** |
| B19 | Type a short note ("done") and tap "Turn in" | "Write a short note first: what does your program do, and what was hard?" (`js/app.js:589`, at least 10 characters) | Fine. Clear. |
| B20 | Write a real note and tap "Turn in" | The status box becomes "Turned in Dec 19. A leader will grade it soon...". The button becomes "Turn in again". A "+40 XP" toast lands on top of the note box (y≈2510-2560). | **CONFUSED:** the task header still shows "5", and the week bar and "tasks done" don't change until a reload (`js/app.js:595-598` never re-renders the header; y≈780-815).<br>**(can be done)** The project is turned in. |
| B21 | Back to "My map" | `current/student-home/screenshot-1440.png`: "Welcome back, Nova7 · 80 XP". Map label "Week 1 · You are here · 2 of 5 tasks" (y≈795-870). "My six weeks: 0 of 6 weeks finished" (y≈1400-1520).<br>Two caveats about this capture: (1) it was taken after the grade, so the Week 1 project card reads "Graded: 3 of 4" (y≈2366); before grading the same chip reads "Turned in" (`js/app.js:267`, not captured). (2) The captured student passed only challenge 1 of the code lab, so the count is 2 of 5 (quiz and project; `current/leader-hub-kid/screenshot-1440.png` y≈380-420). In the journey as told here, with all three challenges passed, it would read 3 of 5. | **CONFUSED / BORED:** after a full session (lesson, code lab, quiz, project) the week is still **not finished**. The flag needs code lab plus drill plus quiz (`js/app.js:14`). The project, the thing the program is sold on, does not count. |
| B22 | Next week: the grade arrives | On the dashboard, the Week 1 project card changes to "Graded: 3 of 4" at y≈2366, the only sign (`js/app.js:256-258`). In the project task: "Graded. You scored 3 out of 4, graded by Demo Leader", the rubric with one dash, "Feedback: Great job joining the number with str(). Next, try .upper()..." (`current/week-1-project-graded/screenshot-1440.png` y≈990-1260) | **CONFUSED / TRUST:** the lost point is rubric line 4, "The codename uses the answers, **and** the note explains what the program does" (`js/content.js:567`). Two things share one box. The automatic check for the first half passed, and the feedback mentions neither. The kid can't tell what to fix. |
| B23 | Log out on the shared Chromebook | The header has no visible Log out. It is white text on a white header (`css/style.css:122` vs `:1052`; `current/student-home/screenshot-1440.png` right of "Nova7"). The visible Log out is only under the avatar, on "My account" (`current/student-account/screenshot-1440.png` y≈885-935). | **STUCK / TRUST:** most kids will just close the lid. The next kid on that laptop opens the site logged in as them. The home page even greets them by name: "Hi, Nova7! You're logged in on this laptop." (`js/site.js:81`). |

**Phone differences (390)**

- The app header wraps to four rows (logo, two rows of links, the name chip), 186 px tall (`current/student-home-new/screenshot-390.png` y=0-186).
- Every editor cuts long lines (`current/week-1-codelab-error/screenshot-390.png` y≈1500-1640).
- The Week 5 inbox overflows the screen by 5 px (`current/week-5-inbox/screenshot-390.png` is 395 px wide).
- Ask Sparky covers the right edge of content in the first screen.

---

## C. A leader logs in, sees who is behind, grades a project and writes feedback

**Who:** a workshop leader (Demo Leader, not admin). Laptop at home the evening after Week 1. Phone notes at the end.

**Can it be done?**

- **Grading and feedback: yes** (C6-C9).
- **"Sees who is behind": only one student at a time.** No screen lists who is behind or on what (C3-C4).

| Step | What they do | What they see | Moment |
| --- | --- | --- | --- |
| C1 | Go to sparkwrist.xyz, tap "Log in" | `current/app-login/screenshot-1440.png`: the robot bubble "Welcome back! Type your nickname and password." and "Workshop log in". Fields: **Nickname**, Password. | **CONFUSED** (minor): leaders signed up with "Your first name" (`js/app.js:151`). The login asks for a "Nickname" (`js/app.js:119`). |
| C2 | Log in | They land on `current/leader-hub/screenshot-1440.png`:<br>• "Leader hub";<br>• folder tabs (Run sheets, Grade projects, Class, Parent sign-ups);<br>• Week 1 to 6 pills;<br>• the Week 1 run sheet (4501 px long);<br>• a "Session log" form on the right. | **CONFUSED:** no overview. Nothing says "1 project waiting" or "who hasn't finished Week 1". The default is always Week 1, because no start date is set (`js/hub.js:22`, `js/ui.js:213`).<br>**CONFUSED:** two nav rows with different words for the same places ("Grade" vs "Grade projects", `js/app.js:94` vs `js/hub.js:17`). |
| C3 | Tap "Class" to see who is behind | `current/leader-hub-class/screenshot-1440.png`:<br>• a full-width yellow "Class code" card (masked in the capture);<br>• "Leaders: Demo Leader";<br>• week pills (these pick the **attendance** week);<br>• "Students (1) · 0 here for Week 1";<br>• a table: Here ☐, Nickname, Grade, Band, W1-W6, Skills, Inbox, Reset password. Nova7's W1 is a dashed circle plus a "3/4" link. | **STUCK** (for the question asked):<br>• each week is one dot for "week finished" (code lab, drill and quiz);<br>• Nova7 did the quiz and the project, but has the same dashed dot as a student who did nothing;<br>• no current task, no last active, no "stuck" flag, no sort, no filter (`js/hub.js:233-241`).<br>**CONFUSED:** the week pills here mean attendance, but look like the run sheet's week pills. |
| C4 | Tap "Nova7" | `current/leader-hub-kid/screenshot-1440.png`: "7th grade · 0 of 6 weeks done · 0 of 12 skills learned · Level 1 (Rookie), 80 XP". "Weeks and projects": per-task dots. Week 1 shows Step by step ◌, Code lab ◌, Drill ◌, Quiz ●, Project ●, "3 of 4". Then a 12-row skills table and the printable skills card. | **(works)** Now they know: lesson, code lab and drill are missing.<br>**BORED:** this takes one click per student. With 25 students, 25 visits. "Needs help with..." shows only here, and only after 3+ drill tries under 60% (`js/hub.js:273,278`).<br>**CONFUSED:** the skills appear twice on this page (table at y≈785-1500, card at y≈1520-2455). |
| C5 | Tap "Grade" | `current/leader-hub-grade/screenshot-1440.png`: "1 project waiting for a grade · 1 turned in so far". All weeks / Week 1-6 pills. A table row: Nova7 · 7th grade | Week 1: Codename generator | Dec 19 | 4/4 | "Needs grading" | **Grade** | **(good)** A real queue.<br>**CONFUSED:** the subtitle says "Newest work that needs a grade is at the top", but the code puts the oldest first (`js/hub.js:108` vs `:116`). |
| C6 | Tap "Grade" | `current/leader-grade-project/screenshot-1440.png`:<br>• "← All projects";<br>• "Nova7: Codename generator";<br>• "Week 1 · 7th grade · turned in Dec 19 · Needs grading";<br>• left: the code in a read-only editor with Run, "Run the automatic checks", four ticks, "Student's note", a collapsed "Answer key";<br>• right: a Rubric panel with 4 checkboxes, a score, a feedback box, "Save grade" and "Send back to fix". | **CONFUSED:** line 1 of the code is cut at "...secret agen" (`js/pyrun.js:126` `wrap="off"`; y≈365). |
| C7 | Tap "Run" to try the program | The console asks "Favorite color?" and the leader types the answers (y≈765-905) | Works. To try several inputs they must re-run and re-type each time. |
| C8 | Tick the rubric | Four unticked boxes (`js/hub.js:168`). Lines 1-3 match checks that already passed ("Runs with no errors", "Asks at least 3 questions", "Uses int()"). Line 4: "The codename uses the answers, **and** the note explains what the program does." | **BORED:** re-ticking what the computer already verified.<br>**CONFUSED:** line 4 is two criteria in one box (`js/content.js:567`). A partial pass has no way to be recorded except free text. |
| C9 | Write feedback | Textarea: "Feedback for the student — One thing they did well, and one thing to try next." (y≈1030-1230) | **(good)** The hint is right.<br>**BORED:** no reusable snippets per rubric line, and no way to point at a line of code. Every comment is typed from scratch, for every project, every week. |
| C10 | Tap "Save grade" | `current/leader-grade-saved/screenshot-1440.png`: a green line **at the bottom of the form** reads "Grade saved. That was the last one. Back to all projects" (y≈1255-1300). The header chip **still says "Needs grading"** (y≈246). Both buttons stay active. | **CONFUSED:** did it save? The status at the top contradicts the message at the bottom (`js/hub.js:155` is never re-rendered after `:198-201`). On a 900 px laptop screen the message is below the fold.<br>**(can be done)** The grade and feedback are saved. The student sees them next time the dashboard loads (`js/app.js:256-258`). |
| C11 | (optional) "Send back to fix" | It needs a comment of at least 5 characters (`js/hub.js:196`). The student's card then says "Sent back: fix and turn in again" (`js/app.js:265`). | Not captured. The flow exists. |

**Phone differences (390), for a leader checking in class**

- **Seven rows of chrome come before content**: three header rows, two rows of hub tabs and two rows of week pills (`current/leader-hub/screenshot-390.png` y≈0-585).
- **The Class table shows only up to W1, and the rest scrolls sideways** with no hint (`current/leader-hub-class/screenshot-390.png` y≈1050-1140). "Who is behind" is even harder on a phone.
- **The grading view stacks code, checks, note and rubric into 3426 px.** Every code line is cut (`current/leader-grade-project/screenshot-390.png` y≈500-830).

---

## D. Count of moments

| Journey | CONFUSED | STUCK | BORED | TRUST |
| --- | --- | --- | --- | --- |
| A. Parent signs up | 9 (A2, A5, A6, A9, A12 ×3, A13, A14) | 2 (A2a, A10) | 3 (A3, A4, A11) | 8 (A1, A7, A8, A9 contact, A12, A13 ×3) |
| B. Student, Week 1 | 14 (B1, B2 ×2, B3, B4, B8, B10, B12, B13, B15, B16, B20, B21, B22) | 2 (B3 at home, B23) | 6 (B4, B5 at home, B7, B13, B15, B21) | 2 (B22, B23) |
| C. Leader grades | 9 (C1, C2 ×2, C3, C4, C5, C6, C8, C10) | 1 (C3) | 3 (C4, C8, C9) | 0 |

(The counts are approximate. Some moments carry two labels.)

The facts that differ from CONTEXT (the CS teacher never named, no day or dates, 55 vs 60 minutes, "a can" vs 3 items, and the rest) are listed in `design/site-audit.md` §5.
