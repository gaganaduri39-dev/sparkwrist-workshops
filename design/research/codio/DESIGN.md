# Codio: student coding dashboard (public walkthrough of a logged-in screen)

**Why it is here:** the student home screen ("what do I do now?") is behind a login on every learning platform. Codio, a school/university coding platform, published a blog post with a full screenshot of its student dashboard and a description of how it works. It is the clearest public example found of a **resume-first student dashboard** with per-unit progress counters and a status column.

**Caveat:** the post is dated **13 Jan 2016**. The structure is what matters; the visual style is old.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-student-dashboard-blog.png` (1440x3857) | https://www.codio.com/blog/introducing-our-new-student-dashboard | Blog post with the dashboard image (y≈520-1450), text, related posts, current site footer |
| `page-student-dashboard-blog.md`, `branding-student-dashboard-blog.json` | same | Text; dashboard image URL is in `_pageImages` (`codio_new_student_dashboard-1.png`) |

Captured 2026-12-19. The branding JSON describes the **current Codio marketing site** (black/blue, Plus Jakarta Sans, 100px pill buttons), not the 2016 dashboard.

## Dashboard tokens (visual estimates from the embedded image)

| Role | Value (estimate) |
| --- | --- |
| Sidebar | dark slate ≈`#2b3a4a`, white text, active item in bright blue pill |
| Main header band | bright cyan ≈`#29c5e6` |
| Cards and table | white, thin grey dividers, no visible radius beyond ≈2px |
| Status pills | "in progress" teal-green fill; "ready to go" dark slate fill; white text, ≈4px radius |
| Counters | small ring-arc around a number (partial arc = progress) |

## Layout

- **Left sidebar (≈150px of a ≈940px image):** logo; group "LEARN": **My Classroom** (active), Courses; group "BUILD": My Projects, Stacks, Starter Packs; group "HOW TO": Join a Class, Help, Contact Us; the signed-in user name and a sign-out icon pinned at the bottom.
- **Main, top:** a speech-bubble banner on the cyan band: **"Hey Sean Packham (Student), you were last working on"**, then **three cards side by side** for the most recent units. Each card: unit icon + title ("Crunch Basics"); meta lines "Module / Course / Class"; a footer row of **three counters with labels: Correct, Answered, Assessments** (e.g. 1 / 1 / 5).
- **Main, below:** "Your Units" heading; a filter bar with three dropdowns: **Class, Course, Module**; then a table: icon, **Name**, **Points (%)**, **Correct**, **Answered**, **Assessments**, **Status**. Status is a pill: "in progress" or "ready to go".
- From the post text: "Clicking a unit's tile will take students straight back to where they left off"; "If a student has started a unit, the status changes to *in progress*"; "clicking anywhere on a row will open that unit to where they left off."

## Patterns worth taking for SparkWrist

1. **The first thing on the student dashboard is "You were last working on ___" with a one-click resume.** Where: SparkWrist student dashboard (`#/`), top. Why for a 12-year-old: they sit down at the start of the session and click one thing; no hunting through a map.
2. **Every unit card carries the same small set of counters with labels (for us: steps done, checks passed, project status).** Where: one card per week on the dashboard. Why: progress is a number they understand, not decoration.
3. **A table (or list) of all units with a status pill: Not started / In progress / Turned in / Checked.** Where: under the resume card, all six weeks. Why: one place shows everything, and the pill words match what the leader sees.
4. **Rows are fully clickable and open where you left off.** Where: week list. Why: big targets; no "which link do I press" confusion.
5. **Sidebar grouped by verb (Learn / Build / Help) with Help and Contact always present.** Where: student app nav. Why: "Help" is never hidden.

## Unresolved

- Whether the current Codio dashboard still looks like this is unknown (2016 screenshot).
- Colours are estimates from a compressed image.
