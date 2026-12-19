# SparkWrist site audit (before the redesign)

Written 2026-12-19 from the captures in `design/current/` and the code as it stands at commit `aaa6c20`. Nothing in the site was changed.

**Review pass (2026-12-19).** About 45 of the `file:line` citations and 20 of the screenshot claims were re-opened. They held, except for the corrections now made in place: §1.2 header rows, §2.1 the school in the banner and the sign-up link count, §2.2 tab rows, §2.4 the safety bullet, and §5 rows 15-16. The site code is unchanged between `aaa6c20` and the current `HEAD` (`7aaf45b`); only `deck/` changed, so every citation still points at the right line.

**How to read the citations**

- Screenshots are relative to `design/`. For example, `current/home/screenshot-1440.png`. A `y≈` number is the pixel row in that full-page image.
- Code is relative to the repo root, as `file:line`.
- The fixed "Ask Sparky" pill sits at a meaningless height in full-page shots. Any claim about it uses only the first 900 px (1440) or 844 px (390) of a capture.
- **For** names the audience: parent, student, leader.

---

## 0. The verdict in ten lines

1. **The site looks like a template, not like a school program or a learning tool.** Every public page uses the same parts: a saturated blue band, flat island art in thick navy outlines, a waving robot mascot, a slogan, a wave and the robot again. That is the look of a generated kids' edtech landing page (`js/ui.js:173-209`, `js/site.js:38-52`, `css/public.css:52-56,170-200`).
2. **The home page answers "what" and never answers "when", "who exactly" or "is this safe" above the fold.** There is no weekday, no date and no pick-up time anywhere on the site (`js/content.js:33,104-109`), although the owner's FBLA deck states the weekdays, room and pick-up time (§5 row 16). The three leaders appear as random robot avatars (`js/content.js:340-346`).
3. **Parents and students share one front door, and the buttons send each to the other's form.** The yellow hero "Sign up" is the parent form. "Workshop log in" comes first, and the student account link is a small underlined line (`index.html:57-60`).
4. **The student dashboard shows the same six weeks three times** (island map, "My six weeks" list, "My projects"), then 12 skill cards. It is 3025 px tall at 1440 and about 6000 px at 390 (`js/app.js:220-255`).
5. **The island colours mean nothing.** Weeks 1 and 4 are yellow because of their index (`js/ui.js:145,204`), while yellow also means "done" on labels and stamps (`css/style.css:355,669`).
6. **"Week finished" does not include the project**, so the flag, the 6-week count and the certificate never depend on the work the whole site is sold on ("six weeks, six projects"). It needs code lab, drill and quiz only (`js/app.js:14,606`).
7. **One page lists the same five tasks in three different orders**: accordion, lesson steps 8-11 and the run sheet plan (`js/app.js:8`, `js/content.js:448-477,572-580`).
8. **Leaders cannot see who is behind without opening every student.** The Class table shows only "week finished" dots and project scores (`js/hub.js:233-241`).
9. **Several screens are visibly broken in small ways**:
   - the app's "Log out" button is white on white (`css/style.css:122` vs `1052`);
   - teach mode's "Students: go to step 1 of 11" label is a cramped box (`css/style.css:549,656,1428`);
   - the sign-up success page says "Drop-off is at 2:55 PM. at A classroom" (`js/order.js:90`);
   - the grading header still says "Needs grading" after saving (`js/hub.js:155,200`).
10. **The stylesheets are layers of earlier redesigns stacked on each other**:
    - `css/style.css` is 1436 lines, with whole blocks headed "Layout pass", "Restyle the kept parts in the flat look" and "No tags";
    - `.stamp` is defined twice (`:593`, `:667`);
    - dead rules for a robot grid, turtle, code blocks, an order grid, hero facts and the old team "lanyard" badges remain (`:424-474,508-519,1074-1076,1116-1117`);
    - home-page rules leak into the app (for example `.sec-head` at `:1232`, see §3.1);
    - `css/public.css` copies half of it again (`:7-255`).

---

## 1. Cross-cutting problems (apply to many screens)

### 1.1 Visual language: what reads as AI-made or generic

- **Flat "isometric" islands with a 3 px navy outline and a lighter ring of "shallow water".** They are drawn in code (`js/ui.js:125-209`). They fill:
  - the home hero (`current/home/screenshot-1440.png` y≈150-760);
  - the corner of every sub-page header (`current/learn/screenshot-1440.png` y≈170-310; `js/site.js:46-47`);
  - the whole student map (`current/student-home-new/screenshot-1440.png` y≈500-1340).
  
  None of it carries information.
- **A mascot robot in at least nine places**:
  - home hero;
  - the end-of-page wave (`js/site.js:52`) on four public pages;
  - the "Meet Sparky" band (`learn.html:92`);
  - the login card (`js/app.js:114`) and the sign-up card;
  - the dashboard welcome (`js/app.js:229`);
  - the map's "You are here" island (`js/ui.js:207`);
  - the chat pill (`js/sparky.js:32`);
  - the chat header.
  
  It waves, blinks and pulses forever (`css/style.css:846-850`).
- **Speech bubbles from the robot that say what the page already says**:
  - "Welcome back! Type your nickname and password." sits above a form titled "Workshop log in" (`current/app-login/screenshot-1440.png` y≈130);
  - "Hi, I'm Sparky! Press Start" sits beside a button labelled Start (`current/student-home-new/screenshot-1440.png` y≈185).
- **Perpetual motion with no purpose**:
  - hero islands bob (`css/public.css:53-56`);
  - pill-shaped "waves" drift across every sub-page header (`css/public.css:176-178`);
  - the topic chip strip auto-scrolls (`js/site.js:89-90`);
  - the closing robot bobs (`css/public.css:196`);
  - **every island on the student map bobs**: `.isle` has `animation: bob 7s infinite` (`css/style.css:1079`);
  - every app screen fades up on load (`css/style.css:838`).
- **Stock parts with no connection to the program**:
  - a LottieFiles animation of an adult man at a desk (`js/content.js:163-165`, `index.html:126`; `current/home/screenshot-1440.png` y≈3880-4140);
  - DiceBear "Bottts" robot heads standing in for the three real leaders (`js/content.js:341-345`; `current/home/screenshot-1440.png` y≈4500-4750).
- **The Bootstrap "features" pattern used as filler.** It is a 48 px icon square, a bold title and grey text, three across, and the CSS comment admits it (`css/public.css:315-319`). It appears in "What is SparkWrist" (`current/home/screenshot-1440.png` y≈3300-3420) and in "How it works" twice (home and food).
- **A fake browser window** (three grey dots plus "sparkwrist.xyz") frames the recording and the screenshots (`css/public.css:218-222`; `current/learn/screenshot-1440.png` y≈3070-3775). It is a marketing-template cliché, and it shrinks the real product to unreadable size (the screenshot nav text is about 8 px).
- **Soft cards everywhere, with no hierarchy between them.** The same rounded pale-blue (`--sky`) slab is used for:
  - tasks (`css/style.css:372`);
  - stamps (`:667`);
  - drill cards (`:645`);
  - "My six weeks" (`:1408`);
  - lesson to-dos (`:652`);
  - rubric rows (`:641`);
  - the student note (`:764`).
  
  A done task, an unstarted skill and a rubric line look the same.
- **Copy that sounds generated**:
  - "Python is a typed coding language used at places like NASA, Netflix and Instagram" (`js/content.js:380`). "Typed" is wrong-sounding to any parent who codes, because Python is the classic dynamically typed language;
  - "Errors are normal!";
  - "You've got this!";
  - "Every miss you fixed made your brain stronger." (`js/drills.js:190`);
  - "Nothing gets past you." (`js/activities.js:131`);
  - section titles in the form "X, Y" ("Six weeks, six projects", "Drill: make it stick").

