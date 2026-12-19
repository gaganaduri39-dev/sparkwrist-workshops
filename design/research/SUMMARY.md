# What the best learning platforms do, and what SparkWrist should take

Written 2026-12-19 from the captures in this folder, `../site-audit.md` and `../journeys.md`. No site code was changed.

**Ground rules**

- We take structure, layout, spacing, density and patterns only. Short quotes below are evidence of structure. No other site's name, logo, colours, fonts, icons, art or wording goes into SparkWrist.
- Before writing, I opened every screenshot cited here and cropped it at full resolution to check the claim.
- `y≈` is the pixel row in the full-page PNG at its native width. Desktop captures are 1920 or 1440 wide; phone captures are 360x800.
- The PNGs are kept out of the repo (`../.gitignore`), so the image links below only work on this machine. Each site's `DESIGN.md` has the full detail behind every line here.
- All captures were made logged out, through Firecrawl, on 2026-12-19. Firecrawl cannot click, so hover states, animation and anything after a button press were not observed.
- **Review pass (2026-12-19).** A second reviewer re-opened every cited crop and tried to refute each claim. Wrong claims were corrected in place, missing `y≈` references were added, and anything that could not be checked is marked **unverified**. Where a reference site's own words were about to become our label, the recommendation was rewritten in our words.

---

## Index: every site studied and what was captured

