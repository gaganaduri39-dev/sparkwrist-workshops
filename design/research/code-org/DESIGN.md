# Code.org (now branded CodeAI): teacher progress dashboard and nonprofit home page

**Why it is here:** the most widely used free K-12 computer science nonprofit in the US. Two captures: (1) a help-centre article that is the best public view of the **logged-in teacher progress dashboard** (students × lessons grid with an icon key), and (2) the public home page, as a reference for how a nonprofit shows "who we are" to parents and schools.

Note: the brand now shows as **CodeAI** (site title "Free K–12 Curriculum for Digital Fluency | CodeAI"; footer: "'Code.org' is a former trademark of CodeAI"). The domain is still code.org.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-teacher-progress-help.png` (1440x11118) | https://support.code.org/hc/en-us/articles/115000693231-Viewing-student-progress | Help article with ≈20 screenshots of the teacher dashboard: section card, Progress grid, icon key, expanded lesson columns, per-student time/last-updated rows, single-student lesson view, projects/text responses/assessments tabs |
| `page-teacher-progress-help.md`, `branding-teacher-progress-help.json` | same | Article text; `_pageImages` lists all 24 embedded screenshot URLs |
| `screenshot-home.png` (1440x7801) | https://code.org/ (redirects to /en-US) | Public home page |
| `page-home.md`, `branding-home.json` | same | |

Captured 2026-12-19. The teacher dashboard itself (studio.code.org) needs a teacher login, so the help article is the substitute; its embedded screenshots were inspected in the downloaded full-page screenshot, not downloaded individually.

## Tokens (extracted)

| Role | Value |
| --- | --- |
| Primary (buttons, hero) | `#4C42CF` violet |
| Dark text / headings | `#1F1976` deep indigo |
| Accent | `#7CDB87` green (home), `#AD5918` (help centre) |
| Fonts | Geist (body), Space Grotesk (headings) |
| Sizes | home h1 60px, h2 24px, body 16px; help h1 56px, h2 36px, body 18px |
| Buttons | radius 8px; primary solid violet; secondary 1px black outline |
| Cards | white, 1px `#E4E6E9`, radius 10px |
| Inputs | radius 8-10px |

Dashboard screenshots inside the article use a different, denser UI: grey sidebar (`#f0f1f3`-ish), 12-13px text, teal (`≈#0e8a8f`) header on the expanded lesson, green filled dots for done. These are visual estimates.

## Teacher dashboard (from the help article)

**Entry: section card on the teacher home** (article y≈1400-1600): card titled "Period 3: Physical Computing", "SECTION CODE:" under it, a "Course: Creating Apps with Devices" block with a "Jump to" dropdown, and two row buttons with arrows: **"View progress"** and **"View lesson materials"**. One class = one card = two jobs.