### 1.2 Navigation and structure

- **Public nav**:
  - "What we teach, Food drive, Parents, Questions, Log in" plus a "Sign up" pill;
  - "Questions" is just `parents.html#faq` (`index.html:41`), a second link to the same page;
  - "Log in" silently becomes "My map" or "Leader hub" when someone is logged in on that laptop (`js/site.js:26`).
- **App nav is a different component from the public nav.** It is a custom `<nav>` with no menu button (`js/app.js:87-99`).
  - At 390 the student header wraps to four rows (logo; "My map, My skills, Playground"; "Certificate"; the Nova7 chip) and is 186 px tall before any content (`current/student-home-new/screenshot-390.png` y=0-186).
  - Leader pages then add two rows of hub tabs and two rows of week pills (`current/leader-hub/screenshot-390.png` y≈370-585).
- **"Log out" in the app header is invisible.**
  - `.nav-out` is `color: var(--white)` (`css/style.css:122`). That was written for the old blue header.
  - The header was later made white (`css/style.css:1052`).
  - The button is still there and clickable (measured at x=1259, y=24, 61×39 at 1440), but nobody can see it. In `current/student-home/screenshot-1440.png` there is nothing to the right of "Nova7".
- **Leaders get two navigations with different words for the same places.**
  - The top nav reads "Run sheets, Grade, Class, The 6 weeks, Playground".
  - The hub tabs read "Run sheets, Grade projects, Class, Parent sign-ups" (`js/hub.js:16-17`, `js/app.js:94`).
  - On the sign-ups page the top nav highlights "Class" (`js/app.js:94` regex `/^#\/hub\/(class|kid|signups)/`; `current/leader-hub-signups/screenshot-1440.png` y≈45).
- **The site footer, with the personal contact email, appears on every app screen.** That includes teach mode's projector view (`app.html:30-50`).
- **Deep links are dropped at login.** `learn.html`'s "Open the lesson" goes to `app.html#/week/1` (`js/site.js:206`). Login then always calls `go("#/")` (`js/app.js:134`).

### 1.3 Code editor (used on six screen types)

- **It works and it is honest.** It is real Python in a sandboxed iframe (`js/pyrun.js:15-28`). Errors show a plain-English hint plus the raw error (`js/pyrun.js:88-108`; `current/week-1-codelab-error/screenshot-1440.png` y≈1265-1350).
- **Long lines are cut off with no wrap and no visible scrollbar** (`js/pyrun.js:126` `wrap="off"`, `css/style.css:691` `white-space: pre`).
  - Grading at 1440: "...secret agen" (`current/leader-grade-project/screenshot-1440.png` y≈365).
  - At 390, every editor is cut (`current/week-1-codelab-error/screenshot-390.png` line 1; `current/leader-grade-project/screenshot-390.png` lines 1-12).
- **Two editors look different.** The home editor has a soft shadow and a thin border (`css/public.css:227`). The app editor has a 2.5 px navy outline (`css/style.css:679`). The `.py` rules are duplicated in both files (`css/public.css:82-116`, `css/style.css:677-709`).
- **The empty console shows "Press Run to see what your code does."** It is a CSS `::before` (`css/style.css:697`), so screen readers never get it.

### 1.4 Ask Sparky (on every page, public and app)

- The pill is fixed bottom-right on **every** page, including the parent sign-up form and the Parents page (`js/sparky.js:14-33`). Its greeting is student-only: "I help with tech trouble and with this week's lesson" (`js/content.js:129`). A parent who opens it gets homework help.
- **At 390 the round pill covers live content in the first screen**:
  - the end of "Two-step login" in the home strip (`current/home/screenshot-390.png` y≈780-830);
  - "We never ask for a real name" on Parents (`current/parents/screenshot-390.png` y≈780-830);
  - the Grade select on the sign-up form (`current/order/screenshot-390.png` y≈780-830).
- **At 1440 it overlaps the primary "Next" button in teach mode's first screen** (`current/leader-teach/screenshot-1440.png` y≈835-890; `current/leader-teach-script/screenshot-1440.png` y≈835-885).
- **What works**:
  - the privacy line under the input (`current/student-sparky-open/screenshot-1440.png` y≈835);
  - a local personal-info filter (`js/sparky.js:74-77`);
  - quick-question chips.

### 1.5 Facts and copy repeated in several places

- **"How it works" (six steps) is identical on home and food** (`index.html:119-133`, `food.html:70-83`, both filled from `js/content.js:305-312`).
- **The closing slogan band "Bring a can. Learn to code." with wave and robot ends four pages** (`index.html:173-179`, `learn.html`, `food.html:85`, `parents.html`). The slogan says **a can** while the rule is **3 food items** (`js/content.js:14` vs `:18`).

---

## 2. Public pages

### 2.1 Home `/`

`current/home/screenshot-1440.png` (6083 px tall), `current/home/screenshot-390.png` (7922 px), `current/home/page.md`, `index.html`

- **Purpose:** explain the program, earn trust and get a sign-up. Secondarily, a front door for students and leaders.
- **For:** parent first, then student. Leaders use it only to reach the login.

**What works**

- The dark top banner states the four facts that matter in one line: "Sign-ups are open. Free for 6th to 8th graders, after school at Bridgeland High School." (`index.html:25`; y≈18).
- The hero sub-line has the whole deal in one sentence: 3 food items, a wristband, free, 6 weeks, grades and MESA Outreach (`js/content.js:22`; y≈515-580).
- A real, runnable Python editor with four week programs (`js/site.js:95-110`; y≈1040-1475). Proof you can press, on the first page. Keep it.
- The week cards show real code and its output instead of clip art (`js/site.js:113-124`; y≈1820-2165).

**What looks AI-made, generic or confusing**

- **Hero = a template.**
  - A centred three-sentence imperative headline ("Bring food. Get a wristband. Learn to code.", `js/content.js:154`).
  - A saturated blue field with two decorative island clusters (`js/site.js:76`, `js/ui.js:173-193`).
  - Floating pill "waves" and a robot.
  
  Nothing in the first 900 px shows a real person, a date or an adult's name. The school appears only as small text in the dark top banner (y≈18), not in the hero.
- **Button order is backwards for the main audience** (`index.html:57-60`):
  - the first, white button is "Workshop log in", for students and leaders;
  - the second, yellow button is "Sign up", the parent form;
  - the student sign-up is the underlined "New here? Make your account" at y≈708.
  
  A 6th grader who clicks the bright yellow "Sign up" lands on a form asking for "Parent or guardian name".
- **The topic strip (y≈860-940) is a moving marquee of 15 chips.**
  - Every chip links to the top of `learn.html` (`js/site.js:88`). Firecrawl found 10 distinct chip links, all to the same URL.
  - It is decoration styled as navigation. A code comment says its sizes are copied from coddy.tech's language bar (`css/public.css:286-287`).
- **"Six weeks, six projects" shows three cards (weeks 1, 3, 5), not six** (`js/content.js:223-230`).
  - Every card links to `learn.html#path` (`js/site.js:122`).
  - That page always opens on Week 1 (`js/site.js:203`). Clicking the "Week 5 Spot the Phish" card shows Week 1.
- **The explanation comes too late.** "What is SparkWrist Workshops?", the paragraph that actually explains the program, is the 4th section, about 2380 px down (y≈2380). A parent reads a code editor before they learn who runs this.
- **The recording sits in a fake browser frame** (y≈2535-3270). At 1440 the dashboard inside it renders at about 8 px nav text. The caption explains what you can't read.
- **"How it works"** (y≈3665-4140) is six icon rows beside a stock LottieFiles man at a desk (`js/content.js:163-165`). He is not a student, not a leader and not food.
- **"Who runs it"** (y≈4370-4750) shows Gagan, Krishay and Woody as three different robot heads (`js/content.js:341-345`). **TRUST:**
  - real people hidden behind cartoons on a page asking parents to hand over their child;
  - the computer science teacher is unnamed: "Mr. Mosely, our FBLA adviser, and a computer science teacher" (`js/content.js:108`; y≈4747).