| Folder | What it is | Pages captured | Phone capture | Main gap |
|---|---|---|---|---|
| `tryhackme/` | Cybersecurity learning platform | Home, learning paths, one lesson room with questions, login | Home | Typing an answer and seeing right or wrong needs a login. A seasonal promo banner and an A/B test were live. |
| `htb-academy/` | Cybersecurity academy | Home, catalogue (cut off at 65000 px), one module preview, help article with screenshots of the logged-in section view | Home | The in-module view is known only from the help article's screenshots. |
| `exercism/` | Coding practice with mentoring | Home (with two real product screens), Python track, one exercise, editor docs (text only), staff forum post with screenshots of the editor's results tab | Home | The editor needs a login. No failing test is shown anywhere. |
| `bootdev/` | Paid Python course with a free start | Home, Python course page, lesson 1 with the editor | Home, lesson | Interactive features are locked when logged out. Where the main button leads was not followed. |
| `freecodecamp/` | Free curriculum run by a charity | Home, curriculum index, Python outline, workshop step 1, a lab with 19 tests, daily challenge (text only) | Home, step 1 | No pass or fail state. Every test reads "Waiting:" before a run. |
| `picoctf/` | picoCTF, now CyLab Security Academy | picoctf.org notice page; CyLab home with four real product screens (challenge, learning path, scoreboard, teacher's class page) | CyLab home | picoctf.com refused the connection. The product screens are images on the marketing page. |
| `codecademy/` | Coding catalogue | Python catalogue (filters and course cards) | none | Logged-in screens were out of scope. |
| `futurecoder/` | Free beginner Python course in the browser | Shell lesson, editor lesson | none | The success state was not captured. |
| `codehs/` | School coding platform | IDE product page (editor, test table, help, code history), grading product page | none | Pictures of the product, not the live product. The autograder widget on `/grading` rendered blank. |
| `code-org/` | K-12 computer science nonprofit | Teacher "Viewing student progress" help article (about 20 dashboard screenshots), home | none | The dashboard is known only from the help article. |
| `raspberrypi-projects/` | Free step-by-step projects for clubs | Intro-to-Python path, project step 1 | none | Ticked or saved steps and the quiz step were not captured. |
| `code-club/` | Free volunteer-run school clubs | Home | none | The safeguarding policy page was not captured. |
| `overthewire/` | Beginner security wargame | Bandit level 0→1 page | none | The game itself runs over SSH, so there is nothing more to capture. |
| `cyberpatriot/` | National youth cyber program (has a middle school division) | Home | none | The registration flow was not captured. |
| `codio/` | School coding platform | 2016 blog post showing the student dashboard | none | The image is from 2016. |
| `khan-academy/` | Nonprofit; JavaScript challenges for middle schoolers | One challenge page, the error-helper help article | none | A donation pop-up covered the top half, so the instruction panel is known from page text only. |
| `girls-who-code/` | Free after-school clubs, grades 3-12 | Clubs program page | none | The data-privacy centre page was not captured. |

**Where the evidence is thin, overall**

- Real failing states (wrong answer, failing test) were not captured on any site. The only failing row is a CodeHS marketing mock-up.
- Student dashboards, grading tools and teacher dashboards are all behind logins. They are known from stand-ins: help articles (HTB, code.org), product images on public pages (Exercism, CodeHS, CyLab) and a 2016 blog post (Codio).
- No real sign-up form, success page or confirmation email was captured on any site.
- Phone layouts were captured only for six home pages and two lesson pages.
- Several "product screens" are drawn marketing mock-ups, not screenshots of the live product: every CodeHS panel, and the four TryHackMe home tiles (their list rows are grey placeholder bars with no text). Treat them as evidence of layout only.
- Two of the real product screens are too small to read at the size the page shows them: Exercism's finished-exercise screen (about 690 px wide, text about 8 px) and each CyLab tile (about 530 px wide). They prove the pattern "show the product", not "show it legibly".

---

## 1. Home: how do the best say what they are in one line, earn a parent's trust, and point to one action?

**Short answer.** The best pages:
- put the price in the headline, the sub-line or the button itself;
- name the organisation that answers for the program right next to the buttons;
- repeat one action, with its cost written in or under the button.

None of the big platforms shows a schedule, because they are self-paced. Of the sites captured, only CyberPatriot puts fixed dates in its hero. (CyLab runs dated events too, but its dates sit inside a rotating blog post: [picoctf/screenshot-cylab-academy-home-mobile.png](picoctf/screenshot-cylab-academy-home-mobile.png) y≈560-650.) Dates up front is the move SparkWrist needs most.

![](exercism/screenshot-home-mobile.png)

- **TryHackMe: a headline that names who it is for, two buttons, two ticks, then a flat facts strip.** [tryhackme/screenshot-home.png](tryhackme/screenshot-home.png) y≈180-952.
  - The H1 names the audience and the subject. One sub-line follows.
  - "Join for FREE" and "Continue with Google" both lead to an account.
  - Two green ticks sit directly under the buttons: "Beginner-friendly" and "Guides and challenges".
  - Then a pale band of four columns (y≈840-950), each a bold figure or short phrase over a one-line caption, with no cards and no icons. Two of the four are numbers; the other two are phrases.
  - The right half of the hero is a large 3D character illustration (y≈300-670). We do not take that.
  - *Take:* two ticks under our button carrying the facts a parent scans for, and a four-fact strip: 6 weeks · 6 projects · 3 food items · 1 Showcase Day.
- **Exercism: the trust statement is inside the hero, and still there on a phone.** [exercism/screenshot-home.png](exercism/screenshot-home.png) y≈104-578; phone [exercism/screenshot-home-mobile.png](exercism/screenshot-home-mobile.png) y≈610-785.
  - "100% free, forever." is underlined at the end of the sub-line.
  - Under the two buttons, a bordered box says in one sentence how the organisation is funded and run, with "Learn more".
  - On a 360x800 phone the box is still on the first screen.
  - The right half of the desktop hero is a cartoon of three people at a computer. We do not take that.
  - *Take:* a bordered box under our button: "Free. Run by Gagan Aduri, Krishay Kondapalli and Woody Liu, supervised by Mr. Thomas Mosely and Mr. Rayvan Watson."
- **CyberPatriot: the dates are the hero, and the parent organisation sits under the name.** [cyberpatriot/screenshot-home.png](cyberpatriot/screenshot-home.png)
  - y≈30-160: the header stacks the program name, a one-line description and "An Air & Space Forces Association Program".
  - y≈285-635: the main image is a list of six dated rounds, from registration to finals.
  - y≈960-1080: the footer gives a street address, a phone number and an email.
  - Weak parts: the dates are baked into an image, and a "Reminders" sidebar is empty.
  - *Take:* our first screen lists the weekday, the six session dates and the drop-off and pick-up times as real text. "A Bridgeland High School FBLA project" goes under the logo.
- **Girls Who Code: one paragraph answers cost, grades, skill level, when and where.** [girls-who-code/screenshot-clubs-program.png](girls-who-code/screenshot-clubs-program.png) y≈640-1240.
  - "What's a club?" is followed by four sentences: free, grades 3-12, any skill level, after school or weekends, in person or online.
  - *Take:* the same paragraph for us, right under the hero: free, grades 6-8, no experience needed, where, which days.
- **Code Club: the responsible organisation sits top-left, with a safeguarding band and three named doors.** [code-club/screenshot-home.png](code-club/screenshot-home.png). Only the home page was captured, so "on every page" is **unverified**.
  - y≈0-45: a black utility bar. The parent foundation's name is on the left; "Sign Up" and an outlined "Log In" are on the right.
  - y≈900-1560: three columns, "Join a club", "Run a club" and "Volunteer at a club". Each has a line icon, two or three lines of text and a black pill that names the action.
  - y≈2160-2505: a full-width band, "A safe space to create", with one paragraph and "Learn about safeguarding".
  - The hero photo shows real kids at a laptop.
  - *Take:* move our four safety statements from the Parents page into a band on the home page, and put the school and FBLA chapter in the top bar.
- **freeCodeCamp: the price inside the button, every FAQ answer open, and a checkable fact in the footer.** [freecodecamp/screenshot-home.png](freecodecamp/screenshot-home.png).
  - The main button appears 5 times (y≈570, 1650, 3090, 5794, 7940) and always ends in "(it's free)". Four read "Get started (it's free)"; the one at y≈1650 reads "Start Learning Now (it's free)".
  - The FAQ (y≈6518-7966) is plain question headings with the answers visible. There is no accordion.
  - The footer (y≈8028) states its charity status with its federal tax ID.
  - *Take:* "(free)" inside our sign-up button, a parent FAQ with every answer open, and a footer naming the school, the FBLA chapter, both advisers and a school contact address.
- **Boot.dev: one action, five times, each time with its time cost.** [bootdev/screenshot-home.png](bootdev/screenshot-home.png).
  - The same single button sits at y≈480, 4246, 6184, 9334 and 11138, each time with a one-line time cost in brackets under it. It is the only button on the page: the other controls are the top-row links, a testimonial pager ("Showing 1-9 of 7842", Prev / Next, y≈4165) and inline text links.
  - y≈0-40: the top row has only audience links on the left ("For Business", "For Schools") and a sign-in link on the right. There is no nav menu.
  - Under the hero sit a learner count and a row of employer logos (y≈620-700). We do not take those.
  - *Take:* one parent action, repeated after each major section, with a one-line time cost under it. The words are ours and the time must be measured on our real form (for example "Five questions. About two minutes.").
- **HTB Academy: two equal doors right under the hero.** [htb-academy/screenshot-home.png](htb-academy/screenshot-home.png) y≈684-1124.
  - Two same-size cards sit side by side. Each has a large character illustration on top, a title, two lines and one link. We take the two equal cards, not the illustrations.
  - HTB splits by goal. We would split by reader.
  - *Take:* "I'm a parent: sign up my child" and "I'm a student: log in", side by side and the same size.
- **Real product screens instead of art.**
  - Exercism shows two real screens on plain cards, with no fake browser frame:
    - a finished exercise ([exercism/screenshot-home.png](exercism/screenshot-home.png) y≈1530-2060). It is **not** large: about 690 px wide in the right half of the section, beside a list of exercises, and its text is about 8 px, too small to read. That is the same fault the audit finds in our own fake-browser recording (audit §2.1);
    - a mentoring session across the full 1376 px column with readable text (y≈2936-3836). Only this one is shown large.
  - CyLab shows four real screens in a 2x2 grid. Each has a small uppercase role label, a title and two or three lines ([picoctf/screenshot-cylab-academy-home.png](picoctf/screenshot-cylab-academy-home.png) y≈2026-3300). Each screen is only about 530 px wide with very small text, and carries an expand icon, so the page relies on a click to make it readable.
  - *Take:* replace the islands, the robot and the fake-browser recording with 3-4 tight crops of our own screens: a code-lab pass, the week checklist, a graded comment. Crop tight enough that the text in the crop renders at 12 px or more at the size shown; if it can't, show fewer, larger crops.
- **First phone screen (360x800), compared across six sites.**
  - TryHackMe ([tryhackme/screenshot-home-mobile.png](tryhackme/screenshot-home-mobile.png)): the promo eats about 170 px, but both buttons are full width at y≈540-620.
  - HTB ([htb-academy/screenshot-home-mobile.png](htb-academy/screenshot-home-mobile.png)): a promo bar takes the top 60 px; the button is at y≈556-612.
  - Exercism: the button is at y≈446-500 and the trust box at y≈610-785.
  - Boot.dev ([bootdev/screenshot-home-mobile.png](bootdev/screenshot-home-mobile.png)): the button is at y≈368-418, with the time line under it.
  - Two counter-examples:
    - freeCodeCamp ([freecodecamp/screenshot-home-mobile.png](freecodecamp/screenshot-home-mobile.png)): the headline wraps to four lines and only the top edge of the button shows, at y≈780.
    - CyLab ([picoctf/screenshot-cylab-academy-home-mobile.png](picoctf/screenshot-cylab-academy-home-mobile.png)): the first screen is a blog post ending in "Read the post". Nothing says what it is, who it is for or that it is free, and no sign-up button is visible, only a menu icon. (The menu was not opened, so whether sign-up is inside it is **unverified**.)
  - *Take:* our first phone screen must show what it is, for whom, that it is free, when, who is responsible and one button.

**Do not take:** promo banners (TryHackMe, HTB), a carousel as the hero (CyLab), learner counts and company-logo rows (Boot.dev, TryHackMe), fantasy textures and mascots (Boot.dev), 3D character art (TryHackMe), neon collectible-card art (HTB), cartoon hero illustrations (Exercism).

---

## 2. Program and curriculum: how do they show what you'll learn, week by week?

**Short answer.** The clear ones show the whole course as one numbered list, and every row carries its size. They put a facts grid and "you will" bullets near the title. Nobody uses an illustrated map; the closest thing is Exercism's concept graph, which is plain boxes joined by lines.

![](freecodecamp/screenshot-curriculum-python-v9.png)

- **Boot.dev course page: a facts grid in the hero, then a numbered syllabus.** [bootdev/screenshot-course-learn-python-beginners.png](bootdev/screenshot-course-learn-python-beginners.png).
  - y≈370-540: in the row under the centred title, to the right of the main button (an author block sits on the left), six cells in a 2x3 grid. Each is a line icon beside a small grey label over a value (skill level, duration, price, chapters, certificate, lessons).
  - y≈1290-2620: "Syllabus", one line "15 chapters · 167 lessons · 30 hours", then 15 rows split by hairlines. Each row has a big number, a title, a one-line description and "11 lessons" on the right.
  - *Take:* a six-cell facts grid beside our program title (Grades 6-8 · 6 weeks · 55 min a session · Free, 3 food items · Ends at Showcase Day · 3 student leaders, 2 teachers supervising). The six weeks become six numbered rows with "5 tasks" on the right.
- **HTB module preview: "In this module, we will cover", a typed section list, and a PREVIEW chip.** [htb-academy/screenshot-course-preview-linux-fundamentals.png](htb-academy/screenshot-course-preview-linux-fundamentals.png) y≈800-1500.
  - Left column: a lead paragraph, "In this module, we will cover:" with 7 plain bullets, three short certification-mapping lists, then two paragraphs on how the module works, including that it ends with a skills assessment.
  - Right column: "Sections", 30 one-line rows. Each row has a 14 px glyph: a book for reading sections, a cube for hands-on ones.
  - Row 1 has a grey "PREVIEW" chip, and that section's text is public.
  - *Take:* each week gets 4-6 "You will" bullets, one sentence on how the week is finished, and its five tasks each with a type glyph. Week 1's first step carries a small chip in our own words (for example "Free to read") and is readable without an account.
- **freeCodeCamp Python outline: a type tag on every block and "N of M steps complete" on every level.** [freecodecamp/screenshot-curriculum-python-v9.png](freecodecamp/screenshot-curriculum-python-v9.png) y≈870-1750.
  - The course row reads "0 of 587 steps complete"; the chapter row reads "0 of 149 steps complete".
  - Each block row has an empty status circle, the title and an outlined tag (Theory, Workshop, Lab or Review). The order is not a strict alternation: each Theory block is followed by one or two Workshops, some Workshops by a "Bonus Project" Lab, and the chapter ends with a Review.
  - *Take:* tag every task (Lesson / Code lab / Drill / Quiz / Project), show "2 of 5 done" per week, and use one task order everywhere.
- **Raspberry Pi path: the parent's four questions beside the title.** [raspberrypi-projects/screenshot-path-python-intro.png](raspberrypi-projects/screenshot-path-python-intro.png).
  - y≈100-460: four collapsed rows, "What will I create? / What do I need to know? / What do I need? / Mentor information".
  - Below (y≈980 onward), six project cards are grouped into three plainly named stages (3, 2 and 1 projects) joined by a dashed line. Each card has an empty checkbox, a title, one line, a "Badge not collected" chip with a dashed circle, "Start project" and an illustration on the right half.
  - *Take:* the public week summary answers what my child makes, what they need to know and what to bring in four rows, plus one row for leaders.
- **Exercism concept graph: one dot per exercise.** [exercism/screenshot-track-python.png](exercism/screenshot-track-python.png) y≈3050-3850.
  - Each node has a two-letter monogram tile, the concept name, a hairline and a row of 7 small circles: one open ring, then six tiny locks. The open ring appears on every node, including the faded locked ones, so it does not mean "you can do this now"; what it means logged in is **unverified**. Only the root node is tinted green.
  - *Take:* use that node anatomy on a straight list of six weeks, with one dot per task (open = next, filled = done, lock = later). Do not use the graph.
- **code.org course cards: a grade chip, a topics line and a duration footer.** [code-org/screenshot-home.png](code-org/screenshot-home.png) y≈1700-2280.
  - Each card has an illustration on top (we skip that). Under it, a chip such as "Grades 6-8" sits above the title. Then 3-5 lines, "Topics: …", and a footer with a clock and a coarse duration ("School Year", "Week") on the left and "Explore curriculum ›" on the right.
  - *Take:* a "Grades 6-8" chip and a "6 weeks · 55 min each" footer on our Python and Cybersecurity summaries.
- **Codecademy catalogue card: metadata pinned to the bottom edge.** [codecademy/screenshot-catalog-python.png](codecademy/screenshot-catalog-python.png) y≈690-1010.
  - A monospace type strip at the top names the kind of item.
  - Under the title and description, dotted-rule rows are pinned to the bottom edge ("Includes 5 Courses", "With Certificate", then level on the left and "16 hours" on the right), so they line up across a row of cards.
  - *Take:* if the weeks are ever shown as cards, "Project: <name> · 5 tasks · 55 min" sits in the same spot on every card.
- **Counter-example: TryHackMe paths.** [tryhackme/screenshot-paths.png](tryhackme/screenshot-paths.png) y≈340-3400 shows 22 cards with big 3D art, a description and a difficulty word. No duration, no task count, no order. The art carries no information, which is our island map's problem.

Evidence: strong. All of these pages are public.

---

## 3. Sign up: how do they keep it short and clear?

**Evidence is thin.** No site's actual registration form was captured, because every one sits behind a click the scrape could not make. The captures show how sites lead into sign-up and keep the decision small. They do not show the form itself, field errors, the success page or a confirmation email. Those have to be designed from our own audit (§2.5, §2.6).

- **freeCodeCamp: everything is readable without an account; signing in is only for saving.** [freecodecamp/screenshot-learn.png](freecodecamp/screenshot-learn.png) y≈150-215.
  - "Sign in to save your progress (it's free)" sits above a curriculum that is fully open.
  - *Take:* "(free)" in the parent button. Never gate reading.
- **Boot.dev: the time cost sits under the button, and you can try before making an account.** [bootdev/screenshot-home.png](bootdev/screenshot-home.png).
  - y≈455-540: the first main button with a bracketed time cost under it. The same pair repeats four more times down the page.
  - y≈0-40: the top-right link reads "Sign In & Skip Demo →", which implies the main button starts a demo before any account. Where it leads was not followed (**unverified**).
  - *Take:* a time cost in our own words under the parent button, measured on our real form. Our home-page Python editor keeps working with no account.
- **TryHackMe: sign-up offered where the visitor wants to act.** [tryhackme/screenshot-room-offensivesecurityintro.png](tryhackme/screenshot-room-offensivesecurityintro.png).
  - Inside the task, the answer button reads "Signup/Login to answer" (y≈950).
  - At the bottom (y≈1560-1860): "Ready to learn Cyber Security?", three stacked same-width buttons (email, Google, LinkedIn), then "Already have an account? Log in".
  - *Take:* the parent sign-up link goes at the end of the public Week 1 preview, where the parent has just seen real work. Skip social sign-in: kids have no accounts to use.
- **Exercism: a sign-up card beside the content.** [exercism/screenshot-exercise-reverse-string.png](exercism/screenshot-exercise-reverse-string.png) y≈385-720, right column.
  - "Ready to start Reverse String?", one sentence on what you get, "all for free", a full-width "Sign up, it's free!" and an outlined "Log in to Exercism".
  - *Take:* the same card on our public week page: one sentence, a sign-up button, a log-in link.
- **Girls Who Code: the form asks who you are first.** [girls-who-code/screenshot-clubs-program.png](girls-who-code/screenshot-clubs-program.png) y≈6990-7190.
  - In the site footer: "I am a/n ○ Adult ○ Student", one email field, a one-line age statement and one "Sign up now" button. This is a sign-up for updates, not club registration.
  - *Take:* split adult from student before any field, so a 6th grader never fills in "Parent or guardian name".
- **Code Club: two fields.** [code-club/screenshot-home.png](code-club/screenshot-home.png) y≈4130-4610.
  - "Learn how to start a club" asks for email and country, then Submit.
  - *Take:* ask only for what we use. Our form's sibling stepper and its "Your sign-up … Free" checkout box go.
- **CyberPatriot: two audiences, two buttons.** "Register Now" and "Volunteer Sign In" are separate stacked buttons at the top right ([cyberpatriot/screenshot-home.png](cyberpatriot/screenshot-home.png) y≈30-120).
  - *Take:* never one button for two audiences.

---

## 4. Login: how do they keep it simple?

![](tryhackme/screenshot-login.png)

- **TryHackMe login: the reference.** [tryhackme/screenshot-login.png](tryhackme/screenshot-login.png).
  - One white card about 490 px wide sits under the normal nav.
  - "Welcome back!" is followed by a grey "Sign into your account".
  - Labels sit above the inputs, and the first field is focused on load.
  - The password field has an eye toggle, with "Forgot password?" directly under it.
  - One full-width "Log in" button.
  - Then a magic-link line, an "Or" divider, three outline provider buttons and "Don't have an account? Sign up."
  - Inside the card: no art, no mascot, no marketing copy. Above the nav, the page carried a seasonal promo banner with cartoon art (y≈0-95). We do not take the banner.
  - *Take:* one narrow card, labels above, first field focused, a show-password toggle, "Forgot your password? Ask a leader." under the password, one button, and the "new here" line last. Skip the magic link and the providers: our students have no email.
- **picoCTF notice: reassurance next to the login button.** [picoctf/screenshot-home.png](picoctf/screenshot-home.png) y≈200-810.
  - One centred column with two short paragraphs (y≈505-720). The second says existing log-ins still work and progress is intact.
  - Two buttons sit side by side (y≈760-810): an outlined one and a filled one.
  - *Take:* when something changes for returning users (a new term, a new class code), say it in one sentence beside the button.
- **Where "Log in" sits in the header.**
  - Exercism: filled "Sign up" beside outlined "Log in", top right, on both desktop and phone ([exercism/screenshot-home.png](exercism/screenshot-home.png) y≈0-30; [exercism/screenshot-home-mobile.png](exercism/screenshot-home-mobile.png) y≈12-52).
  - Code Club: "Sign Up" and an outlined "Log In" in the utility bar ([code-club/screenshot-home.png](code-club/screenshot-home.png) y≈0-45).
  - CyberPatriot: "Volunteer Sign In" above "Register Now" ([cyberpatriot/screenshot-home.png](cyberpatriot/screenshot-home.png) y≈30-120). Here both are the same filled style, so this one is not an example of a quieter log-in.
  - *Take:* "Log in" is always the quieter button, and never the first button in the hero. On our home page it currently comes first (audit §2.1).

Evidence: only TryHackMe's login page was captured. No wrong-password or locked state was seen on any site.

---

## 5. Student home: how do they show where you left off and progress across a course?

**Evidence is thin.** Every real student dashboard is behind a login. What we have:
- a 2016 Codio blog image;
- CyLab's marketing screenshot;
- HTB's help article;
- the progress parts of logged-out pages.

![](codio/screenshot-student-dashboard-blog.png)

- **Codio: the first thing on the screen is "you were last working on".** [codio/screenshot-student-dashboard-blog.png](codio/screenshot-student-dashboard-blog.png) y≈550-1420.
  - A banner reads "Hey <name> (Student), you were last working on".
  - Three cards show the latest units. Each has the unit, its course and class, and three labelled counters.
  - Below, "Your Units" is a table with the counters and a status pill ("in progress", "ready to go").
  - The post says clicking a card or row reopens the unit where you left off.
  - *Take:* the dashboard opens on one resume card ("Week 1 · Code lab · challenge 2 of 3 · Continue"), then the six weeks as rows with status words.
- **CyLab learning path: a sidebar checklist with a count.** [picoctf/screenshot-cylab-academy-home.png](picoctf/screenshot-cylab-academy-home.png) y≈2230-2560, right tile.
  - Main area: a breadcrumb, "← Overview", "Previous / Next" at the top right, the lesson, and "Mark Complete" at the bottom left.
  - Sidebar: the path name, a thin progress bar with a done/total count, and a nested checklist.
    - Each item is in one of three states: empty circle, dashed circle (in progress) or green tick.
    - Each item has a small type label under it.
  - *Take:* our week page sidebar shows a "3/5" bar and the five tasks in those three states, each with a type label.
- **HTB: one place where progress lives.** [htb-academy/screenshot-help-modules-paths.png](htb-academy/screenshot-help-modules-paths.png) y≈12300-13200.
  - The article says "Mark Complete & Next" saves the section, puts a green check next to it in the Table of Contents and opens the next one.
  - The drawer shows numbered chapters with a check disc.
  - *Take:* one table of contents per week, not three lists.
- **Raspberry Pi: where this project sits in the path.** [raspberrypi-projects/screenshot-project-step-hello-world-1.png](raspberrypi-projects/screenshot-project-step-hello-world-1.png) y≈160-550.
  - The project header says "This project is part of Introduction to Python", with six dashed empty circles, one per project.
  - *Take:* a six-slot "Week 1 of 6" row at the top of each week page.
- **TryHackMe home: a next-steps checklist.** [tryhackme/screenshot-home.png](tryhackme/screenshot-home.png) y≈3170-3370, right tile.
  - A vertical list of rooms: done ones have green ticks, and the current one is highlighted blue.
  - This is a drawn marketing tile, not a product screenshot: each row is an icon plus grey placeholder bars, with no text. It shows the three-state shape only.
  - *Take:* done, current and next, in one column.
- **freeCodeCamp outline and Boot.dev lesson toolbar** (see §2 and §6) show counts and per-lesson dots even when logged out.
  - *Take:* "0 of 5 done" works as a count. It does not work as a wall of zeros on day one (audit §3.1).

---

## 6. Lessons: how do they break them into steps and check understanding?

**Short answer.** One instruction per box. A check at the end of every task. A bar that always says where you are and names the next step.

![](futurecoder/screenshot-lesson.png)

- **TryHackMe room: a numbered task accordion, then "Answer the questions below".** [tryhackme/screenshot-room-offensivesecurityintro.png](tryhackme/screenshot-room-offensivesecurityintro.png).
  - y≈80-390, header: the title, a one-line promise and a meta row (difficulty bars · "5 min" · a people count).
  - y≈420-485: a pale notice bar says answering needs a login. The content stays visible.
  - y≈510-1225, tasks: each is a dark bar ("Task 1 ○ <title>"); tasks 2-4 have a small lab glyph on the right.
  - Inside the open task:
    - prose comes first;
    - then the red label "Answer the questions below", with a hairline running to the edge;
    - then a grey question card with two full-width radio rows;
    - and a square bulb button left of the answer button.
  - *Take:* our week page lists its five tasks as numbered bars, each with a status circle and an "uses the editor" glyph. Every task ends with a labelled check in the same place.
- **HTB section: a question card and a fixed bottom bar.** [htb-academy/screenshot-help-modules-paths.png](htb-academy/screenshot-help-modules-paths.png).
  - y≈16630-16960 (a screenshot inside the help article, not a live page):
    - "Question 1" is collapsed to one row with only a chevron.
    - "Question 2" is open, with its reward chips (+1, +10), "Write your answer" and a dimmed Submit, because nothing has been typed.
    - A fixed bottom bar reads "← Previous · Section 6 / 30 · +10 · Next · Mark Complete & Next". The last button is dimmed while Question 2 is unanswered.
  - y≈17060-17320: "Show Solution" and "Hint" sit under the answer box.
  - The article says answering the questions is required to pass a section.
  - *Take:* a fixed bottom bar on every lesson step: Previous · "Step 3 of 11" · one primary button that saves the step and names the next one ("Next: Variables →"). The label is ours, not the reference's.
- **Raspberry Pi project step: one box per instruction, a self-tick, and a "Test:" box.** [raspberrypi-projects/screenshot-project-step-hello-world-1.png](raspberrypi-projects/screenshot-project-step-hello-world-1.png).
  - y≈1050-1950: a heading, one sentence on the idea, then pale-green boxes, each holding one instruction with a tick box on its right edge. Every box shows the same grey tick before any interaction, so whether the kid toggles it, and what a ticked box looks like, is **unverified**.
  - A code box shows the file's real line numbers (20-21), with the new line highlighted.
  - A "Test:" box says exactly what you should see in the output area.
  - y≈610-875: a left rail lists all 7 steps, with the current one highlighted.
  - y≈3424-3472: the buttons are named after the neighbouring steps ("‹ What you will make", "Sums and dates ›").
  - The rail's sixth step is "Quick quiz", which matches the path page's text that every project ends with a 3-question quiz ([raspberrypi-projects/page-path-python-intro.md](raspberrypi-projects/page-path-python-intro.md) line 36). The quiz step itself was not captured.
  - *Take:* lesson steps become boxes the kid ticks, each code step ends with a "You should see:" box, and the Next button names the next step.
- **futurecoder: instructions as numbered physical actions.** [futurecoder/screenshot-lesson.png](futurecoder/screenshot-lesson.png).
  - "1. Click anywhere on the shell (the black area). 2. Type `1+2`. 3. Press the Enter key on your keyboard."
  - Code to type is shown in the same dark panel style as the editor ([futurecoder/screenshot-editor-step.png](futurecoder/screenshot-editor-step.png) y≈278-418).
  - *Take:* write every "do this" as numbered physical actions, and show code in the editor's own style.
- **Boot.dev lesson: an "Assignment" that names the buttons, and a "where am I" toolbar.** [bootdev/screenshot-lesson-welcome-python.png](bootdev/screenshot-lesson-welcome-python.png).
  - y≈510-640: a numbered list that names each button as an inline chip ("Press the gray `Run` button…", "Press the gold `Submit` button…").
  - y≈55-100: one dot per lesson in the chapter (the current one ringed), a chapter select, a lesson select and a Next arrow.
  - *Take:* end each step with the exact button names as chips. Our top bar shows the week, one dot per step and Next.
- **Khan Academy: steps inside a challenge, with Next locked.** [khan-academy/screenshot-challenge-waving-snowman.png](khan-academy/screenshot-challenge-waving-snowman.png) y≈1140-1195.
  - Under the editor: "Undo", "Start over", "Step 1/2" with a two-segment bar, and a greyed-out "Next step".
  - The instruction panel is hidden by a donation pop-up. The step text ("Draw the ground…") comes from the page text only.
  - *Take:* split code labs into small steps, and lock Next until the check passes.
- **freeCodeCamp workshop: one tiny step per screen.** [freecodecamp/screenshot-challenge-caesar-cipher-step-1.png](freecodecamp/screenshot-challenge-caesar-cipher-step-1.png) y≈160-280.
  - "Step 1", one paragraph, one instruction, with names and values as code chips.

**How they check understanding.**
- TryHackMe and HTB use short questions after the reading: two options ([tryhackme/screenshot-room-offensivesecurityintro.png](tryhackme/screenshot-room-offensivesecurityintro.png) y≈770-920), or free text with an exact answer and a stated format. The TryHackMe room's page text (not visible in the screenshot, since only Task 1 is open) shows "Enter the green words as the answer (ALL CAPS)" ([tryhackme/page-room-offensivesecurityintro.md](tryhackme/page-room-offensivesecurityintro.md) line 81).
- Raspberry Pi says each project ends with a 3-question quiz (page text only).
- **Gap:** no site's wrong-answer state was captured.

---

## 7. Code lab: how do they lay out instructions, editor and output?

**Short answer.**
- Two working columns.
- The output sits directly under the editor that produced it.
- "Run" and "Check" are separate buttons with different weights.
- On a phone, the instruction never scrolls away from the editor.

![](futurecoder/screenshot-editor-step.png)

- **futurecoder: two columns, one output place.** [futurecoder/screenshot-editor-step.png](futurecoder/screenshot-editor-step.png).
  - Left column (about 46%): the instructions.
  - Right column: a "Run" button top-left above the editor, the editor in the top half and the output shell in the bottom half.
  - No page scroll. Three collapsed help drawers sit under the instructions.
  - *Take:* the base layout for our code lab at 1366-1440 px.
- **freeCodeCamp: three panes on desktop; on a phone, the step docked above the editor.** [freecodecamp/screenshot-challenge-caesar-cipher-step-1.png](freecodecamp/screenshot-challenge-caesar-cipher-step-1.png).
  - Desktop: three equal-height panes (instructions about 37%, editor about 37%, a black console about 25%).
  - "Check Your Code" sits at the editor's bottom left, with reset and help as square icon buttons at the bottom right.
  - Phone ([freecodecamp/screenshot-challenge-caesar-cipher-step-1-mobile.png](freecodecamp/screenshot-challenge-caesar-cipher-step-1-mobile.png)):
    - tabs "Code | Console | Terminal" at the top;
    - the step text in a bordered box above the editor;
    - the check button and the two icons fixed to the bottom.
  - *Take:* the phone pattern (instruction docked above the editor, check button pinned to the bottom). Do not take the empty black third pane on a 1366 px Chromebook.
- **Boot.dev: Submit, Run and Solution under the editor; Lesson and Code tabs on a phone.** [bootdev/screenshot-lesson-welcome-python.png](bootdev/screenshot-lesson-welcome-python.png).
  - A 50/50 split. The editor takes the top 60% of the right half.
  - Under it, three pills: "Submit" (gold, primary), "Run" (grey) and "Solution" (quiet). The output area is below.
  - Phone ([bootdev/screenshot-lesson-welcome-python-mobile.png](bootdev/screenshot-lesson-welcome-python-mobile.png)): two bottom tabs, "Lesson | Code". The lesson text tells the learner to tap "Code".
  - *Take:* "Run" (try it, nothing is recorded) and "Check my code" (it counts) at two weights, plus "Lesson | Code" tabs on a phone.
- **CodeHS IDE: the empty output says what to do.** [codehs/screenshot-ide.png](codehs/screenshot-ide.png) y≈100-560.
  - The output pane's header has a green "Run" and a small reset button.
  - Before the first run, the empty pane shows a play icon, "Ready to run" and "Click Run to see your program here."
  - *Take:* our empty output becomes real text in the page. Today it is a CSS `::before` that screen readers miss (audit §1.3).
- **Khan Academy: the editor and its output side by side at equal height, with the step bar under both.** [khan-academy/screenshot-challenge-waving-snowman.png](khan-academy/screenshot-challenge-waving-snowman.png) y≈775-1195.

**Do not take:** three panes on a 1366 px screen; an empty black console filling a quarter of the width; editors that cut long lines without wrapping (our current bug, audit §1.3).

---

## 8. Errors and hints: how do they help a beginner without giving the answer away?

**Evidence for failure states is thin.**
- No site's real failing run was captured.
- Exercism's post shows only PASSED rows.
- freeCodeCamp's tests read "Waiting:" before any run.
- Boot.dev locks interaction when logged out.
- The only failing row is a CodeHS marketing mock-up.

The structure is still clear.

![](overthewire/screenshot-bandit-level1.png)

- **CodeHS: results as a table, with the failing row first.** [codehs/screenshot-ide.png](codehs/screenshot-ide.png) y≈1000-1330.
  - "Test Cases", with "✓ Check Code" and "Expand all".
  - Three columns: test name in monospace, a pass mark (red ✗ or green ✓) and a one-line message.
  - The failing row comes first and is tinted pale red: "Output doesn't match expected". Passing rows say things like "Looks good!".
  - The grading page's text adds "1/4 passing" and "Expected 6, got 3". The widget itself rendered blank in [codehs/screenshot-grading.png](codehs/screenshot-grading.png) y≈2590-2940, so this is from text only.
  - *Take:* a count at the top ("1 of 3 checks passing"), the failing check first, a cross instead of our dash, and "Expected … got …" in plain words.
- **Exercism: open a row to see exactly what ran.** [exercism/screenshot-forum-editor-test-display.png](exercism/screenshot-forum-editor-test-display.png) y≈625-1925.
  - A "TASK 1" chip, the task name and a green check; then a row "● PASSED · Test 1 · <test name>".
  - Opened, a "CODE RUN" block shows the test's own source code (in Go). The one case that ran, its input name and the exact expected greeting, can be read inside that code; it is not laid out as a plain input / expected table.
  - *Take:* our failing check opens by itself and shows three lines: "We ran: … / Expected: … / Your program printed: …".
- **freeCodeCamp lab: every check is visible before the first run.** [freecodecamp/screenshot-lab-rpg-character.png](freecodecamp/screenshot-lab-rpg-character.png) y≈1500-3100.
  - "Tests:", then 19 numbered rows. Each has a round status icon and one sentence that mixes plain English and code chips.
  - *Take:* list our checks under the instructions from the start, each marked "waiting".
- **futurecoder: help in three drawers, with the solution last.** [futurecoder/screenshot-editor-step.png](futurecoder/screenshot-editor-step.png) y≈455-620; wording from `futurecoder/page-lesson.md`.
  - "Requirements" restates what counts as done.
  - "Assessment" is where the checker explains what's wrong "sometimes".
  - "Hints and Solution": the captured steps have no hints ("This step doesn't have any hints… You can still check the solution if you're really stuck."). That hints come before the solution is read from the drawer's name only (**unverified**).
  - *Take:* three drawers in this order under each challenge, with our own labels (for example "What counts as done", "What the checker found", "Hints, then the answer").
- **CyLab: hints released one at a time.** [picoctf/screenshot-cylab-academy-home.png](picoctf/screenshot-cylab-academy-home.png) y≈2230-2560, left tile.
  - The card runs: topic, difficulty and point chips; the task in one sentence; a set-up block; "Hints" with a single "Reveal hint 1" button; then the answer box and its button.
  - *Take:* "Show hint 1 of 3", with the next hint appearing only after the first.
- **HTB: the hint is always there; the solution needs a switch.** [htb-academy/screenshot-help-modules-paths.png](htb-academy/screenshot-help-modules-paths.png).
  - y≈14570-14800: an "Enable step-by-step solutions" toggle sits above the questions.
  - y≈17060-17320: "Show Solution" and "Hint" sit under each answer box.
  - The article says the hint points you in the right direction without spoiling the answer.
  - *Take:* "Show answer" appears only when a leader turns it on for the class.
- **Khan Academy: a picture of the goal and a line with blanks (text only).** From `khan-academy/page-challenge-waving-snowman.md`.
  - The hint is a screenshot of what the output should look like, plus a code template with blanks: `rect(, , , );`.
  - The help article ([khan-academy/page-help-oh-noes.md](khan-academy/page-help-oh-noes.md)) says only that a helper character pops up when there is a mistake. It does not say where. Its idle icon sits beside "Start over" under the editor ([khan-academy/screenshot-challenge-waving-snowman.png](khan-academy/screenshot-challenge-waving-snowman.png) y≈1145-1180). The error message itself was not seen.
  - *Take:* hint 1 shows the expected output; hint 2 shows the line with blanks (`print(___)`).
- **CodeHS: help arrives with the code attached, and the hint asks a question back.** [codehs/screenshot-ide.png](codehs/screenshot-ide.png).
  - y≈1450-1700: a "Help" thread inside the editor. The teacher's reply names the exact keyword in a code chip, and the composer reads "Message your teacher…".
  - y≈1860-2060: an AI hint that opens with a question about the input's type.
  - *Take:* replace the floating "Ask Sparky" pill on every page with "Ask a leader" inside the code lab, which sends the student's code with the question.
- **OverTheWire: Goal, tools, tip.** [overthewire/screenshot-bandit-level1.png](overthewire/screenshot-bandit-level1.png).
  - "Level Goal" is one paragraph.
  - "Commands you may need to solve this level" is a row of six linked command names.
  - Then "TIP:".
  - The tools are named; the answer is not.
  - *Take:* three blocks in that order (what you are trying to do, the tools you might use, one tip) on every cybersecurity task (cipher, PIN vault, phishing inbox), with our own headings.
- **TryHackMe: a hint that notices what the learner did.**
  - The room's question card has a square bulb button left of the answer button ([tryhackme/screenshot-room-offensivesecurityintro.png](tryhackme/screenshot-room-offensivesecurityintro.png) y≈950).
  - A drawn marketing tile on the home page (with a mascot beside it, which we do not take) shows a hint toast that names the command the learner ran three times and says they are close ([tryhackme/screenshot-home.png](tryhackme/screenshot-home.png) y≈2775-2975). It is a mock-up, so whether the live product says this is **unverified**.
  - *Take:* hints say what the kid did ("you printed `name`, not the value in it"), not what to type.

---

## 9. Success: how do they show "you got it" and move you on?

- **Exercism: a one-line pass banner with the next link on the right.** [exercism/screenshot-home.png](exercism/screenshot-home.png) y≈1655-1690, inside the product image at y≈1510-2080.
  - A full-width pale-green banner with a tick says the exercise is complete. A right-aligned "Discover more exercises →" sits on the same line.
  - The title gets a green "Completed" pill.
  - Below, a result card and a submission row show "PASSED" (with a dot) and "ANALYSING" (with a spinner) as short uppercase words.
  - *Take:* our pass state is one banner line ("All 3 checks passed") with "Next: Drill →" on the right. Status words always carry a dot or icon, never colour alone.
- **HTB: a toast that doesn't block, and answered questions collapse.** [htb-academy/screenshot-help-modules-paths.png](htb-academy/screenshot-help-modules-paths.png) y≈16630-16700.
  - A small top-right toast says the answer is correct, with a close X.
  - The answered "Question 1" has collapsed to one row; "Question 2" is open.
  - "Mark Complete & Next" saves the section and opens the next one.
  - *Take:* a short, non-blocking toast; solved items collapse; one button saves and moves on.
- **Khan Academy: Next is visibly locked until you pass.** [khan-academy/screenshot-challenge-waving-snowman.png](khan-academy/screenshot-challenge-waving-snowman.png).
  - "Next step" is greyed out at y≈1150-1180.
  - A fixed "Up next: Lesson 3" button sits at the bottom right (y≈1455-1495).
  - *Take:* the Next button exists but is locked, so the kid always knows there is a checkpoint.
- **TryHackMe home: what went well, and what to improve, as separate lines.** [tryhackme/screenshot-home.png](tryhackme/screenshot-home.png) y≈3170-3370, left tile.
  - A "Win" card with a green tick line, stacked over "Improvement" cards.
  - *Take:* a graded project shows one "Did well" line and one "Try next" line, kept apart.
- **Raspberry Pi: the Next button says where you are going** ("Sums and dates ›", [raspberrypi-projects/screenshot-project-step-hello-world-1.png](raspberrypi-projects/screenshot-project-step-hello-world-1.png) y≈3424-3472).
- **futurecoder:** the scraped page text holds a "Great! Python evaluated `1+2` and got the result `3`…" block after the instructions ([futurecoder/page-lesson.md](futurecoder/page-lesson.md) lines 13-15) that is not drawn in the screenshot. So the next part of the lesson is revealed below once the step passes. That is inferred; the reveal and its styling were not seen.

**On our site today:**
- "Next: Drill" shows as a ghost button while two challenges are still unsolved (audit §3.7).
- The "+40 XP" toast lands on top of the note box (audit §3.10).
- The project header does not change after Turn in (audit §3.10).

---

## 10. Turn-in and feedback: how does work get submitted, graded and returned?

**Evidence is partial.** No live grading tool and no student "graded" screen were seen. The evidence is product images on public pages (Exercism home, CodeHS marketing) and a help article (code.org).

![](codehs/screenshot-grading.png)

- **freeCodeCamp lab: the brief is the rubric.** [freecodecamp/screenshot-lab-rpg-character.png](freecodecamp/screenshot-lab-rpg-character.png) y≈160-1100.
  - The order is fixed:
    1. "Objective", one sentence: pass all the tests to finish.
    2. "User Stories", 5 numbered items, with the exact required strings as code chips.
    3. An example of the exact output.
    4. "Tests", 19 numbered rows.
  - *Take:* our project page uses one numbered list. Check N, rubric line N and brief step N are the same thing. This fixes the "2 questions vs 3 questions" conflict (audit §3.10).
- **Exercism: every submission is a row with a status and a time.** [exercism/screenshot-home.png](exercism/screenshot-home.png) y≈1850-1890.
  - "Iteration 3 · latest · Submitted … 2 mins ago · PASSED · ANALYSING", then "See all of my iterations →".
  - *Take:* after Turn in, a receipt row: "Turn-in 2 · latest · Tue 4:05 PM · Waiting for grade". It later reads "Graded 3 of 4".
- **Exercism mentoring: feedback attached to a line and to an attempt.** [exercism/screenshot-home.png](exercism/screenshot-home.png) y≈2936-3836.
  - Code with line numbers. Line 7 is highlighted, with a "+" button in the gutter for commenting on that line.
  - Numbered attempt circles (2-12) run along the bottom: the current one is ringed, some carry small comment counts, and Previous / Next sit beside them.
  - The right column is a timeline mixing system events ("Iteration 3 was submitted", auto-feedback received) with messages.
  - The composer's Send button stays disabled until there is text, with a one-line conduct rule under it.
  - *Take:* leaders comment on a line ("line 4: add a colon"), and students step through Try 1 / Try 2.
- **CodeHS: grading is one tab beside the student's work.** [codehs/screenshot-grading.png](codehs/screenshot-grading.png) y≈610-1150 (a marketing mock-up).
  - A tab strip heads the panel: run code, test cases, assignment, docs, **grade**, more. The student's program itself is not in the image; that it sits behind the "run code" tab is inferred.
  - "CURRENT GRADE — Finalized as of <date>", with a boxed "4 Out of 4".
  - One-click "Award Full Credit" and "Give Zero".
  - "Score [4] out of 4", a "Student Feedback" box and a private "+ Add Teacher Notes".
  - Two outcomes: "Mark Finalized" and "Mark Needs Work".
  - "Canned Responses", with "+ add custom canned response".
  - *Take:* the grade panel shows the current status at its top and changes it on save. Two outcomes, in our own words: "Save grade" and our existing "Send back to fix". Leaders get saved replies.
- **CodeHS: what changed since you last looked.**
  - An "Assignment Action Feed" lists one row per event: name, date and time, "made a new submission for <project>", and a SUBMISSION or VIEW tag ([codehs/screenshot-grading.png](codehs/screenshot-grading.png) y≈1330-1715). The rows are dated 2020.
  - Code history marks a sudden 24-line jump as "Pasted" ([codehs/screenshot-ide.png](codehs/screenshot-ide.png) y≈2215-2380).
  - *Take:* a leader feed ("Nova7 turned in Week 1 project · Tue 4:05 PM"). The pasted flag is optional and for leaders only.
- **code.org: "turned in" and "checked" are different states.**
  - Teacher actions show as corner marks on a grid cell: "Needs feedback", "Marked as 'keep working'" and "Feedback given" ([code-org/screenshot-teacher-progress-help.png](code-org/screenshot-teacher-progress-help.png) y≈2400-2525 for the key, y≈3340-3500 for the marks on cells; see §11).
  - *Take:* a student, a parent and a leader can all tell "turned in" from "checked by a leader".

---

## 11. Leader view: how do teacher dashboards show who needs help?

![](code-org/screenshot-teacher-progress-help.png)

- **code.org: one grid, with a printed key.** [code-org/screenshot-teacher-progress-help.png](code-org/screenshot-teacher-progress-help.png).
  - y≈2290-2890:
    - The left sidebar is grouped under small-caps labels: class sections, course content, performance, classroom.
    - "Icon Key" is shown in three boxes:
      - completion states: — no online work, ○ in progress, ● submitted, ✓ validated;
      - teacher actions: needs feedback, marked "keep working", feedback given;
      - level types.
    - The grid has one row per student and one column per lesson, with a "Sort by: Family Name" dropdown above the student column.
  - y≈3280-3535: clicking lesson 3 expands it into 3.1-3.9 under a coloured header. The cells show filled and outlined dots, a "keep working" arrow and corner flags.
  - The article text says:
    - clicking a student's name adds "Time spent" and "Last updated" rows;
    - clicking a cell opens that student's work.
  - *Take:* our Class page is students × 6 weeks, each week expandable into its 5 tasks, with the key printed above the grid.
- **CyLab: four counters ending in "haven't started".** [picoctf/screenshot-cylab-academy-home.png](picoctf/screenshot-cylab-academy-home.png) y≈2815-3145, bottom-right tile.
  - The class name, and "INVITE CODE" in a monospace box with "Copy".
  - Tabs: Members / Assignments / Event Scoreboards.
  - "Class Progress": Registered 21 · Solved anything 19 · Solved in the event's last 7 days 19 · Haven't solved yet 2. Above it, a "Class Averages" panel (class average, standard deviation, lowest, highest) in monospace numbers.
  - *Take:* a counter row at the top of our Class page, ending in "Not started: N". Each number opens the list of names.
- **CodeHS gradebook: "needs grading" is its own cell state.** [codehs/screenshot-grading.png](codehs/screenshot-grading.png) y≈1900-2185.
  - Students × assignments (a marketing mock-up). Each cell is a filled tile with a percentage; one tile shows an edit icon and one is pink. The colour key above the grid has no labels, so "edit icon = waiting for a grade" is inferred (**unverified**).
  - *Take:* one click from the grid cell into grading.
- **Codecademy filters: a result count beside the heading.** [codecademy/screenshot-catalog-python.png](codecademy/screenshot-catalog-python.png) y≈735-1660, left column.
  - "Filters · 132 results", four checkbox groups (level, price, type, time to complete), and a greyed "Clear filters" button at the end (y≈1625-1655). Whether the count updates live was not tested.
  - *Take:* leader-only filters on the Class page: "Not started this week", "Needs grading", "Absent". Never on student screens.
- **OverTheWire: the connection details are always on screen.** [overthewire/screenshot-bandit-level1.png](overthewire/screenshot-bandit-level1.png) y≈110-175.
  - A box above the level list holds the host and port.
  - *Take:* the class code and the room in one fixed box in teach mode and on the projector view. Today the run sheet says the code is "under Class" (audit §4.1).

---

## Patterns that repeat across the strongest sites

These feed the Phase 3 visual system.

- **Inside the product there is almost no decorative art.** The lesson, exercise, login and teacher screens captured (TryHackMe room and login, futurecoder, freeCodeCamp, HTB section, code.org grid) are type, rules and controls only. The exceptions: Boot.dev's lesson keeps its cracked-stone texture and a row of game-item icons ([bootdev/screenshot-lesson-welcome-python.png](bootdev/screenshot-lesson-welcome-python.png) y≈55-100), and the Raspberry Pi step has one illustration in its header ([raspberrypi-projects/screenshot-project-step-hello-world-1.png](raspberrypi-projects/screenshot-project-step-hello-world-1.png) y≈205-475).
  - On marketing pages, real product screens stand in for art at Exercism (one of two shown legibly) and CyLab (small, click to expand). TryHackMe's home tiles and all of CodeHS are drawn mock-ups of the product, not screenshots.
  - Decorative art is still common on marketing pages, so "no art" is our choice, not an industry rule: TryHackMe has a 3D character in the hero and 3D art on all 22 path cards; HTB has character art on its cards; Boot.dev has a fantasy texture and a mascot; Exercism has a cartoon in its hero; code.org has an illustration on every course card.
- **Monospace only for data and labels:** numbers, dates, codes, counts and type tags. Examples: CyLab's numbers, section labels and invite code; Codecademy's type strip; Exercism's PASSED; Girls Who Code's impact numbers. Body text and headings stay in a plain sans.
- **Status is a word plus a shape plus a colour.**
  - Exercism: PASSED with a dot, ANALYSING with a spinner.
  - code.org: a printed key of shapes.
  - CodeHS: ✗ and ✓ beside a message.
- **Product screens use small radii and thin borders.**
  - freeCodeCamp: 0 px corners.
  - Codecademy: 4 px corners and 1 px borders.
  - TryHackMe: 5 px on buttons, 10 px on cards (`tryhackme/branding-home.json`).
  - CyLab: 0 px buttons, 8 px cards.
  - CodeHS mock-ups: 1 px borders and 11-13 px table text.
  - Big soft radii appear in marketing shells, for example CodeHS's 18 px cards and fully rounded buttons around those mock-ups.
- **Every unit shows its size before you open it.** HTB shows "N Sections"; Boot.dev "11 lessons"; freeCodeCamp "0 of 149 steps"; Codecademy "16 hours".
- **One primary action per region.** The second action is outlined. The third (Solution, Skip, Log in) is quiet.

---

## What this means for SparkWrist

These are the 10 most important changes, in order. Each is tied to a finding in `../site-audit.md` or `../journeys.md`, and to the references it borrows from.

1. **Rebuild the home first screen around facts and adults, not art.**
   - What changes:
     - The H1 says what SparkWrist is and who it is for.
     - The line under it reads: "Free · Grades 6-8 · After school at Bridgeland High School · <weekday>, <six dates>, <drop-off and pick-up time>".
     - A bordered box names Gagan Aduri, Krishay Kondapalli and Woody Liu, and both supervising adults by full name (Mr. Thomas Mosely, Mr. Rayvan Watson).
     - One parent button, "Sign up (free)", with a one-line time cost under it in our own words, measured on the real form.
     - The four safety statements become a band on the home page.
     - FAQ answers are open.
     - The islands, robot, wave, topic marquee, stock animation and fake browser frame are deleted.
   - Ties to: audit §0.1, §0.2, §1.1, §2.1, §2.4, §5 rows 1-4; journeys A1, A3, A7, A8, A10, A11.
   - Borrowed from: CyberPatriot (dates as the hero), Exercism (trust box), Girls Who Code (one paragraph), Code Club (safeguarding band), Boot.dev and freeCodeCamp (cost in or under the button).
   - **Blocker, partly answered:** the site has no weekday, dates or pick-up time. The owner's own FBLA deck does state some of them: "Mondays and Tuesdays at 2:55 PM in Room 2008", 55 minutes, pick-up at 3:50, for Sprague Middle School students (`deck/v3/slides/s03.js:33,59`, `s06.js:55`, `s08.js:35`, `s09.js:104`). Still missing: the six calendar dates. Still to confirm: whether a student comes both days or one, since the app plans one 55-minute session per week (audit §5).
2. **Give parents and students separate doors.**
   - What changes:
     - The hero has a filled "Sign up (parents)" and an outlined "Student log in", in that order.
     - "Make your account" is not on public pages; a student creates an account in the room, with the class code.
     - Leader sign-up moves off the student login card.
   - Ties to: audit §0.3, §2.1 (button order), §2.8, §2.9; journeys A2, A2a, B1, B2.
   - Borrowed from: HTB (two equal doors), Code Club (verb navigation), CyberPatriot (two header buttons), Girls Who Code (adult or student before any field).
3. **Make sign-up a short form plus a receipt, not a checkout.**
   - What changes:
     - The dates and place show above the fields.
     - Siblings are entered one way only.
     - The "Your sign-up … Free" price box goes.
     - The permission slip becomes step 2 of the same flow, with its status shown.
     - The success page restates date, time, place, what to bring and the permission-slip status as whole sentences.
     - A confirmation email is sent.
   - Ties to: audit §2.5, §2.6; journeys A9, A12, A13.
   - Borrowed from: freeCodeCamp and Code Club for size only. **No reference covers the receipt or the confirmation email (evidence gap).**
4. **One six-week list, used everywhere, with one task order.**
   - What changes:
     - Six rows, each "Week N · project name · Python or Cybersecurity tag · 5 tasks · 55 min", with a status word and one dot per task.
     - The same component is used on the public curriculum page, the student dashboard and the leader's weeks page.
     - The five tasks appear in one order in the accordion, the lesson steps and the run sheet.
     - Colour means status, and nothing else.
   - Ties to: audit §0.4, §0.5, §0.7, §2.1 ("six projects" shown as 3 cards), §3.1, §3.4, §3.5, §5 row 5 (55 vs 60 minutes); journeys A5, A6, B4, B8.
   - Borrowed from: Boot.dev (syllabus rows), freeCodeCamp (type tags and "N of M"), HTB (section glyphs), Exercism (dots per task), Codecademy (pinned footer).
5. **The student dashboard opens on "continue where you left off".**
   - What changes:
     - One resume card names the exact task.
     - The six-week list follows.
     - A new grade shows at the top, not 2370 px down.
     - No 840 px map, and no "0 of 12" wall on day one.
   - Ties to: audit §3.1, §3.2; journeys B4, B21, B22.
   - Borrowed from: Codio (resume card), CyLab (sidebar checklist), Raspberry Pi (six-slot path row).
6. **Lessons get a step bar and a check at the end of each task.**
   - What changes:
     - A fixed bar: "← Previous · Step 3 of 11 · Next: <step name> →".
     - Each step is numbered physical actions plus a "You should see:" box.
     - Steps 8-11 ("Open the X task") are removed; the week's task list already does that job.
     - The classroom-only warm-up is marked as in-room only.
     - In the quiz, a wrong answer shows a hint and allows a retry before the right answer is revealed.
   - Ties to: audit §3.6, §3.9; journeys B5-B8, B15.
   - Borrowed from: HTB (bottom bar), Raspberry Pi (instruction boxes, Test box, named Next), futurecoder (numbered actions), TryHackMe (question card at the end of each task), Khan Academy (locked Next).
7. **The code lab's checks say what was expected.**
   - What changes:
     - Checks are listed under the instructions before the first run, each marked "waiting".
     - After "Check my code": "1 of 3 passing", the failing check first with a cross, opened to show "We ran / Expected / Your program printed".
     - "Run" and "Check my code" have two different weights.
     - Hints are numbered and revealed one at a time; "Show answer" appears only when a leader enables it.
     - Output sits directly under the editor, lines wrap, and the empty state is real text.
     - Next is locked until the challenge passes.
     - "Ask a leader" inside the editor sends the code with the question, and replaces the floating chat pill on every page.
   - Ties to: audit §1.3, §1.4, §3.7; journeys A14, B9, B10.
   - Borrowed from: CodeHS (test table, help thread), Exercism (expanded case), freeCodeCamp (tests listed before running), Boot.dev (Run, Submit, Solution), CyLab ("Reveal hint 1"), HTB (solutions toggle).
8. **Completion matches the promise, and status updates in place.**
   - What changes:
     - A week is finished when its project is turned in, plus only the tasks the 55-minute plan actually includes. That rule is stated in one sentence on the week page.
     - The certificate requires the six projects.
     - "Turn in" updates the task header, the week bar and the dashboard at once, and adds a receipt row.
   - Ties to: audit §0.6, §3.2, §3.8 (drill skipped in class but required), §3.10, §3.15, §5 row 8; journeys B13, B20, B21.
   - Borrowed from: Exercism (completion banner and submission row), HTB ("Mark Complete & Next", questions required to pass), freeCodeCamp (one-sentence objective: pass all the tests).
9. **In grading, the rubric is the check list.**
   - What changes:
     - One criterion per rubric line, numbered the same as the brief and the checks.
     - Checks that already passed are pre-ticked.
     - Two outcomes: "Save grade" and our existing "Send back to fix" (not the reference's wording).
     - Saved replies for each rubric line, and comments on a line of code.
     - On save, the header status changes to "Graded" and the confirmation shows at the top.
     - Code wraps instead of being cut off.
   - Ties to: audit §3.10 (numbering disagrees three ways; rubric line 4 holds two criteria), §4.2, §4.3; journeys B22, C6-C10.
   - Borrowed from: freeCodeCamp (lab brief order), CodeHS (grade panel and saved replies), Exercism (line comments).
10. **The leader Class page answers "who is behind?" on one screen.**
    - What changes:
      - A counter row: "Here today · Code lab done · Project turned in · Not started: N", each number clickable.
      - A grid of students × weeks. Each week expands into its 5 tasks.
      - A printed key: not started, working, turned in, checked, needs a look, sent back.
      - Filters for "Needs grading" and "Not started", and a last-active date per student.
      - The class code in a monospace box with Copy, also pinned in teach mode.
    - Ties to: audit §0.8, §4.1, §4.4, §4.5; journeys C2, C3, C4.
    - Borrowed from: CyLab (counters and invite code), code.org (grid and key), CodeHS (gradebook and event feed), Codecademy (filters), OverTheWire (fixed connection box).
