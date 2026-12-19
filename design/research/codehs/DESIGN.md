# CodeHS: classroom IDE (test cases, help, history) and teacher grading

**Why it is here:** CodeHS is a K-12 school coding platform that teachers trust, and two public product pages show the logged-in screens SparkWrist needs most: the student's editor with **test-case results**, and the teacher's **grade panel**. The logged-in app itself needs a teacher or student account, so these marketing pages (which render faithful product mock-ups) are the public alternative.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-ide.png` (1440x7118) | https://codehs.com/ide | Hero with a live IDE mock, then "How it teaches" mock panels: Test Cases, Help messaging, Ask AI, Code history, Blocks/Text toggle, Class settings, essentials grid, FAQ |
| `page-ide.md`, `branding-ide.json` | same | |
| `screenshot-grading.png` (1440x6636) | https://codehs.com/grading | Teacher grade panel, assignment feed, gradebook grid, Fast Grade side-by-side, due dates, conversations |
| `page-grading.md`, `branding-grading.json` | same | |

Captured 2026-12-19 (scrape with branding, markdown, images, full-page screenshot, 1440 viewport). One gap: on `/grading` the "Instant Feedback with Built-In Autograders" widget rendered as an **empty white card** in the screenshot (slice y≈2400-2800); its text did come through in `page-grading.md`: "Test Cases 1/4 passing ✗ sumThreeNumbers(1, 2, 3) Expected 6, got 3 ✓ sumThreeNumbers(0, 0, 0) Returned 0 ✓ ...". The `/ide` page's Test Cases mock rendered fine.

## Tokens (extracted, `branding-*.json`)

| Role | `/ide` | `/grading` |
| --- | --- | --- |
| Primary | `#149FD7` | `#25AAE1` |
| Dark navy (hero, CTA band, text) | `#0B1F37` | `#0B1F37` text |
| Body text | `#28384A` | `#0B1F37` |
| CTA button | `#149FD7`, pill radius 60px | `#8CC63E` green pill, radius 60px |
| Card | white, 1px `#E2EAF2` border, radius 18px, padding 28/24 | white, 1px `#DEE5E9`, radius 12px, shadow `0 4px 12px rgba(0,0,0,.05)` |
| Fonts | Plus Jakarta Sans (body), Proxima Nova (headings stack) | same |
| Sizes | h1 44px, h2 24px, body 16px | h1 56px |

Marketing chrome is soft (pills, 12-18px radius, airy). The **product mock-ups inside it are dense and square**: thin 1px borders, 11-13px table text, monospace test names. Take the density of the mocks, not the marketing shell.

## Student editor (from the `/ide` hero mock, y≈100-560)

- Window: language tabs above the frame (JavaScript / Python / Java, segmented), file title bar ("Random Circles") with "Open" and a branch icon at the right.
- Left **icon rail** (≈30px, dark): files, search, settings, and a layout toggle at the bottom.
- Code pane with line numbers, then a vertical splitter, then the **output pane**.
- Output pane header: big green **Run** button with play icon + a small square reset button.
- **Empty output state:** a circled play icon, "Ready to run", and "Click Run to see your program here." centred in the pane. The empty state tells the kid the one thing to do.

## Test Cases panel (`/ide` slice y≈1000-1330)

- Header row: "Test Cases" left; right: a green outlined "✓ Check Code" button and an "Expand all" button.
- Table columns: **TEST** (monospace names: `Functionality`, `Style: Indentation`, `Style: Variable Names`, `Style: Comments`, `Style: Blank Lines`, `Style: Line Length`), **PASS** (red ✗ or green ✓), **MESSAGE** (one short sentence each: "Output doesn't match expected", "Looks good!", "Descriptive names used", "All lines under 80 chars").
- **The failing row is first and tinted pale red**; passing rows are plain.
- The grading-page variant states a count up top ("1/4 passing") and writes the message as **"Expected 6, got 3"**.

## Help and hints (`/ide` y≈1450-1700 and 1800-2050)