- **"Where to start"** (y≈4985-5212) is three Bootstrap list-group cards with grey headers. It is a sitemap in the middle of the page and duplicates the nav and footer.
  - "See this week's lesson" goes to the public overview, not a lesson (`index.html:154`).
  - "What to bring" and "Where the food goes" are two links to the same URL (`index.html:164-165`).
- **The page links to the sign-up form 7 times**: banner, nav, hero, How it works, Where to start, closing band and footer (`index.html:26,43,58,125,158,176,195`). Six read "Sign up"; the one at `index.html:158` reads "Sign your student up".
- **At 390:**
  - the page is 7922 px;
  - the hero art becomes a single yellow island with the robot (`js/site.js:77`; y≈600-750);
  - the try-it editor cuts every line after about 38 characters (y≈1290-1500).

### 2.2 What we teach `/learn.html`

`current/learn/screenshot-1440.png` (5168 px), `current/learn/screenshot-390.png`, `learn.html`

- **Purpose:** the curriculum: Python topics, security topics, a per-week breakdown, what the app looks like, and Sparky.
- **For:** parent, curious student.

**What works**

- Two clear lists, Python and Cybersecurity, each with "Students make:" (`js/content.js:267-298`; y≈480-1150, y≈1220-1530).
- The cipher toy is a real interaction: type a word, drag the key, watch the tiles shift (`js/site.js:167-180`; y≈1340-1720).
- The per-week tab panel uses a plain definition list ("Students learn / What we do / Take home / Skills", `js/site.js:193-201`; y≈2250-2510). That is the most honest content block on the public site.

**What looks AI-made, generic or confusing**

- **The header band**: blue, drifting pills, and a floating island with a bug icon in the top-left corner (`js/site.js:38-49`; y≈105-390). It holds a 2-line headline and decorates 285 px.
- **The second copy of the home editor** (`js/site.js:163-165`; y≈600-1020) runs the same `codename.py`.
- **"First session date coming soon. Up first: Week 1"**, then "Open the lesson" (`js/site.js:205-206`; y≈2150). **STUCK** for anyone logged out: the link goes to the login form, which then drops the deep link (§1.2).
- **"Week 6: Showcase Day" is a solid blue card under the tab panel** (`learn.html:68`; y≈2530-2640). It looks like a second, selected tab.
- **"Students log in and learn by doing"** (y≈2900-3775) shows three tabbed screenshots in the fake browser frame.
  - The first is the island map, captioned "Each week is an island. Students earn XP, level up from Rookie to Spark Legend, and plant a flag on every island they finish" (`js/content.js:251`).
  - That is game vocabulary sold to parents.
- **"Meet Sparky" is a full-width yellow band with a 210 px robot** (`js/site.js:225-233`; y≈3880-4380). It markets a chatbot to the parent audience.
  - Its chip buttons ("What's a variable?") open the chat and answer homework questions on a public page.
- **At 390:**
  - the week tab row wraps to four lines ("1, 2 / 3 / 4 / 5, 6"; `current/learn/screenshot-390.png` y≈3200-3400);
  - the "Students log in" screenshot is unreadable (y≈4510-4880).

### 2.3 Food drive `/food.html`

`current/food/screenshot-1440.png` (2011 px), `current/food/screenshot-390.png`, `food.html`

- **Purpose:** what to bring, where it goes, and how the wristband works.
- **For:** parent.

**What works**

- A plain "What to bring" list and "Please don't bring" (`js/site.js:252-254`; y≈500-715).

**What looks AI-made, generic or confusing**

- **"Items collected" is an empty stat card.**
  - It reads "Counting starts at the first workshop. We count what comes in and update this after each workshop." (`js/site.js:246-250`; y≈470-740).
  - It reads `S.food.collected`, which is hard-coded `null` in `js/content.js:321`.
  - The leader session log does record food items per week (`js/hub.js:92`), but **the public counter never reads it**. The promise on the page can't come true without a code edit. **TRUST.**
- **The list items have hollow square icons** (`js/site.js:252` `icon("square")`). They look like checkboxes you can tick, and they do nothing. The same happens on Parents "What students bring". **CONFUSED.**
- **MESA Outreach is named only in the header line.** There is no link, no address and no "what they do" (y≈265).
- **"How it works" repeats the home section word for word** (y≈950-1140). On a page about food, four of its six steps are about coding.
- **The wristband is explained only as "It gets them into all 6 weeks."** Nobody says what it looks like, whether it is numbered (the student sign-up asks for a "wristband number", `js/app.js:157`) or what happens if it is lost.

### 2.4 Parents `/parents.html`

`current/parents/screenshot-1440.png` (2739 px), `current/parents/screenshot-390.png`, `current/parents/page.md`, `parents.html`

- **Purpose:** safety, logistics and FAQ. The trust page.
- **For:** parent.

**What works**

- Four concrete safety statements: always supervised, walked out to the car, picked up only by listed adults, nicknames only (`js/content.js:330-335`; y≈530-800). This is the best trust content on the site, and it is buried on page 4.
- The permission slip is a real link (`js/site.js:270-272`; y≈855).

**What looks AI-made, generic or confusing**

- **"When and where" has no day of the week, no dates and no pick-up time.**
  - "After school. Drop-off is at 2:55 PM." / "A classroom at Bridgeland High School" / "55 minutes per session" (`js/content.js:104-109`; y≈540-810).
  - A parent cannot put this on a calendar. **TRUST / STUCK.**
- **The supervision row names one adult and leaves the second anonymous**: "a computer science teacher" (y≈745-805).
- **One sentence of a safety bullet reads, on its own, as if it contradicts the form a parent is about to fill in.**
  - The bullet opens "Student accounts use a made-up nickname and a class code…", then says "We never ask for a real name, email or birthday" (`js/content.js:334`). So the bullet is scoped to student accounts, but the second sentence is absolute.
  - The Sign up form asks for "Student's first name" and "Parent email" (`js/order.js:17,23`). A parent who skims, or who reads the 390 screen where the Ask Sparky pill sits over that sentence (§1.4), meets "we never ask for a real name, email" and is then asked for both. **TRUST** (minor): say "Student accounts never ask for…" instead.
- **The contact is a personal Gmail address** (`js/content.js:25`), shown three times on this page alone (y≈910, 1856 and the footer). A school or project address would read as official.
- **The FAQ has nine accordion items, all closed** (`js/site.js:284-288`; y≈1340-1820). Parents must click nine times to read nine one-line answers. "How long is each session?" repeats the card above it.
- **The header band has the drifting pills and a floating padlock island** (y≈105-390).
- **At 390:**
  - the safety list comes first, then the When and where card, at y≈1050 of 3401;
  - the Ask Sparky pill covers the end of the privacy bullet (§1.4).

### 2.5 Sign up `/order.html` (form)

`current/order/screenshot-1440.png`, `current/order/screenshot-390.png`, `js/order.js:8-44`

- **Purpose:** collect a parent sign-up.
- **For:** parent.

**What works**

- Short form, clear labels, sensible helper text ("We only use this to send workshop reminders.", `js/order.js:25`).
- Errors name the missing fields together and focus the first one (`js/order.js:64-69`).

**What looks AI-made, generic or confusing**