**Left sidebar** (fixed, ≈220px at the article's scale): "CLASS SECTIONS" dropdown (Period 3) → "COURSE CONTENT": Course, Lesson Materials, Calendar → "PERFORMANCE": **Progress** (active), Assessments, Student Projects, Stats, Text Responses → "CLASSROOM": Roster, Settings. Small caps group labels, icon + label rows.

**Progress page:**
- Small "PERIOD 3" eyebrow, H1 "Progress".
- A collapsible **"Icon Key"** with "More Details" link, three boxed groups side by side:
  - *Assignment Completion States*: "— No online work", "○ In progress" (outlined circle), "● Submitted" (filled green), "✓ Validated" (filled with check).
  - *Teacher Actions*: "Needs feedback" (corner flag), "Marked as 'keep working'" (undo arrow), "Feedback given" (filled corner).
  - *Level Types*: "★ Assessment Level", "Choice level".
- Controls row: "Students" + "Sort by: Family Name"; "Lessons in [Web Development ('25-26)]" dropdown, download icon, "⋮" more menu (expand/collapse all student rows).
- **Grid:** one row per student (expand caret + name, e.g. "Bruno Builder"), one column per lesson (▸1 ▸2 ▸3 ...). Clicking a lesson number **expands that column into its levels** (3.1, 3.2 ... 3.9) under a teal "Lesson 3: Headings and Lists" header. Stars mark assessment levels in the column header.
- Clicking a **student name** expands two extra rows under them: "Time spent (minutes)" and "Last updated" (e.g. 4/15).
- Clicking a **cell** opens that student's code for that level; a teacher panel there switches between students.

**Single student view:** "Viewing progress for: [Patricia Pupil]" dropdown above a lesson table: "Lesson Name | Progress", each lesson a row of numbered bubbles. **Diamonds = concept introductions, circles = practice**. Filled green/purple = done, outlined = in progress, empty = not started, **red dot = needs review**, half-filled square = lesson partly done.

**Also:** Student Projects, Text Responses (filter by course/unit/lesson, download CSV) and Assessments tabs collect work in one place.

## Home page section order (`screenshot-home.png`)

1. Violet nav: Teachers ▾, Districts ▾, Advocacy ▾, Hour of AI, **Parents**, Students | About, Donate, Sign in.
2. Hero: left copy (H1 "Students already use AI. They should understand it too.", one sentence of what they do, two buttons "Start teaching ›" and "Support our work ›"); right a cut-out photo of three middle-school-age kids.
3. Full-width green announcement strip with icon, bold line, one sentence, outlined button.
4. Promo band (a winter challenge) with "Teens 13–18" and date chips.
5. "Digital fluency for every student, in every classroom." + four pillars (icon, title, 2 lines, underlined link): Curriculum, Support, Policy, Leadership; photo right.
6. Course cards: image top, **grade chip ("Grades 6-8")**, title, 2-3 lines, "Topics: ...", footer with duration ("School Year" / "Week") and "Explore curriculum ›".
7. Dark professional-learning band.
8. **Impact**: four big numbers (155M+, 2B+, 50, 190) each with a small-caps label and one line, separated by thin vertical rules.
9. "Join the movement": three audiences (Teachers, Advocates, Donors) alternating photo/text.
10. Orange "Who we are" band with mission paragraph; founder quote.
11. News carousel; partner logo grid; "No cost to use. Real cost to build." donate block; "Stay informed"; footer with a **"Privacy & Safety"** column (Privacy Policy, Accessibility, IT Requirements, Security, Terms).
- Structured data marks it as a 501(c)(3) nonprofit with tax ID and support email (`page-home.md` metadata).

**Imagery:** real photos of real kids and teachers on flat colour backgrounds; illustrations only on course cards.

## Patterns worth taking for SparkWrist

1. **Leader progress grid: kids as rows, weeks as columns, each week expandable into its tasks; a visible key of states.** Where: SparkWrist leader "Class" view (`#/hub/class`). States to show: not started, working, turned in, checked, needs a look, sent back. Why for a student leader: one screen answers "who is behind and on what", and the key means nobody guesses what a dot means.
2. **Click a kid's name to reveal "time spent" and "last worked on"; click a cell to open that kid's work.** Where: same grid. Why: the leader goes from overview to the exact project in one click, without a separate search.
3. **Two shapes for two kinds of task (concept vs practice) in the per-student view.** Where: SparkWrist one-student view and the student's own week list. Why for a 12-year-old: they see which items teach and which test, at a glance.
4. **A "needs review" red dot that is separate from "done".** Where: leader grid and the grade queue. Why: "turned in" and "checked by a leader" are different facts; parents and leaders both need the second one.
5. **One class card with exactly two actions: "View progress" and "Open today's lesson".** Where: leader hub top. Why: leaders open the hub for one of two reasons; give each one a button.
6. **Course card with a grade chip, a duration line and topics line.** Where: SparkWrist public "What we teach" page, one card for Python and one for cybersecurity. Why for a parent: grade fit, time commitment and content in one glance.
7. **Big-number row with a label and one explanatory line under each number.** Where: SparkWrist home or food page, honest numbers only (6 weeks, 6 projects, grades 6-8, cans collected so far). Why: parents scan numbers first.
8. **A "Privacy & Safety" group in the footer and a Parents link in the main nav.** Where: every public page. Why: parents look for it before signing anything.

## Unresolved

- The dashboard screenshots are from the help article, possibly older than the live app.
- Colours inside the dashboard screenshots are estimates.