- **Help thread inside the editor**: student bubble ("My loop runs but everything prints on one line. What am I missing?") and teacher reply that names the exact token (`print`) in an inline code chip. Composer: "Message your teacher..." + "Send". Chips under the section: "In-editor messages", "Code in context", "Reply inline". The question arrives **with the code attached**.
- **AI hint**: "Stuck on the guessing game, it never says I win..." then a hint that asks a question back ("What *type* does the input come back as?") instead of giving the fix.

## Code history (`/ide` y≈2080-2300)

- Vertical timeline of saves, newest first: "Added newline to loop output 3:42 PM +3", "24 lines appeared at once 3:30 PM **Pasted**" (orange tag), "Wrote the loop by hand 3:11 PM +8", "Initial file created 2:58 PM +1". Green/orange/grey dots.

## Teacher grade panel (`/grading` y≈610-1150)

- Tab strip across the top of the student's program: RUN CODE | TEST CASES | ASSIGNMENT | DOCS | **GRADE** (active, dark) | MORE. Grading lives **on top of the student's code**, not on a separate page.
- "CURRENT GRADE — **Finalized** as of Sep 22 09:23 AM" with a boxed "4 / Out of 4".
- Two one-click buttons: **"Award Full Credit"** (green) and **"Give Zero"** (red).
- "Score [4] out of 4", "Student Feedback" textarea, "+ Add Teacher Notes" (private).
- Two outcome buttons: **"Mark Finalized"** and **"Mark Needs Work"**.
- "Canned Responses" with "+ add custom canned response".
- Other mocks: **Assignment Action Feed** (one row per event: name, time, "made a new submission for Tic Tac Toe: Part 2", type tag SUBMISSION/VIEW); **Gradebook** (students × assignments, cells are filled tiles with %: 97%, 89%, an edit icon for "needs grading", 96%); **Fast Grade** (student code and solution code side by side, mismatched line highlighted red vs green, score box and two outcome buttons on the left).

## Section order of the marketing pages (for reference only)

`/ide`: dark hero (copy left, product right) → 4-item feature strip with icons → "How it teaches" centred title → vertical timeline alternating text and mock panel (5 items) → "Blocks to text" → "Your classroom, your rules" (settings toggles) → 9-card essentials grid → FAQ accordion (first item open) → dark CTA band → 6-column footer.

## Patterns worth taking for SparkWrist

1. **Test results as a table: check name, pass mark, one-line message; failing rows first and tinted; a count at the top ("1/4 passing").** Where: code lab result area under the output, and the leader grading view. Why for a 12-year-old: they see which one thing broke and what the computer expected ("Expected 6, got 3"), not a wall of red.
2. **Output empty state that names the one action ("Ready to run. Press Run to see your program here.").** Where: SparkWrist code lab output pane before the first run. Why: a blank black box reads as broken; a sentence says what to do.
3. **"Ask a leader" from inside the editor, with the code attached automatically.** Where: code lab and project screens (replaces a generic chat bubble on every page). Why: the kid does not have to describe their code; the leader sees the exact lines.
4. **Grade panel as a tab on top of the student's work, with: score "x out of y", one-click full credit, feedback box, saved replies, and a two-way outcome "Done / Needs work".** Where: SparkWrist leader grading view (`#/hub/grade/...`). Why for a student leader grading 20 projects: the common case is one click; "Needs work" sends it back instead of a low score.
5. **Event feed for the leader: "Nova7 turned in Project 1, 3:42 PM".** Where: leader hub, under today's run sheet. Why: leaders see what changed since they last looked without opening every kid.
6. **Code history with a "pasted" marker.** Where: leader's one-student view, optional. Why: lets a leader start an honest conversation; not shown to parents.
7. **Hints that ask a question back instead of giving the fix.** Where: the hints drawer. Why: keeps the learning with the kid.

## Unresolved

- The autograder widget on `/grading` did not render in the screenshot (text only).
- Real app states (error output, long output, mobile) are not visible on marketing pages.
- Exact sizes inside mocks are estimates from the screenshot.