- **It is laid out as an e-commerce checkout for a free thing.**
  - The file is still `order.html`.
  - The sidebar is titled "Your sign-up", with "1 student attending ... **Free**" in a price row (`js/order.js:37-43`; y≈195-575).
  - There is a quantity stepper with − and + (`js/order.js:26-32`; y≈760-805).
- **It asks for the number of students twice, two ways**: the "Student's first name" hint says "More than one student? Add all their first names." and there is a separate "Number of students attending" stepper (`js/order.js:19,26`). **CONFUSED.**
- **It says nothing about the permission slip**, which the success page then says is required. **CONFUSED.**
- **No date or day is shown before the parent commits.**
- **The nav "Sign up" pill is missing on this page** (`order.html:174-180`). Fine, but the dark banner above still says "Sign-ups are open. Sign up" and links to this same page (`order.html:24`).

### 2.6 Sign up, after submit `/order.html` (success state)

`current/order-submitted/screenshot-1440.png`, `current/order-submitted/screenshot-390.png`, `js/order.js:79-96`

- **Purpose:** confirm the sign-up and list next steps.
- **For:** parent.

**What works**

- "You're in, Demo!" and a numbered "What's next" list (y≈205-590).

**What looks AI-made, generic or confusing**

- **Stock Bootstrap.** It is a plain card and a green `alert-success` box (`js/order.js:84`; y≈290-350). It shares nothing with the rest of the site.
- **A broken sentence: "First workshop: After school. Drop-off is at 2:55 PM. at A classroom at Bridgeland High School"** (`js/order.js:90` glues `session.when` + " at " + `session.where`; y≈512). **TRUST.**
- **No date.** "First workshop" has no day.
- **The permission slip is a second form on Google Forms.** It is listed as one bullet among four (y≈486). Many parents will stop here thinking they are done. **CONFUSED.**
- **No confirmation email is ever sent.** The server only stores the row (`api.js:356-363`), and nothing in the codebase sends mail. A parent has no record except this page. **TRUST.**
- **"Questions? <email>" is plain text, not a link** (`js/order.js:93`; y≈628).

### 2.7 Workshop log in `app.html#/login`

`current/app-login/screenshot-1440.png`, `current/app-login/screenshot-390.png`, `js/app.js:111-137`

- **Purpose:** login for students and leaders.
- **For:** student, leader.

**What works**

- One form, two fields, one big button. "Forgot your password? Ask a leader." is honest for this audience (`js/app.js:126`).
- Error copy doesn't blame the user ("That name or password doesn't match. Check your spelling, or ask a leader for help.", `api.js:175`).

**What looks AI-made, generic or confusing**

- **The robot and speech bubble perch on top of the card** (`css/style.css:325-328`; y≈125-250). The bubble repeats the card title.
- **The field is labelled "Nickname" for both roles** (`js/app.js:119`). Leaders signed up with "Your first name" (`js/app.js:151`). **CONFUSED** for leaders.
- **The header nav shows only "Workshops home"** (`js/app.js:90`). There is no way back to Parents or Sign up except the footer.
- **The deep link is thrown away on success** (`js/app.js:134`).

### 2.8 Make your workshop account `app.html#/signup`

`current/app-signup/screenshot-1440.png`, `current/app-signup/screenshot-390.png`, `js/app.js:139-183`

- **Purpose:** student account creation.
- **For:** student, during Week 1 in the room.

**What works**

- The nickname hint gives examples and says why ("Make one up, like CodeFox or PixelTaco. Don't use your real name.", `js/app.js:152`).
- The password hint teaches the Week 4 idea ("Three random words stuck together work great", `js/app.js:164`).

**What looks AI-made, generic or confusing**

- **Five fields, one of them pointless on day one.** "Wristband number (optional, it's printed on your band)" (`js/app.js:157`). The wristband phrase is still a placeholder in `js/content.js:20`, so nobody knows whether bands carry numbers. **CONFUSED.**
- **The class code is "written on the board in the workshop room"** (`js/app.js:159`). The home hero invites anyone to "Make your account" (`index.html:60`). **STUCK** at home for any student, and for any parent who clicks it.
- **Errors come back one at a time from the server, at the bottom**:
  - wrong code (`api.js:157`);
  - nickname taken (`api.js:163`);
  - short password (`api.js:160`).
  
  The student fixes one, presses again and gets the next. There is no field-level marking (`js/app.js:166,181`).
- **No show-password toggle**, for 11-year-olds typing a three-word password.
- **The "I'm a student / I'm a leader" segmented switch sits right under the title** (y≈440-500). A 6th grader is one click from the leader form.

### 2.9 Leader sign up `app.html#/signup/leader`

`current/app-signup-leader/screenshot-1440.png`, `current/app-signup-leader/screenshot-390.png`

- **Purpose:** create a leader account with the leader code.
- **For:** leader.

**What works**

- Three fields. "Gagan, Krishay or Woody can give you this." names who to ask (`js/app.js:161`).

**What looks AI-made, generic or confusing**

- **The same robot bubble: "Hi, leader! You need the leader code."** (`current/app-signup-leader/screenshot-390.png` y≈145-210).
- **The page lives on the student front door.** Any student can open it from the login card's "Workshop leader? Leader sign up" (`js/app.js:124`).

---

## 3. Student screens (logged in as Nova7)

### 3.1 Dashboard, first visit `#/`

`current/student-home-new/screenshot-1440.png` (3025 px), `current/student-home-new/screenshot-390.png` (about 6000 px), `js/app.js:206-259`

- **Purpose:** where am I, and what do I do next.
- **For:** student.

**What works**

- **One primary action, and it is correct**: "Start: Week 1 step by step" (`js/app.js:227`; y≈335-390). Keep this pattern.
- XP, level and the bar are there (`js/app.js:224-226`).

**What looks AI-made, generic or confusing**

- **The yellow welcome block**: a 22 px radius, a robot with a speech bubble that restates the button ("Hi, I'm Sparky! Press Start, and ask me if you get stuck.", `js/app.js:219`; y≈125-420).
- **"My map" is a blue slab about 840 px tall holding six flat islands** (y≈500-1340). It is six links with "0 of 5 tasks". At 1440 the first screen shows the welcome block and the top of the islands only.
- **Island colours encode nothing.**
  - Week 1 and Week 4 are yellow, 2 and 5 white, 3 and 6 light blue, by index (`js/ui.js:145` `LANDS[color % 3]`, `:204` `color: n - 1`).
  - Yellow also means "done" for island labels (`css/style.css:355`) and "learned" for stamps (`:669`).
  - A new student sees Week 4 painted "done-yellow". **CONFUSED.**
- **Every island bobs up and down forever** (`css/style.css:1079`).
- **The same six weeks appear three times**:
  - the map (y≈500-1340);
  - "My six weeks" with a progress bar (y≈1380-1900, `js/app.js:234-241`);
  - "My projects" with six cards (y≈2180-2530, `js/app.js:251-254`).
- **"What I've learned" shows 12 skill cards** with "0 of 12 skills learned", 4 empty dots each, and the rule "Get 3 of 4 right to earn the stamp" (y≈1380-2120).
- **On day one** the student sees "0 XP", "0 of 6 weeks finished", "0 of 12 skills learned" and six "Not turned in" chips with dashed borders. **BORED / discouraging.**
- **"My map" and "My projects" headings are indented off the content grid, and "My map" is jammed against the yellow block** (y≈422-460 and y≈2217).
  - A home-page rule leaks into the app: `.sec-head { max-width: var(--wide); margin: 0 auto ... }` (`css/style.css:1232`).
  - It centres the heading row at 1040 px inside the 1200 px slab, about 80 px in.
  - It also wipes out the app's own 44 px top margin (`:344`).
