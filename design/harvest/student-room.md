# Harvest: TryHackMe's logged-in learning UI (student room)

What a TryHackMe learner sees after logging in and opening a room, measured from real sources, and the SparkWrist version of each piece.

Files:
- `student-room.css`: our version. Uses only `css/sw.css` tokens; every class starts with `sw-`.
- `student-room.html` + `student-room.js`: a demo of all of it. Open it as a file. `?still=1` turns motion off.
- Raw captures (git-ignored): `design/research/tryhackme/raw/room-howtouse.html`, `room-inline.css`, `room-components.txt` (each styled component mapped to its CSS rules), `room-howtouse.png`, `help/attackbox-article.png` (sliced into `ab-*.png`), `help/incorrect-article.png`.

Captured 2026-12-21 with Firecrawl. The Firecrawl credits ran out partway through, so some planned sources were never fetched. They are listed under "Gaps".

## Sources

| # | Source | What it gave | How |
|---|---|---|---|
| S1 | https://tryhackme.com/room/howtousetryhackme | Full rawHtml. The styled-components CSS is inlined in `<style>` (`html { font-size: 10px }`, so 1rem = 10px). Gave the room banner, task accordion, the "Answer the questions below" divider, question form, Submit and hint buttons, mobile progress blocks and split-screen wrapper. Plus a 1440 full-page screenshot | firecrawl_scrape rawHtml + screenshot |
| S2 | https://help.tryhackme.com/en/articles/6721845-the-attackbox-explained | Logged-in screenshots: the room banner (Start AttackBox, Help, Save Room, Recommend, Options), the logged-in nav, the split-screen view, the lime "Room completed (100%)" bar, the machine toolbar, and a logged-in question card ("Answer format: **. ******* ****" placeholder, "Submit" with a paper-plane icon) | markdown + full-page screenshot of the article |
| S3 | https://help.tryhackme.com/en/articles/17696028-my-answer-is-marked-as-incorrect | What makes an answer "incorrect"; the format placeholder (each underscore is one character); dark-theme cards with a "Check" button | markdown + screenshot |
| S4 | https://help.tryhackme.com/en/articles/17696277-stuck-on-a-question | The hint is "the lightbulb" next to the answer field; Echo (the AI tutor) gives hints in the room | markdown |
| S5 | `design/research/tryhackme/screenshot-home.png` y≈2740-3600 (captured 2026-12-19) | Product crops on the public home page: a path checklist (check circles joined by a dashed line, current room filled pale blue with a blue edge), a True/False card (picked row gets a green edge and a filled radio), and a hint toast | existing capture |
| S6 | `design/research/htb-academy/screenshot-help-modules-paths.png` y≈16350-16900 | A real logged-in answer flow on a sister platform: a non-blocking "The answer you provided is correct!" toast, and answered questions that collapse | existing capture |
| S7 | `design/research/tryhackme/DESIGN.md` §2 and `screenshot-room-offensivesecurityintro.png` | Logged-out room: grey multiple-choice card with radio rows, the square hint button left of the answer button | existing capture |
| S8 | 21st.dev `find` (type site, "learning platform course progress steps") | Only marketing sections came back (Prezi 06, NestJS 10, Angular 05, Auth0 09). None show a logged-in learning UI, so none was downloaded or used | free search |

## Element tree (logged-in room, S1 + S2)

```
nav (logged in): logo · Dashboard · Learn · Compete · Develop · Other ··· [Access Machines] search bell [flame 2] avatar
main.split-screen-page-chrome__StyledMain (flex column)
├─ room-banner__StyledBanner (navy #151C2B, min-height 280px)
│  ├─ BackLink "← Back to all walkthroughs" (on phones: a close X)
│  ├─ MobileProgressBlocks (phones only: one 4px bar per task)
│  ├─ Content: room icon · h1 title · subtitle · meta row (difficulty bars, clock "45 min", people count)
│  └─ actions: [Start AttackBox ▾] [Help ▾] [Save Room] [👍 571 Recommend] [Options ▾]
├─ lime full-width bar "Room completed (100%)"            (logged in, S2)
├─ InfoBox "To access material… login."                   (logged out only)
└─ room_content
   └─ tasks-styles__StyledTaskWrapper ×N
      └─ accordion__StyledAccordionWrapper (white, inset red bar when open)
         ├─ h3 > button.AccordionSummary (navy #212C42)
         │  ├─ TaskNumber "Task 1" (red)
         │  ├─ UncheckedCircleIcon (status)
         │  ├─ TaskTitle
         │  └─ right: ServerWindowIcon (lime, task has a machine) · tooltip · AngledDown chevron
         └─ AccordionDetails (border-left 4px red)
            ├─ DetailsTop: [Start Machine] (float right)
            ├─ DetailsMain: prose, images, code blocks
            └─ question-and-answer-section
               ├─ TitleContainer: "Answer the questions below" + StyledLine
               └─ StyledQuestion ×N (id room-task-1-question-1)
                  ├─ QuestionContainer (text)
                  └─ form: TextfieldContainer > input[data-testid=answer-field] · ButtonsContainer > [Submit] [💡 HintButton]
split-screen__AnimatedPanelWrapper (machine panel; width 0 → panel)
```

