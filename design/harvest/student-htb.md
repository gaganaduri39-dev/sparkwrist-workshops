# HTB Academy: student and leader screens (harvest for the app rebuild)

What this is: our notes on how Hack The Box Academy lays out its learner screens and its team-admin tools, and exactly how each maps onto SparkWrist. We take structure, order, states and behaviour. We do not take HTB's colours, fonts, art, cube currency, points, streaks or words.

Read with: `design/system.md` (our tokens, components, banned patterns) and `design/research/htb-academy/DESIGN.md` (the earlier capture this file builds on).

## 0. How this was captured, and its limits

- **Firecrawl was out of credits** for this run (daily allowance spent; resets 2026-12-21 17:42 UTC). help.hackthebox.com, academy.hackthebox.com and www.hackthebox.com are also blocked by this session's network, so no live fetch was possible.
- So this file is built from:
  1. **The earlier Firecrawl capture** in `design/research/htb-academy/` (19 Dec): the public module page (`raw/linux-fundamentals.html`, the real markup with utility classes), the catalogue, and HTB's own help article "Academy Modules & Paths" as a 1920 x 19436 full-page screenshot. That article now documents **Academy 2.0** (the redesign launched 5 Nov 2025; the old interface has since been retired, per HTB's changelog).
  2. **15 crops** of that article's embedded product screenshots, cut at full resolution and looked at one by one: `design/research/htb-academy/raw/crops/` (git-ignored). Names are used below as "crop: x".
  3. **Web search summaries** of HTB help articles and changelogs on Academy for Business, Academy Labs, Spaces, progress widgets and Pwnbox (sources listed per screen).
- **Measured values**: sizes from the module page markup are exact (they are utility classes such as `p-32`, `font-size-16`, `mb-8`). Values read from the help-article crops are **estimates**: those embeds are downscaled to about 40-50% of the real UI, so pixel sizes below are given as "about". Colours were sampled from the crops.
- **Admin screens**: no screenshot was reachable. Section 6 is from HTB's help and changelog text only. Treat its layout as a description, not a measurement.

| Source | URL | Used for |
|---|---|---|
| Help: Academy Modules & Paths (2.0) | https://help.hackthebox.com/en/articles/12741910-academy-modules-paths | Dashboard, module page, ToC, section reader, target panel, questions, hint, solutions, notes, cheat sheet, bottom bar |
| Public module page | https://academy.hackthebox.com/course/preview/linux-fundamentals | Exact markup sizes; section list; module summary |
| Help: Managing an Academy Lab | https://help.hackthebox.com/en/articles/6982956-managing-an-academy-lab | Admin: spaces, seats, playlists, requests, progress |
| Help: Academy Lab user's guide | https://help.hackthebox.com/en/articles/8227334-academy-lab-users-guide | Learner side of an assigned lab |
| Help: Lab reporting and activity | https://help.hackthebox.com/en/articles/5595658-lab-reporting-and-activity | Content progress / user progress widget, activity timeline |
| Changelog: Spaces reporting | https://roadmap.hackthebox.com/changelog/check-out-the-latest-spaces-reporting-for-enterprise-platform-admins | One page to monitor all spaces |
| Blog: Product updates Q4 2023 | https://www.hackthebox.com/blog/product-updates-q4-2023 | New "User progress" and "Content progress" tabs |
| Help: Introduction to Pwnbox | https://help.hackthebox.com/en/articles/5185608-introduction-to-pwnbox | Pwnbox in-section, time left, full screen |
| Blog: Academy 2.0 beta launch | https://www.hackthebox.com/blog/htb-academy-2-0-beta-launch | What changed in 2.0 |

---

## 1. Student dashboard

**Source:** help article, crop `c_dash_x2.png`; help text "Currently Enrolled Path", "Continue".

### Element tree

```
app bar (one row)
  logo | Dashboard (active, accent underline) | Library | Resources ▾      search · announcements · apps · help · plan chip · avatar
body: two columns, about 64 / 36
  left column
    tab row: Exam Progress | Enrolled Path (active, underline) | Modules in Progress
    panel "enrolled path"
      header row: thumbnail 48 | tags ("Enrolled", "Job role path") | title "SOC Analyst" | meta: level · time "23d 5h" · "15 Modules" | progress bar + "1/25" | chevron
      inner panel "Modules"                                    "0/16 Modules" (right)
        scrolling list (about 5 rows visible), each row:
          small art 24 | category tag line | module title (2 lines max) | striped bar + "0%" | chevron
      footer row (right-aligned): "See Full Path" (text button) · "Continue Learning" (primary)
  right column
    profile panel: name, avatar, plan, cube balance, vouchers
    weekly streak panel: streak number, "This week" shields, "0/30 points" + bar
    "Academy General Progress": 2 x 2 tiles (Offensive 32.7% / Defensive / General / Purple), each a tag, a big percent, a bar
```