- **The header's "Log out" is invisible** (§1.2).
- **At 390** the page is about 6000 px. The map becomes 2 columns of small islands with three-line labels (`current/student-home-new/screenshot-390.png` y≈810-1500).

### 3.2 Dashboard, returning `#/`

`current/student-home/screenshot-1440.png`

- **Purpose:** the same as 3.1, after Week 1 work and a graded project.

**What works**

- The button now reads "Keep going: Week 1 step by step" and resumes at step 3 (`js/app.js:190,227`; y≈335-390).
- The Week 1 project card shows "Graded: 3 of 4" in a green chip (y≈2366).

**What looks AI-made, generic or confusing**

- **The quiz and project are done, but "My six weeks" still says "0 of 6 weeks finished" and Week 1 is "up next"** (y≈1400-1520). The flag needs code lab, drill and quiz (`js/app.js:14`). The page says so in small print: "Finish a week's code lab, drill and quiz to plant your flag" (y≈447). **CONFUSED.**
- **"Next up: Step by step in Week 1."** The robot points back at the lesson even though the student has moved past it in the other tasks. The lesson is only marked done at step 11 (`js/app.js:309`).
- **The only sign of a new grade is the chip on a card about 2370 px down.** The nav has no badge and the top has no message (`js/app.js:256-258` refreshes silently).
- **One stamp ("Variables and types") gained a navy border and one red dot** (y≈1460-1580). Red reads as "failed" to a 6th grader on the first try.

### 3.3 Ask Sparky panel (overlay)

`current/student-sparky-open/screenshot-1440.png` (first 900 px), `current/student-sparky-open/screenshot-390.png`, `js/sparky.js`

- **Purpose:** help with tech trouble and lesson ideas, without giving answers.
- **For:** student (but it shows for everyone).

**What works**

- Canned answers for the common problems, which are instant and checked (`js/content.js:134-150`).
- The privacy line is always visible (y≈835-860). The input is focused on open.

**What looks AI-made, generic or confusing**

- **A 380×560 floating chat with a rounded header, an avatar, and grey-blue and navy bubbles.** It is the default support-widget look (y≈320-880).
- **It covers the right third of the dashboard**, including the map (y≈320-880). At 390 it covers the whole first screen (`current/student-sparky-open/screenshot-390.png` y≈270-830).
- **"I can't log in" is the first quick chip** (`js/content.js:131`), shown to someone who is logged in.

### 3.4 The 6 weeks `#/path`

`current/student-path/screenshot-1440.png`, `js/app.js:270-276`

- **Purpose:** the island map alone.
- **For:** leader (nav). Students have no link to it.

**What works:** nothing a student needs. It is reachable only by typing the URL.

**What looks AI-made, generic or confusing**

- "Each week is an island" (`js/app.js:273`). It is the map from 3.1, again.
- An empty `<div class="sec-head"><span></span></div>` adds 44 px of space (`js/app.js:274`).

### 3.5 Week page `#/week/1` (task 1 open)

`current/week-1/screenshot-1440.png`, `current/week-1/screenshot-390.png`, `js/app.js:279-382`

- **Purpose:** one week: five tasks, progress, and the week's skills.
- **For:** student, and leaders previewing.

**What works**

- A breadcrumb ("My map / Week 1 of 6"), a title, a one-line goal, a progress bar, and "2 of 5 tasks done" (y≈160-380).
- The five tasks are numbered, with Done or To do on the right (y≈1465-1782).

**What looks AI-made, generic or confusing**

- **The blue header block has a decorative navy "code window" illustration** with "Hi Fox" (`js/ui.js:62-70`; y≈185-360). It takes the right 40% of the header and explains nothing.
- **"about 60 minutes"** (`js/app.js:189,349`; y≈370). Sessions are 55 minutes (`js/content.js:107`).
- **The accordion keeps only one task open**, and opening another is a full route change and re-render that scrolls to the top (`js/app.js:105`).
- **Three orders for the same five things** (CONFUSED):
  - the accordion: Step by step, Code lab, Drill, Quiz, Project (`js/app.js:8`);
  - the lesson steps 8-11: Code lab, Project, Drill, Quiz (`js/content.js:448-477`);
  - the run sheet plan: code lab, project, quiz, with the drill skipped (`js/content.js:577-579`).
- **"Skills this week" restates two of the twelve stamp cards** (y≈1830-2027).
- **The done-task tick is a yellow circle** (`css/style.css:378`). Done reads the same as "highlighted".

### 3.6 Step-by-step lesson `#/week/1/lesson/1` and `/lesson/3`

`current/week-1-lesson/screenshot-1440.png`, `current/week-1-lesson-code/screenshot-1440.png`, `js/app.js:293-309,385-399`

- **Purpose:** the guided lesson, one step at a time, with runnable examples.
- **For:** student.

**What works**

- "Step 3 of 11" with a bar, a heading, a short paragraph, an editor that runs, then numbered "do this" items (`current/week-1-lesson-code/screenshot-1440.png` y≈550-1310).
- Breaking the code on purpose is in the instructions ("delete one quote mark and run. Read the error, then fix it.").

**What looks AI-made, generic or confusing**

- **Step 1 is a classroom-only activity**: "Tell your leader, one step at a time, how to draw a smiley face." (`js/content.js:391`; `current/week-1-lesson/screenshot-1440.png` y≈735-835). At home it is a dead step. **BORED.**
- **Steps 2 and 7 are text-only cards** with no code.
- **Steps 8-11 are not lessons.** They are "Open the X task" pointers (`js/app.js:391`).
- **The lesson counts as done only when the student reaches step 11** (`js/app.js:309`). A student who follows step 8's link to the code lab leaves Step by step "To do" forever (`current/week-1-codelab-error/screenshot-1440.png` y≈480 "To do").
- **"See all 11 steps"** is a collapsed `<details>` under the buttons (`current/week-1-lesson-code/screenshot-1440.png` y≈1445). The student cannot see where they are in the 11 steps without opening it.
- **The lesson column is about 830 px wide inside a 1200 px card**, leaving an empty right third (y≈550-1050).

### 3.7 Code lab, failing and passing `#/week/1/activity`

`current/week-1-codelab-error/screenshot-1440.png`, `current/week-1-codelab-pass/screenshot-1440.png`, `current/week-1-codelab-error/screenshot-390.png`, `js/activities.js:149-215`

- **Purpose:** three self-checking challenges.
- **For:** student.

**What works**

- **This is the best screen on the site.**
  - Challenge tabs.
  - A prompt that states the expected output.
  - The editor.
  - A red "Something to fix." box with a plain hint plus the raw `SyntaxError: bad input on line 2` (y≈1265-1365).
  - "Check my code" lists each check with a tick or a dash ("Runs with no errors / Prints red wolf / Prints Codename ready", y≈1500-1595).
  - Passing turns all three green and offers "Next challenge" (`current/week-1-codelab-pass/screenshot-1440.png` y≈1375-1545).
- "Show a hint" is opt-in (`js/activities.js:184-185`).

**What looks AI-made, generic or confusing**

- **Failing checks are a white box with a dash** (`css/style.css:718`), not a red cross. A dash reads as "not checked yet", not "failed". The standard to meet: list each test, with the failing one expanded to show expected vs actual output. Here there is no expected vs actual at all.
- **"Not yet. Press Run to see what your code does, fix it, then check again."** This note duplicates the dashes in a large pink bar (y≈1625-1680).
- **The intro and the leader tip disagree with the challenge order.**
  - The intro says "use an answer, fix three bugs, and do math" (`js/content.js:480`). The tabs are "1. Fix the bugs, 2. Ask and answer, 3. How many PINs?" (`js/content.js:483-511`).
  - The leader tip says "Challenge 2 has three bugs on purpose" (`js/content.js:453`). It is challenge 1. **CONFUSED** (leader).