## Measured values (S1 inline CSS; 1rem = 10px)

| Piece | TryHackMe value |
|---|---|
| Container | max-width 1320px, padding 0 12px |
| Banner | bg rgb(21,28,43); min-height 280px; padding 34px 12px 0; content gap 18px, 42px under |
| Back link | 14px / 600, rgb(156,164,180), gap 6px, 16px under; hover rgb(238,239,242) |
| Room title | 32px, rgb(249,249,251); subtitle 16/20 rgb(184,190,201) |
| Meta row | gap 10px, 12px above; clock icon 16px |
| Banner buttons | 36px tall, padding 9px 16px, radius 5px, 1px edge rgb(62,71,90) on navy, transition 0.2s |
| Mobile progress blocks | flex, gap 4px, height 4px; each block flex 1, radius 16px, bg rgb(62,71,90) |
| Task wrapper | radius 5px, 16px between tasks, white, 16px text; open: `box-shadow: inset 16px 0 0 -7px rgb(235,0,55)` (a 9px red bar); scroll-margin-top 90px |
| Task header | bg rgb(33,44,66); padding 14px 18px; line-height 20px; radius 5px; focus-visible 2px rgb(17,83,228), offset 2px |
| "Task N" | 16/20, 400, rgb(235,0,55), 12px right padding |
| Status circle | 16px, rgb(62,71,90) (unchecked) |
| Task title | 16/24, 400, rgb(249,249,251), padding 0 12px |
| Right side | gap 16px; machine icon 16px lime rgb(163,234,42); chevron 16px, `rotate(-180deg)` when open, transition transform 0.3s, 16px left margin |
| Task body | border-left 4px red (0 on phones); padding 30px (30px 18px on phones); h1 32, h2 24, h3 22, h4 20 |
| Inline code | bg rgb(33,44,66), white, padding 5px, 14px, radius 3px |
| Code block | bg rgb(15,25,35), radius 6px, padding 1em, 15px / 1.8 |
| Q&A section | padding 0 30px 30px (0 18px 30px on phones) |
| Divider | flex, gap 16px, nowrap; text 18px rgb(235,0,55); line 1px rgb(212,216,223), full width |
| Question | column, gap 10px, 24px above, 16px; text 9px above the form, paragraphs 26px line-height |
| Form | flex, wrap, gap 16px (centred on phones) |
| Answer field | flex 3, min-width min(340px,100%) (100% on phones); bg rgb(238,239,242); 1px rgb(212,216,223); radius 5px; padding 7px 12px 7px 16px; input 20px tall (36px total); placeholder rgb(184,190,201); focus edge rgb(17,83,228); `autocomplete=off`, `maxlength=1000`, `aria-labelledby` the question text |
| Buttons box | flex 1, gap 12px, height 36px, max-width 260px |
| Submit | 1px rgb(17,83,228) outline, text rgb(28,37,56), transparent; hover fills rgb(17,83,228) with rgb(249,249,251) text |
| Hint button | square, 36px, `max-width: fit-content`, 1px rgb(255,138,0) outline, lightbulb icon 12px; hover rgba(255,141,0,.3) |
| Disabled button | bg rgb(184,190,201), text rgb(135,143,162), not-allowed |
| Primary (Start machine) | lime rgb(163,234,42) fill, navy text; hover rgba(163,234,42,.3) |
| Split panel | `width: 0%; opacity: 0; transform: translateX(-100%); transition: 0.5s; flex-shrink: 0` (opens to its width) |
| Fonts | Ubuntu (buttons, headings), Source Sans Pro (body) |

## States and behaviour

