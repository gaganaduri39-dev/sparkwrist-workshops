# futurecoder: in-browser Python lesson screen

**Why it is here:** the plainest working example of "instructions on the left, code on the right, help hidden in drawers". It is a free Python course for complete beginners, runs Python in the browser, and needs no login to try. This is the closest reference for SparkWrist's code lab (`#/week/N/activity`) and step-by-step lesson (`#/week/N/lesson/N`).

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-lesson.png` (1440x900) | https://futurecoder.io/course/#IntroducingTheShell | First lesson: instructions + an interactive shell only |
| `page-lesson.md`, `branding-lesson.json` | same | Text and tokens |
| `screenshot-editor-step.png` (1440x900) | https://futurecoder.io/course/#WritingPrograms | Later lesson: instructions + editor + shell, Run button appears |
| `page-editor-step.md`, `branding-editor-step.json` | same | Text and tokens |

Captured 2026-12-19, Firecrawl scrape (branding, markdown, images, full-page screenshot at a 1440x900 viewport, `waitFor` 6000 ms, `maxAge` 0). The page is a fixed-height app, so "full page" equals the viewport. Desktop only: mobile layout, hover states and the "solved step" state were **not** captured. I did not log in.

## Tokens (extracted by Firecrawl, `branding-*.json`)

| Role | Value | Note |
| --- | --- | --- |
| Primary / buttons / links | `#007BFF` | Stock Bootstrap blue (framework detected: bootstrap) |
| Secondary | `#6C757D` | Stock Bootstrap grey |
| Text | `#24292E` | |
| Page background | `#FFFFFF` | |
| Editor and shell background | near-black olive, about `#272822` (visual estimate; shadow token `rgb(39,40,34)` matches) | Monokai-style dark panel |
| Font | system UI stack (`-apple-system, Segoe UI, Roboto...`) | No brand font at all |
| Sizes | h1 32px, body 16px | |
| Radius | 4px buttons, 0px on the shell input | |
| Focus/glow shadow | `0 0 5px 5px rgb(0,153,224)` | Used to flash the area the learner should look at (inferred from token; not seen in capture) |

There is no brand system here. Everything visual is Bootstrap defaults. The value is the **layout and the help mechanics**, not the look.

## Layout (measured on the 1440 screenshots; pixel values are estimates)

- **Two fixed columns, no page scroll.** Left column x≈29-691 (≈46% of the width) holds the lesson. Right column x≈720-1426 holds the code tools. A ≈30px gutter between them.
- **Top bar of the left column only** (≈50px tall, light grey `#f8f9fa`-ish): hamburger, "Login / Sign up" (solid blue button), "Table of Contents" (text link with list icon). The right column has no nav, only a full-screen toggle (blue square icon button, top right).
- **Lesson column order, top to bottom:**
  1. H1 lesson title ("Introducing The Shell"), thin rule under it.
  2. Two or three short paragraphs, then a **numbered list of physical actions** ("Click anywhere on the shell", "Type `1+2`", "Press the Enter key").
  3. Code to type is shown in a **dark code block styled exactly like the editor** (same background, same syntax colours), so the learner matches shape to shape.
  4. A 4px light rule.
  5. **Three stacked accordion bars, all collapsed:** "Requirements", "Assessment", "Hints and Solution". Each ≈54px tall, grey gradient, chevron on the left.
  6. A "Previous" button (small, solid blue) once you are past the first page.
- **Right column, shell-only page:** one dark panel fills the whole height with a `>>>` prompt.
- **Right column, editor page:** "Run" button (blue, play icon) top-left above the editor; editor top half (y≈58-465, line numbers in a darker gutter); shell bottom half (y≈484-890). The program's output lands in the shell, so there is one output place, not two.

## Components

- **Accordion "drawers" under the instructions.** Text from `page-lesson.md`:
  - *Requirements*: "This step has only one correct answer... The exact code that you need to run is shown in the text above, in one piece." It restates the rule of the step in plain words.
  - *Assessment*: "When you run code that doesn't pass the current step, this section will sometimes explain what's wrong." It is where the checker talks back.
  - *Hints and Solution*: hints first, solution last ("You can still check the solution if you're really stuck").
- **Step reveal.** Text after the `* * *` rule ("Great! Python evaluated `1+2`...") only shows once the step passes. The page grows downward as you solve; you never leave the page for the next step.
- **Run button** sits directly above the editor, left-aligned, so the eye goes instructions → Run → output in a short Z.

## Section order and imagery

- No illustrations, no mascot, no photos, no badges on these screens. The only "image" is code.
- The dark code panels are the visual anchor; everything else is white and grey.

## What does not work (do not copy)

- Bootstrap grey-gradient accordions look dated and give equal weight to "Requirements" and "Hints", which have very different urgency.
- No progress indicator on the lesson page: you cannot see "step 3 of 7" without opening the table of contents.
- No visible success state in the capture (it may exist after a pass; not captured).

## Patterns worth taking for SparkWrist

1. **Instructions as a numbered list of physical actions.** Where: SparkWrist step-by-step lesson and code lab, at the top of the left pane. Why for a 12-year-old: "1. Click the black box. 2. Type `print("hi")`. 3. Press Run." cannot be misread; a paragraph can.
2. **Code-to-type shown in the same dark panel style as the editor.** Where: inside lesson text. Why: a kid copies by matching shapes; if the example looks like the editor, they know where it goes.
3. **Three collapsed drawers under the task, in this order: what counts as done, what the checker said, hints then solution.** Where: code lab and drills, directly under the instructions. Why: help is one click away but not in the way; the solution is the last thing in the last drawer, so kids try hints first.
4. **One output area under the editor, not a separate console tab.** Where: code lab right pane (editor top, output bottom). Why: after pressing Run the answer appears right under the code that made it; nothing to find.
5. **The page grows when a step passes instead of navigating away.** Where: multi-step lessons. Why: the kid keeps their place and sees their earlier steps solved above them.

## Unresolved

- Success/pass styling, error message styling and mobile layout were not captured.
- Exact pixel values are visual estimates from a 1440px capture; no stylesheet was read.