- **"Next: Drill" sits at the bottom right while two challenges are unsolved** (y≈1735-1785). It is a ghost button, but it is a button.
- **At 390** the editor cuts line 1 at "Fi", and the hint box wraps to six lines (`current/week-1-codelab-error/screenshot-390.png` y≈1500-1640).

### 3.8 Drill and drill feedback `#/week/1/drill`

`current/week-1-drill/screenshot-1440.png`, `current/week-1-drill-feedback/screenshot-1440.png`, `js/drills.js`

- **Purpose:** spaced-repetition multiple choice. Eight right to finish.
- **For:** student.

**What works**

- Generated questions, a missed one comes back later (`js/drills.js:153-157,176`), 1-2-3 keys, and a reason after every answer (`current/week-1-drill-feedback/screenshot-1440.png` y≈1275-1415).
- Eight progress dots and a streak counter (y≈835).

**What looks AI-made, generic or confusing**

- **The first option shows solid yellow before any answer** (`current/week-1-drill/screenshot-1440.png` y≈1075-1130).
  - That yellow is the hover style (`css/style.css:623`).
  - A re-check with the pointer away showed it white with only a focus ring, so the capture caught a hover.
  - The real problem: the hover colour is the same yellow that means "done" (task ticks) and "learned" (stamps). A hovered answer looks chosen or correct. **CONFUSED.**
- **The progress dots are dashed circles** (`css/style.css:649`). "Not yet" is drawn as a broken line, the same idiom as "not finished" weeks and "not turned in" chips. Dashed borders mean three different things across the app.
- **The skill pill "Variables and types" is outlined like a button** (y≈890-925), but it isn't one.
- **The drill counts toward "week finished"** (`js/app.js:14`). The leader script says "Skip this in class if you're short on time" (`js/content.js:469`), so the week can't be finished in class. **BORED / CONFUSED.**

### 3.9 Quiz and quiz result `#/week/1/quiz`

`current/week-1-quiz/screenshot-1440.png`, `current/week-1-quiz-result/screenshot-1440.png`, `js/app.js:497-531`

- **Purpose:** three questions, two to pass.
- **For:** student.

**What works**

- Each answer is marked green or pink, with a one-line "why" under each question (y≈835-1620). Retakes keep the best score (`js/app.js:518`).

**What looks AI-made, generic or confusing**

- **Wrong answers show the right answer immediately**, with the reason, so a retake is just clicking the green one. The quiz is a formality.
- **"2 of 3 right. You passed! Finish the code lab too to finish this week."** (y≈1755-1805). It never mentions the drill, which is also required (`js/app.js:522` vs `:14`). **CONFUSED.**
- **Every radio row is a full-width 1140 px slab with a 2.5 px outline** (y≈835-1590). Three short answers ("5", "2 + 3", "An error") sit in a field built for paragraphs.

### 3.10 Project: starter, turned in, graded `#/week/1/takehome`

`current/week-1-project/screenshot-1440.png`, `current/week-1-project-turned-in/screenshot-1440.png`, `current/week-1-project-graded/screenshot-1440.png`, `js/app.js:535-602`

- **Purpose:** write the week's project, self-check, add a note, turn it in, and read the grade.
- **For:** student.

**What works**

- A status box at the top that changes:
  - "Not turned in yet." (`current/week-1-project/screenshot-1440.png` y≈990);
  - "Turned in Dec 19. A leader will grade it soon..." (`current/week-1-project-turned-in/screenshot-1440.png` y≈990);
  - "Graded. You scored 3 out of 4, graded by Demo Leader" with the rubric and feedback (`current/week-1-project-graded/screenshot-1440.png` y≈990-1260).
- "Check my code" runs four automatic checks before turn-in, with "All checks passed. Nice work." (y≈2110-2280 turned-in).
- The note box asks a good question: "what does your program do, and what was the hardest part?" (`js/app.js:560`).

**What looks AI-made, generic or confusing**

- **The numbering disagrees three ways** (CONFUSED):
  - "What to build" has five steps (`js/content.js:534-540`);
  - the starter code has four numbered comments, and its "# 1. Ask one more question" is not What-to-build step 1 (`js/content.js:547-555`);
  - step 1 says "Ask at least 2 questions", while the check and rubric say "at least 3 questions" (`js/content.js:558,565`).
- **After "Turn in", the task header still shows "5" and the week bar doesn't move** (`current/week-1-project-turned-in/screenshot-1440.png` y≈780-815). `taskDone` is saved (`js/app.js:595`), but the page is not re-rendered. **CONFUSED** ("did it work?").
- **The "+40 XP" toast lands on top of the note box** (y≈2510-2560).
- **The graded box marks rubric line 4 with a dash.** Line 4 bundles two criteria: "The codename uses the answers, and the note explains what the program does." (`js/content.js:567`).
  - The auto check for the first half passed.
  - The feedback says nothing about either half.
  - The student cannot tell what lost the point. **CONFUSED / TRUST.**
- **The editor is 1140 px wide with 15 lines.** The starter is mostly comments. "Finished early? Stretch goals" is collapsed (y≈1310).

### 3.11 Week 5 practice inbox `#/week/5/activity`

`current/week-5-inbox/screenshot-1440.png`, `current/week-5-inbox/screenshot-390.png` (395 px wide), `js/activities.js:17-144`

- **Purpose:** sort eight emails as phishing or real, then two code challenges.
- **For:** student.

**What works**

- **The strongest teaching idea on the site**: a realistic inbox, hover a link to see where it really goes, and red flags light up only after deciding (`js/activities.js:111-117,52`).
- "Report phishing" and "Not phishing, keep it" are clear verbs (y≈790-825).

**What looks AI-made, generic or confusing**

- **It is a near-copy of Gmail's layout** (CONFUSED):
  - a red envelope logo;
  - a pale "Compose" pill;
  - a Starred, Sent, Drafts, Spam and Trash sidebar;
  - a system font (`css/style.css:1121-1199`; y≈715-1475).
  
  It shares nothing with the rest of the app, so it reads as an embedded third-party product.
- **The decorative sidebar, "Search mail", "Reply" and "Forward" are `aria-hidden` and do nothing** (`js/activities.js:72,110`).
- **At 390 the inbox is 395 px wide and overflows by 5 px** (captures README). The verdict buttons sit between the list and the message (`current/week-5-inbox/screenshot-390.png` y≈1345-1440).

### 3.12 Week 6 Plan your talk `#/week/6/activity`

`current/week-6-plan-talk/screenshot-1440.png`, `js/activities.js:218-239`

- **Purpose:** a three-question plan for the Showcase talk.
- **For:** student.

**What works**

- Three specific prompts (what it does, one part explained, one bug fixed). It mirrors a real talk structure.

**What looks AI-made, generic or confusing**

- **The talk is task 2, but the project it presents is task 5.** The default choice is "Week 6: Security toolkit" (`js/activities.js:231`; y≈745-800), which the student hasn't built yet. **CONFUSED.**
- **Saving the plan is what earns the "Show and tell" skill** (`js/app.js:20`). The skill is "I can explain how my program works", and it is granted for filling three text boxes.

### 3.13 Playground `#/play`

`current/student-playground/screenshot-1440.png`, `js/app.js:647-654`

- **Purpose:** a free editor.
- **For:** student, leader.

**What works:** a big editor that runs.

**What looks AI-made, generic or confusing**

- **"It saves on this laptop"** (`js/app.js:650`), in `localStorage` (`js/app.js:653`). Everything else in the app saves to the account and follows the student between laptops. This one doesn't, and loaner Chromebooks will lose it. **TRUST.**
- **One file, no list of saved programs, no name.**

### 3.14 My skills `#/skills`