| State | What TryHackMe does | Evidence |
|---|---|---|
| Logged out | Input disabled, placeholder and button both read "Signup/Login to answer"; info box above the tasks | S1 (seen) |
| Logged in, empty | Placeholder "Answer format: **. ******* ****" (one * or _ per character, punctuation shown); "Submit" with paper-plane icon; hint button only on questions that have a hint | S2, S3 (seen) |
| No-answer questions | Same row; the button reads "No answer needed" (TryHackMe's wording for "I've read this") | **unverified**: from memory of the live product, not captured |
| Hint | Click the lightbulb: a modal shows the hint text | **unverified**: S4 confirms the button, not the modal |
| Correct | The field locks, turns green, the button becomes "Correct Answer" with a check; the task's circle fills once every question in it is answered | **unverified**: not in any captured image. S6 (HTB) shows the same idea as a toast |
| Incorrect | A short toast/shake says the answer is incorrect; the field stays editable | **unverified**. The captured CSS ships react-toastify (`--toastify-color-error`) in `home-styles.css`, which fits a toast |
| Task complete | Circle becomes a filled check; the room bar fills | Room bar **seen** (S2: "Room completed (100%)"); filled circle **unverified** |
| Room progress | Desktop: lime bar under the banner with a percent; phones: segmented blocks, one per task | S2 (bar seen), S1 (block CSS seen) |
| Split screen | Room left, machine right, about 50/50; machine toolbar along its bottom edge (fullscreen, add time, power, timer); "Exit split view" collapses it | S2 (seen) |
| Streak | Flame and day count in the logged-in nav | S2 (seen, small: "2") |
| Path progress | Vertical list: check circles joined by a dashed line, current room highlighted pale blue | S5 (product crop on the public home page) |
| Keyboard | Task header is a real `<button>` inside `<h3>`; focus-visible outline 2px blue | S1 (seen) |

## SparkWrist version

How it maps:
- A **week is a room**.
- Its five steps (`STEPS` in `js/app.js`: Step by step, Code lab, Drill, Quiz, Project) are **tasks**, each with a status circle.
- **Quiz questions** become question cards.
- The **code lab** is the split view.
- **Student home** takes the dashboard pieces.

### 1. Room header band (`.sw-room-head`)
- **Take:**
  - back link, H1, a one-line promise and a meta row, in THM's order;
  - the room progress bar at the bottom of the band;
  - THM's segmented blocks (`.sw-blocks`, one per task), used on every width.
- **Refine:**
  - pale-blue band, not navy (navy stays for the app bar and editor);
  - blocks are 8px tall, not 4px, and always say it in words ("2 of 5 tasks done · next is the Drill");
  - the current block is yellow with a navy edge, the same "you are here" yellow as `.here`.
- **Drop:**
  - the decorative art and its gradient fade;
  - the learner count ("42,207"), the Recommend count and difficulty bars (no fake stats);
  - the button row (Help, Save Room, Options), which we don't need.

### 2. Task accordion (`.sw-tasks`, `.sw-task`, `.sw-task-btn`)
- **Take:**
  - `<h3><button aria-expanded aria-controls>` per task;
  - number, status circle, title, a tool glyph when the task uses the editor (THM's machine icon, now our `code` icon with a label), and a chevron that turns 180°;
  - one task open at a time on load (the current one);
  - content inline, no route change.
- **Refine:**
  - white header on a 1px hairline with a 12px radius instead of five navy bars;
  - "Task 3" in grey, not red;
  - a 24px status circle with three states: empty (`.sw-dot`), half (`--half`, in progress), green check (`--done`);
  - a sub-line with real info ("Done · 3 challenges", "3 questions · get 2 right to pass");
  - a task footer with one "Next: …" button, because our steps are sequenced and THM's are not.
- **Drop:** the red inset bar and red left border. The calmer cue for the open task is a pale-blue header, a blue 1px edge and the yellow "You are here" dot (words hidden on phones, kept for screen readers).

### 3. "Answer the questions below" (`.sw-qa-title`)
- **Take:** the same row: words, then a hairline to the right edge.
- **Refine:** navy, bold, 18px.
- **Drop:** red text.

### 4. Question card (`.sw-q`)
- **Take:**
  - question text, then the answer row: field (flex 3) plus a buttons box;
  - the square lightbulb hint button sits left of the submit button, like THM;
  - for multiple choice, full-width option rows with the radio at the left (THM recap card);
  - the "answer format" idea, rewritten as a plain line under the field: "The answer has 5 letters: `_____`".
- **Refine:**
  - 48px controls (THM's are 36px) for kids and touch;
  - the button says "Check answer" (our verb rule bans "Submit");
  - the hint opens **in place** under the question (`.sw-q-hintbox`, `aria-expanded`), not in a modal, so the question stays on screen;
  - every result is a full sentence with a mark (`.sw-q-msg--right` / `--wrong`) that says what to check, never only a colour: "Not yet. It looks like you moved forward 3. To decode, go back 3 instead. You can try again as many times as you like.";
  - when the answer is right the card turns green-50, the field locks, the button turns green "Correct" with a check, and the hint button goes away;
  - the picked option is sky with a blue edge; after checking, the pick is red-50 "Your pick" and the right one green-50 "Right answer".
- **Drop:**
  - orange as a decorative edge;
  - toasts for wrong answers (they vanish and feel like a buzzer);
  - any shake;
  - "Incorrect answer" wording.

### 5. Split view (`.sw-split`)
- **Take:** task left, the tool right, and the tool panel sliding in.
- **Refine:**
  - 5:7 columns with the task column at least 22rem; each pane scrolls on its own; full height under the app bar;
  - our dark editor (`--code-*` tokens) with the toolbar on top: file name, Run, and a yellow "Check my code";
  - output under the code;
  - slide-in is 300ms translateX + opacity, not 0.5s width;
  - under 900px the panes become two tabs (Task / Code, arrow keys move between them), as in direction A.
- **Drop:** the timer, power and "extend time" controls (there is no machine).

### 6. Student home (`.sw-continue`, `.sw-path`, `.sw-xp`)
- **Take:**
  - THM's path checklist for the six weeks: circle per week, a dashed connector (solid green between finished weeks), and the current week filled sky with a blue edge;
  - a small stat line in the header area, as in THM's nav.
- **Refine:**
  - one "continue" card with one main action ("Continue Week 3 →"), the next task named with its time, and the 5-block bar;
  - the stat line is our real data only: "Level 2 · Debugger · 240 XP · 2 of 6 weeks done" (`App.level()`).
- **Drop:**
  - the flame streak (the app stores no streak);
  - the big blue box and the grid of tiny squares the owner called "AI looking";
  - mascots, badges walls and leaderboards.

### Banned traits checked
No gradients (the half circle uses the `--shape-half` mask from `sw.css`, not a gradient). No glows, glass, shadows or emoji. No icons in coloured circles: the done circle is a status mark, not a decorated icon. No edge stripes, no kicker lines, no uppercase, no pills on static text, no confetti and no red decoration (red only on real wrong answers). All motion is opacity or transform, 150/200/300ms, and stops under `prefers-reduced-motion` and `html.still`.

### Checked
- Playwright at 1440 and 390: no horizontal scroll, no console errors.
- Interaction: wrong, then right answer; hint toggle; Code tab; arrow keys between tabs; tab order reaches every control with the 3px ring.
- Contrast:

  | Text on background | Ratio |
  |---|---|
  | green on green-50 | 5.33 |
  | red on red-50 | 5.75 |
  | ink-2 on surface-2 | 6.37 |
  | blue-ink on sky | 5.65 |
  | ink-2 on sky | 6.12 |

- `mcp__21st__check`: 0 findings.

## Wiring into the app (for the builder; markup and classes only)

- **Week page** (`js/app.js` week view):
  - the five `STEPS` become `.sw-task` items;
  - `stepDone()` picks `.sw-dot--done`, the current step `.is-current` plus `.sw-dot--half`;
  - `.sw-blocks` comes from the same data.
- **Quiz** (`quiz()` in `js/app.js`): keep the one `<form id="quiz">`, the `q0..q2` radio names, `.q`, `.q-why`, `#qres` and the single submit.
  - Add `sw-q` next to `.q` and `sw-opt` to each label. The CSS already styles the existing `label.right` / `label.wrong`.
  - Style `.q-why` like `.sw-q-msg`.
  - `#qres` takes `.sw-q-result` (`act-note good` maps to `.is-pass`, `bad` to `.is-retry`).
  - One "Check my answers" button stays at the end. Per-question Submit would change grading, so it is not proposed.
- **Code lab** (`js/activities.js`): wrap the existing lesson panel and editor in `.sw-split-task` / `.sw-split-code`. Keep every editor id and handler.
- **Home** (`js/app.js` home view): `.sw-continue` reads the first unfinished week and step. `.sw-path` lists the six weeks with `punched()` / `prog()`. `.sw-xp` uses `level()`.

## Gaps (not captured)

- Logged-in pages can't be scraped. help.tryhackme.com has no article that shows the correct, incorrect or hint-modal states.
- The Firecrawl credits ran out before more searches could run. Planned and not done:
  - more public rooms (`/room/tutorial`, `/room/introtoresearch`);
  - TryHackMe blog posts on the dashboard and streaks;
  - Medium write-ups whose screenshots show "Correct Answer".
- WebFetch can't reach help.tryhackme.com from this session.
- The states marked **unverified** above are from memory of the live product. Our version doesn't depend on them: every SparkWrist state is defined in `student-room.css`.
