# Khan Academy: kids' coding challenge screen (partly blocked) and error-helper help article

**Why it is here:** Khan Academy is a nonprofit parents and schools already trust, and its "Intro to JS" challenges are written for middle schoolers. A challenge page is public (no login), and shows a step-based challenge: one instruction step, a hint with a picture of the target, the editor and the live canvas side by side, and a footer with **Step 1/2** and a locked "Next step". The friendly error helper ("Oh Noes") is described in a help article.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-challenge-waving-snowman.png` (1440x1508) | https://www.khanacademy.org/computing/computer-programming/programming/drawing-basics/pc/challenge-waving-snowman | Full page. **Top half covered by a year-end donation modal**; lower half shows the lesson sidebar, editor, canvas and the step footer |
| `screenshot-challenge-waving-snowman-viewport.png` (1440x1000) | same, retaken with a 1.2 s wait | Still covered by the donation modal and a cookie banner |
| `page-challenge-waving-snowman.md`, `branding-challenge-waving-snowman.json` | same | Text came through complete: step title, instruction, hint, starter code |
| `screenshot-help-oh-noes.png` (1440x1917), `page-help-oh-noes.md`, `branding-help-oh-noes.json` | https://support.khanacademy.org/hc/en-us/articles/203100234-Why-does-Oh-Noes-keep-popping-up-when-I-m-writing-my-program | Public help article about the error helper (text only, no screenshot of the helper) |

**Blocked:** a donation modal (and a cookie banner) loaded over the challenge on both attempts. The instruction panel is therefore only known from the scraped text, not the pixels. I did not try to dismiss it (no browser actions available in this tool). Claims below about the hidden area are marked "from text".

## Tokens (extracted)

| Role | Value |
| --- | --- |
| Fonts | Lato (UI), Monaco (code) |
| Sizes | h1 28px, h2 20px, body 14px (dense app UI) |
| Primary action | `#1865F2` blue fill, white text, radius 4px |
| Secondary | white, `#1865F2` text, 1px `#909296` border, radius 4px |
| Brand green | `#14BF96` (logo) |
| Text | `#21242C` |
| Focus ring | `0 0 0 2px #fff, 0 0 0 4px #5753FA` (double ring: white then violet) |

## Layout (visible part, 1440 capture)

- **Left lesson sidebar (≈380px):** the lesson's items as rows with a type icon in a small square: article page icon ("Quick tip: number scrubbing"), **star for challenges** ("Challenge: Simple snowman"), play triangle for talk-throughs ("Drawing more shapes with code"). Current item ("Challenge: Waving snowman") has a pale blue fill and a 3px blue left bar. Breadcrumb under the list.
- **Collapse handle** (round chevron button) on the sidebar edge.
- **Work area:** editor (left, white, line-number gutter, monospace) and **output canvas** (right, white square with the snowman drawn), side by side, same height (≈400px).
- **Footer bar under the editor:** "Undo" and "Start over" outlined buttons left; a small round face avatar (the error helper's spot); right: **"Step 1/2"** with a two-segment progress bar; **"Next step"** button greyed out (disabled until the step passes).
- Under that: tabs "About" | "Documentation".
- Page footer has a fixed **"Up next: Lesson 3"** blue button bottom-right.

## Instruction panel (from text, `page-challenge-waving-snowman.md`)

- Step heading: **"Draw the ground"**.
- Two sentences: what to do and where ("use the `rect()` command to draw the ground... add your `rect()` command before the `ellipse()` commands...").
- **"Hint"** section (labelled "Hint — What's this?"): an **image of what your output should look like** ("Screenshot of what your code should output") and a **code template with blanks**: `rect(, , , );`.
- Starter code in the editor: three `ellipse(...)` lines.

## Error helper (from the help article)

- "If **Oh Noes** appears, it means you made a mistake. Check your code for spelling and syntax errors. Look for missing semicolons... If you think you've fixed all the bugs... try restarting the program." The helper is a character that appears beside the editor when the code has an error and explains it in plain words. (Not seen in the capture.)

## Patterns worth taking for SparkWrist

1. **Challenges split into numbered steps with a "Step 1/2" segmented bar; "Next step" stays disabled until the check passes.** Where: SparkWrist code lab and drills, in a control bar directly under the editor. Why for a 12-year-old: the goal is one small step at a time and the locked button is an honest, visible checkpoint.
2. **Hint = a picture of the target output + a code line with blanks to fill.** Where: the hints drawer of each code task (for Python: `print(___)`). Why: shows the shape of the answer without giving it; kids who are stuck can still finish.
3. **Undo and Start over next to the step bar.** Where: under the editor. Why: kids experiment more when they know they can get back to the starting code.
4. **Lesson sidebar rows with a type icon (read, watch, challenge) and the current row marked with a left bar.** Where: SparkWrist week page task list (lesson, code lab, drill, quiz, project). Why: the kid can tell what kind of task is next before opening it.
5. **Errors explained next to the editor in plain words ("missing quote on line 3"), not a red traceback.** Where: code lab output area. Why: our audit flags raw errors as a stuck point; a plain sentence plus the line number gets them moving. Take the placement and the plain wording, **not** a character/mascot.
6. **Persistent "Up next" button bottom-right.** Where: end of each task. Why: no dead end after finishing.

## Unresolved

- The instruction panel pixels were hidden by the donation modal on both captures; layout of that panel is inferred from text.
- The error helper's appearance was not captured.