`current/student-skills/screenshot-1440.png`, `js/app.js:629-645`

- **Purpose:** a printable skills card.
- **For:** student, parent (printed).

**What works:** a clean checklist. Each skill is an "I can..." sentence with a status ("Coming up", "Practicing", "Learned").

**What looks AI-made, generic or confusing**

- **The same 12 skills as the dashboard stamps, in a third format** (card list here, stamps on the dashboard, a table on the leader's kid page).
- **The card is 760 px wide, left-aligned on a 1200 px page.** The right 40% is empty (y≈190-1200).

### 3.15 Certificate, locked `#/certificate`

`current/student-certificate/screenshot-1440.png`, `js/app.js:604-626`

- **Purpose:** the end reward.
- **For:** student.

**What works:** it is honest: "Finish all 6 weeks to unlock your certificate. You have 0 so far."

**What looks AI-made, generic or confusing**

- **"Almost there" with 0 of 6 done** (y≈205-250). The title is wrong for most of the program.
- **No preview of what the certificate looks like, and no list of what's left.**
- **It unlocks without a single project turned in** (`js/app.js:606` checks punches only).

### 3.16 My account `#/account`

`current/student-account/screenshot-1440.png`, `js/app.js:657-690`

- **Purpose:** nickname, grade, band, password change, log out and delete.
- **For:** student, leader.

**What works**

- This is the only visible Log out in the app (y≈885-935). The privacy note is clear.

**What looks AI-made, generic or confusing**

- **"Delete my account" opens a native `prompt()` asking for the password** (`js/app.js:686`) and an `alert()` on error (`js/app.js:688`). That is browser chrome inside a designed UI, and it is the scariest action in the app.
- **Nickname, grade and band can't be changed here.**

---

## 4. Leader screens (logged in as Demo Leader)

### 4.1 Run sheet `#/hub` and `#/hub/week/3`

`current/leader-hub/screenshot-1440.png` (4501 px), `current/leader-hub/screenshot-390.png` (10304 px), `current/leader-hub-week-3/screenshot-1440.png`, `js/hub.js:20-104`

- **Purpose:** everything needed to teach a week: goal, standards, materials, timed plan, word-for-word script, rubric, quiz answers, things to watch for, the answer key, the session log, and Start teaching.
- **For:** leader.

**What works**

- **The content is excellent.** The timed plan (y≈1010-1380), the script with italic tips (y≈1490-2760), and "Watch for", a list of the actual bugs kids will hit (y≈3655-3900).
- "Start teaching Week 1" is the primary button (y≈708-762).

**What looks AI-made, generic or confusing**

- **One 4501 px scroll** at 1440 (10304 px at 390). The script alone is 11 dense paragraphs. There is no in-page nav (Plan, Script, Rubric, Answers).
- **The session log form sits in the sidebar of the teaching page** (y≈355-990): students present, food items and notes. It belongs on the Class page, where attendance is taken. Its footnote says "0 marked here for Week 1 on the Class page".
- **"Before class" says "Write the class code on the board (it's under Class)"** (y≈1090). The one thing needed first is on another page.
- **Header "Week 1 run sheet · about 60 minutes"** (y≈395) in a 55-minute session.
- **Two navigation rows** (top nav, then folder tabs), then a third row of week pills (y≈230-335). At 390 that is seven rows of chrome before content (`current/leader-hub/screenshot-390.png` y≈0-585).
- **The default week is always Week 1**, because `startDate` is empty (`js/hub.js:22`, `js/ui.js:213`).

### 4.2 Grade queue `#/hub/grade`

`current/leader-hub-grade/screenshot-1440.png`, `js/hub.js:107-134`

- **Purpose:** projects waiting for a grade.
- **For:** leader.

**What works**

- A real table: student, project, date, auto checks "4/4", status chip, Grade button (y≈440-545). "1 project waiting for a grade · 1 turned in so far" is the right summary (y≈315).

**What looks AI-made, generic or confusing**

- **The subtitle says "Newest work that needs a grade is at the top"** (`js/hub.js:108`), but the sort puts the **oldest** first (`js/hub.js:116`). **CONFUSED** (oldest-first is the better rule, so the copy is wrong).
- **The table sits inside a rounded outlined panel inside the page.** The CSV link floats under it with no spacing (y≈587).
- **"Needs grading" is outlined like a button** (y≈495-528).

### 4.3 Grading view and after save `#/hub/grade/Nova7/1`

`current/leader-grade-project/screenshot-1440.png`, `current/leader-grade-saved/screenshot-1440.png`, `current/leader-grade-project/screenshot-390.png`, `js/hub.js:137-204`

- **Purpose:** read and run the code, see the checks and note, tick the rubric, write feedback, save, or send back.
- **For:** leader.

**What works**

- Code on the left and the rubric on the right. The live score "Score: 3 out of 4". The feedback hint "One thing they did well, and one thing to try next."
- "Send back to fix" requires a comment (`js/hub.js:196`).
- After saving, it offers "Grade the next one" (`js/hub.js:200`).

**What looks AI-made, generic or confusing**

- **The code editor cuts line 1 at "secret agen"** (y≈365). At 390, lines 1-12 are all cut (`current/leader-grade-project/screenshot-390.png` y≈500-830).
- **No rubric box is pre-ticked**, though the four auto checks map one-to-one onto rubric lines 1-3 (`js/content.js:557-568`). The leader re-does the computer's work.
- **Rubric line 4 is two criteria in one checkbox** (`js/content.js:567`; y≈895-960).
- **After "Save grade" the header chip still says "Needs grading"** (`current/leader-grade-saved/screenshot-1440.png` y≈246; `js/hub.js:155` is never re-rendered). Both buttons stay active. **CONFUSED.**
- **The success message is at the bottom of the form, off-screen on a laptop** (`current/leader-grade-saved/screenshot-1440.png` y≈1255-1300).
- **No feedback snippets, no previous feedback for this student, and no "next student" until after saving.**

### 4.4 Class `#/hub/class`

`current/leader-hub-class/screenshot-1440.png`, `current/leader-hub-class/screenshot-390.png`, `js/hub.js:211-261`

- **Purpose:** class code, attendance, the progress grid and password resets.
- **For:** leader.

**What works**

- One row per student with attendance checkboxes per week (`js/hub.js:235`). The score links go straight to grading (`js/hub.js:237`).

**What looks AI-made, generic or confusing**

- **It cannot answer "who is behind?"**
  - Each week column is a single dashed or solid dot for "week finished", plus a score (y≈700-745).
  - Nova7 did the quiz and project for Week 1, but the W1 dot is dashed, the same as a student who did nothing.
  - No column for current task, last active, or stuck. No sort, no filter.
- **The class code card is a full-width yellow slab** at the top of the page (y≈300-410). It is shown again every time attendance is taken.
- **A 14-column table at 390 only shows through W1.** The rest scrolls sideways with no hint (`current/leader-hub-class/screenshot-390.png` y≈1050-1140).
- **"Reset password" is a text link at the end of every row** (y≈722). It is a destructive action one click from attendance.

### 4.5 One student `#/hub/kid/Nova7`

`current/leader-hub-kid/screenshot-1440.png` (2925 px), `js/hub.js:264-302`

- **Purpose:** one student's weeks, tasks, skills and skills card.
- **For:** leader.

**What works**

- The "Weeks and projects" table shows each task as a dot per week, plus the grade (y≈260-765). This is the "who is behind" view, but only for one student at a time.
- "Needs help with: X (n% right)" appears when drill accuracy is low (`js/hub.js:273,278`).

**What looks AI-made, generic or confusing**

- **The skills appear twice on the same page**: a 12-row table (y≈785-1500) and then the printable skills card (y≈1520-2455).
- **"Remove this student" is red text next to "Print skills card"** (y≈2495).

### 4.6 Parent sign-ups `#/hub/signups`

`current/leader-hub-signups/screenshot-1440.png`, `js/hub.js:305-324`

- **Purpose:** the list of parent sign-ups.
- **For:** leader.

**What works:** a plain table with mailto links. "Use these emails only to contact families about the workshops." (y≈512).

**What looks AI-made, generic or confusing**

- **The top nav highlights "Class"** on this page (y≈45).
- **No "copy all emails" and no CSV.** Contacting 30 families means clicking 30 mailto links. Grades have a CSV (`js/hub.js:133`); sign-ups don't.

### 4.7 Teach mode: Both, Projector, My script `#/teach/1/1`

`current/leader-teach/screenshot-1440.png`, `current/leader-teach-projector/screenshot-1440.png`, `current/leader-teach-script/screenshot-1440.png`, `current/leader-teach-script/screenshot-390.png`, `js/app.js:401-482`

- **Purpose:** step through the lesson on the projector, with the script on the leader's phone, in sync.
- **For:** leader.

**What works**

- **This is the cleverest feature on the site.**
  - Per-device view choice.
  - A phone that drives the projector (`js/app.js:410-420,474-476`).
  - Arrow keys.
  - Numbered step pills.
- "My script" on a phone is readable, high-contrast and large (`current/leader-teach-script/screenshot-390.png`).

**What looks AI-made, generic or confusing**

- **The projector view is not a projector view.** It still has the site header with "Run sheets, Grade, Class...", the footer with the contact email, and the Ask Sparky pill (`current/leader-teach-projector/screenshot-1440.png` y≈0-90, 815-1121). The content is a 1200 px card at normal page size.
- **"Students: go to step 1 of 11" is drawn as a tight navy box with no padding** (`current/leader-teach/screenshot-1440.png` y≈398-428; `current/leader-teach-projector/screenshot-1440.png` y≈310-340). Three CSS rules fight: `css/style.css:549` gives it a pill, `:656` adds a 2.5 px border, `:1428` removes the padding and radius. It looks broken.
- **The "Next: Python is a real language" button is covered by the Ask Sparky pill** in the first screen of Both and My script (y≈835-890).
- **The yellow "Teaching a class? Choose Projector..." hint fills the top of the default view** (y≈218-296). It shows every time.

### 4.8 The 6 weeks, leader `#/path`

`current/leader-path/screenshot-1440.png`, `js/app.js:270-276`

- **Purpose:** the week map for leaders, a way to preview weeks.
- **For:** leader.

**What works:** each island links to the student week page.

**What looks AI-made, generic or confusing**

- **A leader gets the cartoon island map as a top-level nav item** ("The 6 weeks") instead of a table of weeks with dates, run sheets and grading counts. It shows the same art as students, minus the progress.

---

## 5. Facts on the site that differ from the project facts (CONTEXT)

Nothing was changed. "CONTEXT" means the facts given for this redesign: SparkWrist Workshops, sparkwrist.xyz, FBLA Event Planning, free after-school Python and cybersecurity for grades 6-8, 6 weeks and 6 projects ending with Showcase Day, 3 food items for a wristband, every can to MESA Outreach, run by Gagan Aduri, Krishay Kondapalli and Woody Liu, supervised by Mr. Thomas Mosely (FBLA adviser) and Mr. Rayvan Watson (computer science teacher).

| # | Fact | CONTEXT | What the site says | Where |
| --- | --- | --- | --- | --- |
| 1 | Computer science teacher | Mr. Rayvan Watson | Never named. Always "a computer science teacher". | `js/content.js:108,331,356`; `current/home/screenshot-1440.png` y≈4747; `current/parents/screenshot-1440.png` y≈545, 745-805 |
| 2 | FBLA adviser | Mr. Thomas Mosely | "Mr. Mosely" with no first name | same lines |
| 3 | Day and dates of the workshops | (not given) | **No weekday and no dates anywhere.** `startDate: ""`, so learn.html says "First session date coming soon" and the success page says "First workshop: After school." | `js/content.js:33,105`; `js/site.js:205`; `js/order.js:90` |
| 4 | Time | (not given) | Only "Drop-off is at 2:55 PM" and "55 minutes". No end or pick-up time. | `js/content.js:105,107` |
| 5 | Session length | (not given) | Parents page says 55 minutes. The student week page and leader run sheets say "about 60 minutes" for Weeks 1, 2 and 6 (and 59 and 57 for Weeks 3 and 4), because they sum the plan. | `js/content.js:107`; `js/app.js:189,349`; `js/hub.js:23,31`; `js/content.js:572-580,803-808,1015-1020,1256-1261,1462-1468,1634-1640` |
| 6 | Food rule | 3 food items for a wristband | Correct in the pitch and FAQ, but the slogan everywhere is "**Bring a can.** Learn to code." and How it works says "**A few cans** of food is the ticket in." | `js/content.js:14,313` vs `:18,22` |
| 7 | "Every can goes to MESA Outreach" | Every can | Correct ("Every can goes to MESA Outreach", "Everything we collect is donated to MESA Outreach") | `js/content.js:22,318` |
| 8 | Six projects | 6 projects | Correct in copy, but the app does not require any project to finish a week or earn the certificate | `js/app.js:14,606` |
| 9 | Ends with Showcase Day | ending with Showcase Day | Showcase Day **is** Week 6, a teaching week with its own project (17 min) and a 20-minute showcase in the same 55-minute session | `js/content.js:1474,1634-1640` |
| 10 | Python and cybersecurity | Python and cybersecurity | Home meta says "Python and cybersecurity". The pitch line and the order page say "coding and cybersecurity". Consistent enough. | `index.html:7`; `js/content.js:22` |
| 11 | Leaders | Gagan Aduri, Krishay Kondapalli, Woody Liu | Correct names. Shown as robot avatars, not photos. | `js/content.js:343-345` |
| 12 | Every project is a security tool | (6 projects) | Home says "Every project is a security tool: a cipher machine, a password strength checker, and a phishing quiz". That lists 3 of 6, and the Week 1 codename generator is not a security tool. | `js/content.js:240` |
| 13 | Wristband | a wristband | The wristband phrase is still a placeholder `"[new wristband phrase]"`. The student form asks for a "wristband number" that may not exist. | `js/content.js:20`; `js/app.js:157` |
| 14 | Food collected | (not given) | The public counter is hard-coded `null` and never reads the leaders' food log | `js/content.js:321`; `js/hub.js:92`; `js/site.js:244` |
| 15 | Fonts (README) | n/a | README lists Montserrat, Open Sans, Baloo 2 and Atkinson Hyperlegible Mono. Pages load Mona Sans, Baloo 2 and JetBrains Mono. Only Baloo 2 matches. | `README.md:108` vs `index.html:13` |
| 16 | Weekdays, room, pick-up, audience | (not given) | **The owner's FBLA deck says what the site does not**: "Mondays and Tuesdays at 2:55 PM in Room 2008, 55 minutes each", pick-up at 3:50 with a teacher walking each student out, for "Sprague Middle School students". None of these four facts is on the site. Open question for the owner: the app's run sheets plan one 55-minute session per week for 6 weeks, so does each student come on both days, or on one of them? | `deck/v3/slides/s03.js:33,59`, `s06.js:55`, `s08.js:35`, `s09.js:104` (commit `c641f25`) |

Not in CONTEXT, so not checked: the school name (Bridgeland High School), "with help from clubs at our school" (`js/content.js:155`), the contact address (a personal Gmail, `js/content.js:25`) and the 2:55 PM drop-off. The deck (row 16) agrees with the site on the school and the 2:55 PM start.