### Measured / observed

- Page `#111927`, panels `#1A2332`, inner panel one step darker, 1 px border about `#263042`, radius about 8-10 px. No shadows.
- Module rows about 52-56 px tall (real UI), dividers are spacing, not lines.
- Progress bars are thin (about 4 px) and **striped** for the unfilled part; the count sits right of the bar in a mono face ("0%", "1/25").
- One primary button on the whole screen: "Continue Learning", bottom right of the path panel.

### Behaviour

- "Continue" / "Continue Learning" opens the exact section the learner left (help: "pick up exactly where you left off").
- Tabs switch the left panel only; the right column stays.
- Enterprise version (changelog "Jump back into training in one click"): a "Resume activity" block shows the **last three in-progress items** at the top of the dashboard.

### SparkWrist version: student home

- Keep: **one "Continue" block first**, opening the exact lesson or lab the student left. Under it, **the six weeks as a list of rows** (our "path panel"): week number, title, "2 of 5 done" in words plus our 6 px bar, status label, chevron. The current week gets `.is-here` (pale blue row, bold title, here-dot). One primary button for the page: "Continue: Week 3, Lesson 2".
- Keep: the right column, refined to three quiet panels: **Next workshop** (day, time, room), **Waiting on a leader** (turned-in project: "Turned in · Waiting for a grade", or "Graded 3 of 4" with the leader's note), **This week** (tasks done, as words and one bar). At phone width the right column drops under the week list.
- Refine: counts in Mona Sans, "2 of 5 tasks done", never "0%" or mono. Solid bar, no stripes.
- Drop: tabs (we have one course), the profile panel, plan chip, cube balance, vouchers, the streak panel and shields, the 2 x 2 percent tiles (a big stat strip), module art thumbnails, category tags on every row.

---

## 2. Module page (overview, section list, progress)

**Sources:** public module page markup; help crops `b_unlock.png`, `c_pathpage.png`, `d_toc_beta.png`.

### Element tree (Academy 2.0, crop `b_unlock.png`)

```
header band (two columns about 55 / 45)
  left
    tag line: tier tag · category tag
    H1 (3 lines at this width)
    meta row: "Hard | Tier 3 | Estimated 8 hours"   (divided by thin vertical rules)
    rating row: stars · "6 Reviews" · "Last Updated 3 years ago"
    actions: "Start Module" (primary) · heart (save)
  right: one large art panel
segmented tabs: "Progress" | "Module Details" (active = filled segment)
"Module Includes" row: ≡ 15 Sections · 11 Interactive Exercises · 2 Assessments · Badge of Completion · 100 Cubes
"Module Description" (H2) ... prose
```

Path variant (crop `c_pathpage.png`): same header, plus a **progress block under the meta row**: label "Path Progress" left, "33.1% Completed" right in the accent, then a full-width bar; then "Enroll Path" (outline), then the Progress / Path Details segmented tabs.

### Exact sizes from the public module page markup

| Element | Class / value |
|---|---|
| Body layout | Bootstrap row: content `col-xxl-6 col-lg-7`, section list `col-lg-5 offset-xxl-1 position-sticky top-0` (the list **sticks** while the summary scrolls) |
| H1 | `font-size-42-lg` (42 px desktop), `font-size-24` mobile, bold, white |
| Summary line under H1 | 18 px, `mt-lg-24 mb-8` |
| H2 ("Summary", "Sections") | 32 px desktop / 24 px mobile, bold, `mb-24` |
| Prose | 16 px |
| Section list row | `li.font-size-16.mb-8`: 16 px text, **8 px between rows**, glyph then title, glyph `mr-8` |
| Row glyph | book = reading section ("Document" tooltip, blue); cube = interactive section (green) |
| First row chip | "PREVIEW": 12 px, letter-spaced, light weight, blue on a soft blue tint (we ban this style; see below) |
| "Created by" line | 14 px, `mb-24` |
| Buttons | `btn ... rounded` (6 px), "Start Module" primary, "HTB Academy Business" transparent secondary, 16 px gap (`ml-xs-16`) |
| Path cards | `card p-32` (32 px padding), `rounded-lg`, `border-1 border-gray-medium`, art `col-lg-4` + info `col-lg-8` |
| Tags | `badge` + soft tint, 4 px radius |

### Table of Contents (the section list once inside, crops `d_toc_beta.png`, `a_toc_legacy.png`)

```
panel title "Table of Contents"                               × (close)
chapter card (one per chapter; bordered, radius about 8)
  header row: number disc (1) | chapter title | "2 Sections" (muted) | chevron
  expanded body: one row per section
    type glyph in a small disc | small type word ("Article" / "Interactive") over the section title | status right ("In progress" in the accent)
    current row: background one step lighter (#242F40 on #182232)
    done row: a filled check disc replaces the type glyph; title stays muted
  chapter header also gets a check disc when every section in it is done
```

- Chapters are numbered 1-4, each a separate bordered card with about 12-16 px between cards.
- A chapter's section count is in the header ("7 Sections"), so size is visible before expanding.
- Only the current chapter is open by default.

### States

| Item | Not started | Current | Done |
|---|---|---|---|
| Section row | muted title, type glyph | lighter row fill, white title, "In progress" right | check disc, muted title |
| Chapter header | number disc | number disc, open | check disc next to the chevron |
| Path progress | bar empty, "0% Completed" | bar part-filled | full |

### SparkWrist version: week page

- **Header (no art):** breadcrumb "Weeks / Week 3", H1 "Week 3: Secret codes", one meta line in words "5 lessons · 1 code lab · 1 project · about 45 min", then our progress block "2 of 7 done" + bar, then **one** primary button that changes with state: "Start week" / "Continue: Lesson 3" / "Review week".
- **"This week you will"**: 4-6 plain bullets plus one sentence on how you finish ("You finish the week by turning in your project"). This is HTB's "In this module, we will cover:" and the strongest public-page pattern.
- **Outline = our ToC.** One list for the week, grouped in at most three groups (Learn, Practise, Make). Each row: a **type word** ("Lesson", "Quiz", "Code lab", "Project"), the title, the status label right (`Done` / `In progress` / `Not started`), whole row is the link. Current row: `.is-here` (pale blue, bold, here-dot), never a stripe. Group header shows its count in words ("3 lessons").
- From 900 px: outline in a sticky right column (HTB `col-lg-5 position-sticky`), the "you will" text and the leader's note for the week on the left. Under 900 px: outline first, text after.
- Drop: the art panel, stars and reviews, "Last updated", heart, tier and category tags, "Module Includes" glyph strip with cubes, "Badge of Completion", "PREVIEW" chip (letter-spaced pill), check discs in a coloured circle (use our status label with its check mark instead), striped bars, percent text.

---

## 3. Section reader (lesson) with questions

**Sources:** help crops `e_notes.png` (reader layout), `b_target_docker.png`, `b_target_running.png`, `b_spawn_reset.png`, `c_hint.png`, `c_solutions.png`, `c_settings.png`, `a_markbar_x2.png`; help text.

### Element tree

```
reader top bar (one row, replaces the app bar)
  ← back | module thumb | module title + "0%" with a thin bar under it | heart          cheat sheet · notes · help · ToC (icon buttons)
content column (left, about 60% when a side panel is open; centred when closed)
  "Section 1 / 12"   (small, muted, mono)
  H1 section title
  prose: paragraphs, numbered lists, tables (striped rows), code blocks, quote boxes (slightly lighter fill)
  [interactive sections only] questions area at the bottom:
    target panel
    solutions toggle row
    question card 1..n
fixed bottom bar
  "← Previous" (outline, small)       "Section 3 / 16" (centre, muted mono)       reward chip "+10" · "Next" (outline) · "Mark Complete & Next" (primary)
side panel (right, opened from the top bar icons): Notes or Table of Contents or Cheat sheet (modal)
```

### Question card (crops `c_hint.png`, `c_solutions.png`)

```
card (bordered, radius about 8, fill #172131 on page #0F1826)
  header row: "Question 1" (muted, small) ................. reward chips (+1 cube, +10 points) · chevron (collapse)
  body (padding about 16-20 real px)
    question text (2 lines max at this width, 14-15 px)
    answer row: text input "Write your answer" (fill #1D2938, no visible border, about 40 px tall, takes ~80% width) | "Submit" button with a flag glyph (about 80 px wide, dimmed #394659 until input has text)
    action row (left): "Show Solution" (outline, eye glyph; only when solutions are on) · "Hint" (outline, bulb glyph)
```

- Hint sits **under** Submit in the current UI (the help text still says "immediately to the right of the Submit button": older layout). Both are small outline buttons with 8 px between.
- Answered: the card collapses to its header row, the reward chip stays; the next unanswered card is open.
- Optional exercises: no Submit; a "Reveal" button shows the answer.

### Target panel (interactive sections)

| State | Shows (crops) |
|---|---|
| Not started | Card "Target(s)" + one line "Spawn the target system to get IPs and answer questions"; right: primary "⏻ Spawn the target system" |
| Running | "Target(s)" left; right: "Time left: 90 min(s)" in a small boxed mono read-out · add-time (+) · reset (circular arrow) · stop (red square ×). Below: copy glyph + IP:port in the accent colour, host name in muted caps |
| Expired / reset | Data is lost; one active target per learner; spawning a new one stops the old |

### Solutions switch

- Global: Account settings → row "Show Solutions" / "Enable step-by-step solutions for all questions" + switch (crop `c_settings.png`).
- In the section: a full-width row above the questions, "Enable step-by-step solutions" with a switch. On = each question card gains "Show Solution".

### Feedback states

| Moment | What happens |
|---|---|
| Typing | Submit enables |
| Correct | Top-right toast: dark card, green left bar, "Success" / "The answer you provided is correct!", close ×; card collapses; reward chip counts |
| Incorrect | Toast in red ("Incorrect answer" type message); input keeps the text so it can be edited |
| Hint | Opens a small popover/inline text with a nudge, no spoiler |
| Mark Complete & Next | Saves, adds a check to the ToC row, opens the next section. Interactive sections need every question answered first (help: "Answering Questions is mandatory to pass a section") |
| Next (without completing) | Moves on; the section stays incomplete |

### Bottom bar measurements (crop `a_markbar_x2.png`, real UI about 2x the embed)

- Height about 56-64 px, fill one step lighter than the page with a 1 px top rule. Full width, fixed.
- Left: "← Previous" outline, about 36 px tall. Centre: "Section 3 / 16" mono, muted. Right group, 8-12 px gaps: reward chip (round, tinted), "Next" outline, "Mark Complete & Next" filled accent, all about 36 px tall, radius about 4-6 px.

### SparkWrist version: lesson and quiz

- **Reader top bar:** "← Week 3" | "Lesson 2 of 5" | right: "Outline" button (opens the week outline as a side panel, our ToC) and "Ask Sparky". No thumbnail, no heart, no icon-only buttons without labels (icon + word, or word).
- **Content:** `--w-read` 672 px column. Above the H1, the position in words: "Lesson 2 of 5" in Mona Sans 14 px ink-2, not mono. Quote/try-this boxes use `.tint-blue` (sky), no edge stripe.
- **Questions = our quiz block at the end of a lesson.** One card per question, stacked:
  - Header: "Question 1 of 3" left; status label right (`Not started` → `Done` with check). No reward chips.
  - Body: question text 16 px; for typed answers our labelled field (label above, not placeholder-only) and a primary "Check answer" button beside it (stacked under 600 px). Button is disabled until there is text, with help text "Type an answer first" for screen readers (`aria-describedby`).
  - For multiple choice: radio rows (44 px targets) and the same "Check answer".
  - Under it: our hints component (4.9): "Show hint 1 of 2" secondary small button, hints revealed one at a time. "Show answer" only appears when the leader turns it on for the class (HTB's solutions switch, moved to the leader).
  - **Correct:** the card's status turns to `Done`, a green pass line "Right. 7 is the key." appears in the card (`--green-50`, check mark, full sentence), the card collapses to its header after a moment only if the next question is below; focus moves to the next question. No toast in the corner: feedback stays where the eyes are.
  - **Not yet:** red-50 line inside the card, "Not quite. Check the shift again." Keep the typed answer, focus back in the field. Never "Incorrect" or "Failed".
- **Fixed bottom bar:** "← Previous" (secondary) | "Lesson 2 of 5" centre | "Next" (quiet text button) and **one primary "Mark done and next"**. It is disabled until every question in the lesson is Done, with the reason as text beside it at desktop ("Answer the 3 questions to finish") and under the bar on phone. 56 px phone / 64 px desktop, white with a 1 px `--line` top rule, no shadow. The content gets bottom padding equal to the bar so nothing hides under it.
- **Notes panel:** skip for now (kids, 45 minutes). If added later: per-week notes in the side panel, autosave (HTB's manual "Save Note" loses work).
- **Cheat sheet:** yes, one per week as a side panel/modal: two-column table "Code" / "What it does" (our table, code in the code font), with "Print" instead of "Download". This is cheap and very useful for 6th graders.
- Drop: cubes and points chips, corner toasts, mono position labels, icon-only toolbar, heart, timer read-outs.

---

## 4. Split view with the machine (Pwnbox / target beside the instructions)

**Sources:** Pwnbox help text; crop `e_notes.png` (the reader's side-panel split); search results.

### What HTB actually has

- In Academy, Pwnbox (a browser Linux desktop) lives **inside the section**, under "My Workstation", in a small embedded window that can be opened full screen in a new tab. Its menu shows "hours left"; one instance at a time; terminate when done to save time.
- There is **no documented side-by-side split of instructions and machine in HTB Academy**. (OffSec added a "Split Screen" option for exactly this; HTB's split is the right side panel for Notes/ToC shown in crop `e_notes.png`: content about 60% left, panel about 36% right, both inside the same frame, panel has a title, a close ×, a body and one full-width action.)
- Target systems are reached at IP:port from the learner's own tools; the panel shows the address with a copy button and a countdown.

### SparkWrist version: code lab

- Our code lab already is the split HTB lacks: **instructions and checks left, editor + output right** from 900 px (`--w-wide`), one column under 900 px. Take from HTB:
  - **The machine status sits above the questions, not in a separate page.** For us: the editor's run state ("Ready" / "Running…" / "Stopped") and "Reset code" live in the editor bar; nothing needs spawning.
  - **Reset** is a quiet icon+word button ("Reset code") with a confirm naming what is lost ("Reset to the starting code? Your changes in this lab will be lost.").
  - **The side panel pattern** (title, ×, body, one action) for Sparky and the week outline at 1200 px+, docked as a third column; a bottom sheet on phone.
- Drop: countdown timers, "time left", add-time, red stop squares, IP addresses in accent colour, VPN talk.

---

## 5. Section progress and completion rules (applies to all of the above)

- A module has **chapters → sections**. Section types: reading ("Article") and interactive. Interactive needs every question answered before Mark Complete.
- Progress is stored per section; the ToC shows a check per section and per chapter; the dashboard shows "1/25" and a percent per module.
- Completion of a module = every section complete (including the skills assessment).
- No reset of progress (forum: there is no feature to reset module progress).

### SparkWrist version

- Week → items (lessons, quiz, code lab, project). An item is Done when: lesson = its questions are all right and "Mark done" pressed; code lab = every check Passed; project = turned in (then Graded by a leader).
- Week progress = items Done of items total, in words. Week is Done when the project is Graded (the student sees "Turned in · Waiting for a grade" before that).
- Leaders can reset one student's item (for a re-do) from the student detail view. Students cannot.

---

## 6. Admin / team views (Academy for Business, Academy Lab, Spaces)

**Sources (text only, no screenshots reachable):** Managing an Academy Lab; Academy Lab user's guide; Lab reporting and activity; Spaces reporting changelog; Q4 2023 and Q1 2024 product updates; Enterprise administration article.

### What exists

```
Admin area
  Manage Users
    tabs: Users | Invite Users | Invitations (pending)
    invite form: email · role · expiration date
    bulk actions on selected rows: change role · assign seat · create team
    teams: group users so a whole team gets a space
  Space (one "Main Space" everyone can reach, plus extra spaces per group)
    Content: playlists built from modules, filtered by category or difficulty; add/remove modules
    Members: users or teams assigned to the space
    Requested: learners' requests for extra modules, approve → added to the space
    Progress
      widget "Content and User Progress"
        Content view: for each module, which users completed it
        User view: for each user, completions per content type
      drill into a space: each user's training status, users falling behind flagged
  Space reporting: one page listing every space with its progress, to see which need attention
  Reports: per-learner "Student Transcript" download (completed and in-progress modules since day 0); activity timeline per user (e.g. "Academy Module Section" completed, with dates)
  Engagement: weekly and monthly, by team or by member
```

- No due dates found. Export of a full user x module matrix is still a roadmap request ("Export Progress or Data", under review).

### SparkWrist version: LEADER TOOLS

Our scale is one class of about 15-30 students, 6 weeks, 1-3 leaders. Take the two progress views and the "falling behind" flag; drop seats, roles, spaces, invitations and playlists (the six weeks are the playlist).

1. **Class table (the "User progress" view, made into one grid).** `--w-wide`. Rows = students (nickname, sortable), columns = Week 1-6, then "Needs a look".
   - Cell = one `.status-dot` shape per week with hidden text ("Week 3: 4 of 7 done"), and the count "4/7" next to it at desktop. Key printed above the grid with full status words. Current week column has the here-dot in its header only.
   - Row click → student detail. A filter row above: "All students / Needs a look / Not started this week", and a search by nickname. No ranking, no sort by score by default (sort by name).
   - Phone: `.table-stack`, one block per student showing only the current week plus "Needs a look".
2. **Week view (the "Content progress" view).** Pick a week: rows = the week's items (Lesson 1… Code lab, Project), columns = Done / In progress / Not started counts as words ("12 done, 5 in progress, 3 not started"), expandable to the names. This tells a leader in class which lesson the room is stuck on. **Falling behind** = students with nothing Done in the current week after the session, listed under the table by name (HTB's "flag users falling behind"), not a red row.
3. **Student detail (the transcript).** Header: nickname, "Week 3 of 6", last active time. Then the six weeks as our outline rows with every item's status and date, quiz attempts ("2 tries"), hints used ("2 of 2 hints"), and the project with the grade. Actions: "Reset this item", "Open their code". A "Print" button gives the transcript for a parent meeting.
4. **Grading queue.** Default leader landing view: "Needs a look" list, oldest first: student, week, project title, turned in time, "Grade" link. The grade page: the student's code read-only on the left (our editor, read-only), checks results, the rubric (4 points) and a note box on the right; primary "Save grade", secondary "Send back" (with a required note). After saving, open the next one ("Save and next", HTB's Mark Complete & Next pattern for the leader).
5. **Teach mode.** Not an HTB feature, but built from its parts: the leader opens a lesson in the reader layout full width with larger type (step up one size), questions show "Show answer" for the leader only, the bottom bar shows "Slide 2 of 5" style position with Previous/Next, and a small side panel (HTB's notes panel position) shows live "12 of 20 have answered Question 1". **Class switches** live here too: "Show answers to students" (HTB's global "Show Solutions" moved to the leader, per class, per week) and "Unlock next week".
6. **Content requests → "Help requests".** HTB lets learners request content; ours lets a student press "Ask a leader" in a lab, which puts them in "Needs a look" with the lab name. Clears when a leader marks it handled.

- Drop: seats, licences, roles beyond leader/student, invitations with expiry, spaces, playlists, skill tags, MITRE mapping, weekly/monthly engagement charts, any leaderboard or class ranking, any score totals across students, percent tiles.

---

## 7. Our banned list, checked against HTB

HTB uses, and we do not: the lime gradient button, glowing 3D art, coloured left bar on toasts, round coloured discs behind glyphs and checks, uppercase letter-spaced tags ("PREVIEW", "JOB ROLE PATH"), mono labels and counters ("Section 3 / 16", "0%", "Time left"), tinted pill chips for rewards and tags on static text, the 2 x 2 percent stat tiles, streaks and weekly points, cubes, the plan/upsell chip, stars and reviews, striped bars. Every SparkWrist mapping above already removes these.

---

## 8. The five most useful patterns

1. **One fixed bottom bar with one primary "Mark done and next"** (plus Previous, position in words, Next). Disabled until the lesson's questions are done, with the reason shown. Leaders get the same bar in grading ("Save and next").
2. **Question card: input + "Check answer" disabled until typed, hints one at a time below, answer only when a leader switches it on, card collapses to its header once Done.** Feedback inside the card, in a full kind sentence.
3. **The outline as the one place progress lives:** grouped rows with a type word, title and status label; current row marked "you are here"; sticky right column from 900 px; opens as a side panel inside lessons.
4. **Continue first on the student home:** one block that opens the exact item left off, then the six weeks as rows with "n of m done" and a thin bar.
5. **Leader progress in two directions:** by student (class table, students x weeks, with a printed key) and by item (week view: which lesson the room is stuck on), plus a "falling behind" list and a printable student transcript.
