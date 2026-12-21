# Harvest: the code lab and lesson flow (student-lab)

What a student sees inside a code challenge: the step bar, the brief, the editor with Run, Start over and Check my code, the output, a Python error, the checks, the result, hints one at a time, Sparky, and Back/Next. Every piece comes from a real, public code lab, measured from its shipped source or a capture, then recoloured and refined for SparkWrist.

Files:
- `student-lab.css`: our version (`sw-lab-*` classes plus the pyrun editor restyled inside `.sw-lab`). Tokens only, all states.
- `student-lab.html`: demo. Open it with `?state=blank|error|fail|correct` (add `&still=1` for screenshots). It uses `student-lab-demo.css` (stand-in app bar, demo only) and `student-lab-demo.js` (icons, state switch, hints one at a time; no grading).
- Screenshots of the demo, checked by eye at 1440 and 390: `/tmp/claude-0/-home-user/ce54e544-e932-55df-a45d-9b579278623b/scratchpad/build/student-lab/lab-{blank,error,fail,correct}-{1440,390}.png`.

## 1. How this was captured (and what could not be)

- Firecrawl search found the freeCodeCamp source files (`independent-lower-jaw.css/.tsx`). The account then ran out of Firecrawl credits ("Insufficient credits… resets at 2026-12-21T17:42Z"), so the planned Boot.dev rawHtml scrape did not run. This session's network blocks the five sites directly (proxy 403 for freecodecamp.org, futurecoder.io, exercism.org, boot.dev, khanacademy.org).
- So the logged-in states come from the platforms' **own open-source code** on raw.githubusercontent.com (freeCodeCamp, futurecoder, Exercism, Khan Academy's live-editor), the **screenshots in futurecoder's README** (real hints, solution, traceback and lint states), and the **captures already in `design/research/`** from 2026-12-19 (Firecrawl screenshots of the fCC step, the Boot.dev lesson, the Khan challenge, Exercism's compiled `website.css`).
- Raw copies (git-ignored): `design/research/freecodecamp/raw/src/`, `design/research/futurecoder/raw/src/` and `raw/img/`, `design/research/exercism/raw/src/`, `design/research/khan-academy/raw/src/`, `design/research/21st/raw/vscode-09.json`.
- Not observed: Boot.dev's Run/Submit results (locked when logged out) and Khan's step bar in its passed state (a donation modal covered it). Their behaviour below comes from page text and labels, and is marked.

## 2. Sources

| Site | URL | What it gave us |
|---|---|---|
| freeCodeCamp | `github.com/freeCodeCamp/freeCodeCamp` `client/src/templates/Challenges/components/independent-lower-jaw.{css,tsx}`, `test-suite.{css,tsx}`, `output.css`, `classic/{classic,editor}.css`, `client/i18n/locales/english/translations.json` | Check button, reset, help, AI-hint button, the hint bubble, pass state, live-region rules, all button wording |
| freeCodeCamp | https://www.freecodecamp.org/learn/python-v9/workshop-caesar-cipher/step-1 (capture `design/research/freecodecamp/raw/caesar-step-1-1440.png`) | Pane sizes and lower-jaw pixels |
| futurecoder | `github.com/alexmojaki/futurecoder` `frontend/src/{App.js,Hints.js,RunCode.js,css/main.scss}`, `README.md`, `images/{full,hints,solution,traceback,messages}.png` | Run/Stop, one output pane, hints one at a time, solution gating, traceback, lint messages |
| Exercism | `github.com/exercism/website` `app/javascript/components/editor/{RunTestsButton,SubmitButton}.tsx`, `app/css/pages/editor.css`, compiled `website.css` (`.c-test-run`, `.c-test-summary`, `.c-test-tabs`) | Run tests with the shortcut beside the label, Submit locked until tests pass, test result rows, success box, phone sheet |
| Boot.dev | https://www.boot.dev/lessons/78b4646f-85aa-42c7-ba46-faec2f0902a9 (capture `design/research/bootdev/screenshot-lesson-welcome-python.png`, 1920x1080) | 50/50 split, Submit/Run/Solution pills under the editor, lesson dots, "Assignment" list |
| Khan Academy | `github.com/Khan/live-editor` `css/ui/tipbar.css`, `js/ui/tipbar.js`; challenge https://www.khanacademy.org/computing/computer-programming/programming/drawing-basics/pc/challenge-waving-snowman (capture in `design/research/khan-academy/`) | "Oh noes" error box, "Show me where", Start over, Step 1/2 bar, locked Next step |
| VS Code via 21st.dev | 21st.dev Sites `code.visualstudio.com/09-section` ("Code anywhere") and `05-section` (already behind sw.css's code window) | Code window chrome, status bar under the code |

## 3. Element tree, measured values, states and behaviour

### 3.1 freeCodeCamp: the "lower jaw" under the editor (source CSS + 1440 capture)

```
div.independent-lower-jaw            width 100%, z-index 101, position relative
  span.sr-only[aria-live=polite][aria-atomic]   announces the hint or the pass, set 100 ms after a clear so repeats are re-read
  div.hint-container                 only after a failed check: the FIRST failing test's message
    div.hint-header                  lightbulb (1.4rem) ............ Close (x) button
    div.hint-body                    sanitised HTML: b, i, em, strong, code, wbr
  div.hint-container (pass)          zap icon, <b>"Congratulations. Your code passes."</b>, a minified progress bar, sign-in link if logged out
  div.buttons-row-container          flex, space-between, padding 12px, 1px border
    .action-row-left  button.btn-cta "Check Your Code"   (after a pass: "Submit and continue")
    .action-row-right [Ask Socrates (beta)] [Reset] [Help]   each 40 x 40, margin-left 10px, border none
```
- Hint bubble: `position:absolute; bottom:100%; width:97%; left:50%; translateX(-50%); margin-bottom:12px; padding:12px; gap:10px; 1px border; opacity 0 → 1 over 0.3s ease`. It floats over the bottom of the editor, right above the button row.
- Check button: `.btn-cta` padding 6px 12px; in the capture 165 x 44 px at x 548-713, amber fill, 18px label. The two icon buttons are 40 x 40 at x 961 and 1011.
- Tooltip on the button: "Ctrl + Enter" ("Command + Enter" on a Mac). It appears on hover only after 1 s (`transition: opacity .5s ease 1s`).
- Wording (translations.json): "Check Your Code", "Check Your Code (Ctrl + Enter)", "Submit and continue", "Reset", "Reset this lesson?", "Help", "Congratulations. Your code passes.", "Sorry, your code does not pass. Don't give up." / "Keep trying." / "Hang in there." / "You're getting there.", "{{percent}}% complete".
- Behaviour: after a pass, focus moves to "Submit and continue" (or to the sign-in link). The hint re-opens on every attempt. After two failed checks a red dot pulses on the AI-hint button (`socrates-dot-pulse 2s infinite`; switched off under reduced motion).
- Test rows (`test-suite.css`): `.test-result` flex, `padding:6px`, `line-height:1.5`, odd rows striped, status icon 30 x 30. Before any run every test row reads "Waiting:".
- Phone: the lower jaw is pinned to the bottom of the pane (`#mobile-layout .independent-lower-jaw { margin-top:auto; flex-shrink:0 }`). Tabs read "Code | Console | Terminal".
- Pane widths at 1440: instructions 37%, editor 37%, console 25% (black). Editor line numbers sit in a ~24px gutter, and the current line is outlined.

### 3.2 futurecoder: Run, one output, hints one at a time (source + README screenshots)

```
.ide.ide-half (fixed, right half: left 50vw, top 1vh+50px)
  .editor-buttons   [▶ Run] (btn-primary) → while running [■ Stop] (btn-danger)   [snoop] [Python Tutor] [birdseye] (debuggers, green)
  .editor           49% height
  .terminal         49% height: the program's output AND the >>> shell, one place
.book-text (left half): lesson text; text after "* * *" appears only once the step passes; [Previous] / [Next] at the end
.assistant.accordion   (3 Bootstrap collapsibles)
  Requirements          "This step has only one correct answer…"
  Assessment  [new]     red pill "new" when the checker has fresh messages; passed tests in a green card <details>"N tests passed"</details>; lint in a yellow alert
  Hints and solution    HintsAssistant
lightbulb round button, bottom right (opens the hints popup)
```
- Hints (`Hints.js`): with no hints shown, one button reads "Get a hint". Each click appends the next hint (`.hint-body`, then an `<hr>`), and the button becomes "Get another hint", with a small line `x/y hints` under it. After the last hint comes "Show solution" (or "Show shuffled solution" for a Parsons puzzle), then "Are you sure?" with Yes/No, then the solution with every token blacked out behind a "Reveal" button (screenshot `solution.png`). Copying the solution is blocked with an alert.
- Hint screenshot (`hints.png`, 580x548): white panel, 16px text, grey 4px rules between hints, inline code chips, blue "Get another hint" button at the bottom.
- Traceback (`traceback.png` and `main.scss`): "Error traceback:" in red; each frame boxed (1px grey, 8px radius, 0.5em padding); line numbers on `#2F3129` in `#8F908A`, min-width 32px; a table of the local variables; then the exception line at 120% in red ("NameError: name 'numbe' is not defined"). **Under it:** "Did you mean... 'number' (local)?". The friendly-traceback explanation sits behind a small "i".
- Lint messages (`messages.png`): a bold title with a code chip ("Unused variable `word`"), a plain-words paragraph, and an x to dismiss each one.

### 3.3 Exercism: Run tests, results, locked Submit (source + compiled CSS)

```
.run-tests-btn > button.btn-enhanced.btn-s[aria-keyshortcuts]   icon + "Run tests" + .kb-shortcut (Ctrl/Cmd + Enter)
.submit-btn > button.btn-primary.btn-s[disabled until tests pass]   tooltip: tests must pass first
.c-test-tabs  .c-tab (13px, 8px 16px, selected = white bg, weight 500)  e.g. Instructions | Tests | Results
.c-test-run
  .progress (4px)  .summary-status (mono 700, 6px 8px 8px, 8px dot + 12px gap, uppercase, mb 24)
  details.c-test-summary.pass|fail|error   1px border, 8px radius, mb 12
    summary .--summary-inner (10px 24px)   .--status (70px, 13px 700 uppercase, dot)  .--summary-idx  .--summary-name (15px 600)
    .--explanation (0 24px 8px)  .--info h3 (700 uppercase)  pre (bg B, 8px radius, 16px 20px, pre-wrap)
  .success-box   flex, 8px radius, base shadow, margin 16 24 40, padding 16 24; icon 64 + 16 gap; h3 18/600/150%; p 14/160%
  .error-message (0 24 48) h3 16/600/140%   .run-tests-prompt: centred picture 48px, h2 holds the Run tests button, p 15/160% max 450px
```
- Colours: passed `rgb(67 181 147)` on 15% green, failed `rgb(235 87 87)`.
- The shortcut keys: `margin-inline-start:12px; opacity:.6`. On touch screens: `.kb-shortcut { display:none }`, and the code is 16px so iOS does not zoom.
- Run tests is disabled until the code changes (tooltip "You have not made changes"). Submit is disabled until the tests pass.
- Phone: the results become a bottom sheet with a 76px status bar peeking. A scrim (`rgb(0 0 0/.3)`) fades over 0.3s.

### 3.4 Boot.dev: split lesson, action pills, lesson dots (1920 capture)

- The split is 50/50 at x = 960. The editor runs y 102-755. The action bar runs y 755-801 and holds three ~30px pills: gold **"▷ Submit"** (94px), grey **"▷ Run"** (72px), grey **"◉ Solution"** (108px). Output fills y 801-1080.
- Lesson toolbar, y 51-101: 11 dots (~10px, 19px pitch, the current one ringed) centred; a chapter select and a lesson select; a round **→** next button at the right.
- The lesson ends with "Assignment": a numbered list that names the buttons as chips ("Press the gray `▶ Run`… the gold `▶ Submit`…").
- Phone: bottom tabs **Lesson | Code**.
- Solution is a visible third pill. Results and gating were locked while logged out (**not observed**).

### 3.5 Khan Academy: "Oh noes", Start over, Step 1/2 (live-editor source + capture text)

- `.tipbar`: 10px radius, `#F9F9F9` background, 1px `#EEE` border, `box-shadow: 2px 2px 5px rgba(0,0,0,.5)`, 260px wide, min-height 40px, placed over the output canvas.
- An "error buddy" character (130 x 116 at 0.75 opacity, draggable) sits beside the box with a speech arrow.
- The box text: an "Oh noes!" header (13px bold), then a message in 20px lines with the code quoted in white mono chips (14px, 5px radius). **"Show me where"** (14px bold, `#005987`) moves the cursor to the error line. "Previous error / Next error" sit next to a "1/3" count, and there is a close button.
- `.error-overlay`: `rgba(255,255,255,.6)` over the canvas while there are errors.
- Challenge footer: "Undo" and "Start over" (outlined); "Step 1/2" with a two-part bar; "Next step" disabled until the step passes. The hint is a picture of the target output plus a code line with blanks (`rect(, , , );`).

## 4. The SparkWrist version

### What we take

| Piece | From | Ours |
|---|---|---|
| Layout | futurecoder, Boot.dev | Brief left (5fr), code right (7fr, sticky) from 1024px; one column on phones in reading order, so no hidden tabs |
| Step bar | Khan "Step 1/2", Boot.dev dots | One 8px segment per challenge, each a named button. Done = blue with a green check, here = yellow behind a navy edge, not started = grey. "Challenge 2 of 3" is plain text on the left, not an eyebrow |
| Brief | Boot.dev "Assignment", futurecoder numbered actions | 28px title, 18px prompt, numbered actions that name the buttons as chips |
| Run | futurecoder Run→Stop, Exercism shortcut beside label | Outlined white pill on navy with "Ctrl + Enter" written on it after a hairline (pointer: fine and 600px+ only). pyrun's own Run/Stop swap kept |
| Start over | Khan's word (already pyrun's), fCC's quiet Reset | Quiet text button. pyrun's confirm() kept |
| Check my code | fCC "Check Your Code", Exercism locked Submit | The one yellow pill (navy words) at the right of the editor bar. Disabled look while checking. After a pass it steps down to outlined and the main action moves to Next, as fCC swaps Check for "Submit and continue" |
| Output | futurecoder one pane | Under the code, an "Output" strip with a terminal mark, and "Running…" while busy |
| Python error | futurecoder (real error, then "Did you mean" under it), Khan (plain words, quoted code, Show me where) | **"What Python said"** with the real line in the code-error colour first, then the plain words on a white card under it. CSS flips pyrun's order, so pyrun.js is unchanged. pyrun already selects the line, so it works like "Show me where" |
| Checks | Exercism test rows, fCC test list before a run | One bordered list. A mark plus a word (Passed / Not yet / Not checked / Checking). The first unpassed check gets a pale blue row |
| Result | fCC bubble + live region + focus move, Exercism success box | "Not yet: 1 of 2 checks passed." on sky with what to do next; "Correct. Every check passed." on green-50 with **Next** as the one primary button, which takes focus. `role="status"`, 6px fade-up in 200 ms |
| Hints | futurecoder "Get a hint" / "Get another hint" / x of y | "Show hint 1 of 2" … numbered "Hint 1 of 2." items under a hairline; the newest takes focus. At the end: "That's every hint. Still stuck? Ask Sparky, or raise your hand and a leader will come over." |
| Sparky button | fCC "Ask Socrates" in the lower jaw | "Sparky gives hints, not answers." plus a small outlined "Ask Sparky" pill with the chat icon. It opens sparky.js's own panel, docked right (380px, under the app bar) from 1200px |
| Back / Next | Khan locked Next step, Exercism disabled Submit tooltip | `aria-disabled` button with the reason written beside it ("Pass both checks to go on."). After a pass: a plain link "Next: <name>". On phones the buttons stack full width |
| Keyboard line | VS Code status bar, Exercism hides keys on touch | pyrun's tip kept word for word in the bar colour, hidden on touch screens |

### What we refine

- Every shortcut is written on the button (fCC hides it in a 1 s hover tooltip, which phones and keyboards never see).
- Every disabled thing says why in visible text (Exercism and fCC use tooltips).
- Wording never blames: no "Sorry, your code does not pass", no "Oh noes!", no "error" as a heading. We use "Not yet", "Something to fix", "What Python said".
- Status is a word plus a mark, never colour alone, never uppercase, never a pill.
- Focus: one 3px ring everywhere (white on the yellow Check and on the navy bar, light blue inside the editor, blue on white). After a pass, focus goes to Next. After a hint, focus goes to the hint.
- Touch: every control is 44px on `pointer: coarse`. At 390 the editor bar wraps into two rows (file + Start over; Run + Check side by side). The page does not scroll sideways at 390 or 1440 (checked: `scrollWidth - innerWidth = 0` in all eight shots).

### Banned traits we drop

- fCC's pulsing red dot (it loops), its amber square buttons and the hint bubble floating over the code. Ours sits in the page flow.
- futurecoder's grey-gradient Bootstrap accordions, red "new" pill, red traceback heading, debugger buttons, solution reveal and Parsons drag (we have leaders in the room instead).
- Exercism's uppercase mono status words, coloured dots as the only cue, purple gradient progress bar and success-box shadow.
- Boot.dev's gold-on-dark game look, inventory and streak art, the Solution pill.
- Khan's error-buddy character, the drop shadow and the draggable box over the output.
- TryHackMe-style coloured edge bar on the open item: replaced by a pale blue row on the first unpassed check. I also took the 2px red edge off "What Python said" so no element has a coloured stripe.
- No gradients, glows, glass, emoji, icons in circles, confetti, kicker lines, monospace labels. JetBrains Mono appears only in the code, the console and Python's own error line (all 16px).

## 5. How it maps onto the real code (no logic changes)

The pyrun editor markup is styled as it is. Everything else is HTML strings and classes in `js/activities.js` `pylab()`:

1. Wrap the lab in `<div class="sw-lab">`. Add `class="sw-lab-page"` to `<body>` on the activity route. Load `student-lab.css` after `sw.css` (fold it into `css/` when built).
2. `ol.lab-tabs` → `nav.sw-lab-steps` with `ol.sw-lab-steps-list` and `button.sw-lab-step[data-j]` (keep `data-j`, `aria-current="step"` and `st.ok[j]` → `is-done`). This is the same click handler.
3. `h3.lab-title` "Challenge i of N: title" → `p.sw-lab-steps-count` "Challenge i of N" plus `h2.sw-lab-title` with the title. `p.lab-prompt` → `p.sw-lab-prompt`.
4. `button[data-check]`: keep the attribute and handler, give it `class="sw-lab-check"`, and after `PyRun.editor()` returns, move it with `$(".py-bar", root).append(btn)`. That is a DOM move only. If you would rather not move it, leave it in `div.sw-lab-actions` under the editor (styled too).
5. `ul.check-list` → `ul.sw-lab-checklist`. Rows keep `class="ok|no|wait"`; add `<span class="sw-lab-check-say">` and `<span class="sw-lab-check-state">Passed|Not yet</span>`. Before the first check, render the `c.checks` sentences as `li.todo` "Not checked" (freeCodeCamp shows the tests before a run).
6. `note(root, …, "good"|"bad")` → keep the call; give the element `sw-lab-result sw-lab-result--pass|--fail` (the old `.act-note.good/.bad` are mapped in the CSS too). On pass: put the existing "Next challenge" button (`showNext`) inside `.sw-lab-result-actions` as `sw-btn sw-btn--primary`, focus it, and add `is-passed` to `.sw-lab`.
7. Hint: `button[data-hint]` + `p.lab-hint` → `section.sw-lab-hints` with `ol.sw-lab-hintlist` and the button "Show hint 1 of 1". The click appends `li.sw-lab-hint` ("Hint 1 of 1." + `c.hint`) and focuses it, instead of filling the `<p>`. Same data.
8. Sparky: a `button.sw-lab-sparky` that clicks sparky.js's existing `.sparky-fab` (`document.querySelector(".sparky-fab").click()`), so sparky.js stays untouched.
9. Lesson walkthrough (`#/week/N/lesson/N` in app.js): the same step bar fits `.wt-bar` (one segment per step instead of a stretched width), and `.wt-nav` takes the `.sw-lab-nav` look (Back secondary, "Next step" primary).

## 6. Needs the owner (data, not markup)

- **Hints one at a time need more than one hint per challenge.** `content.js` has a single `hint` string per challenge, so the UI will show "Hint 1 of 1" until someone writes `hints: [..]` arrays. Lesson content is off-limits to us.
- **"Your program printed 0, and the check wanted 4"** (in the demo's Not yet state) needs each check to report what was expected and what was printed. `PyRun.check()` returns only `{ say, ok }`. Until that changes, the site keeps the generic "Press Run to see what your code prints, fix it, then check again."
- **Sparky "hints only"** depends on the prompt in sparky-server.js, which we must not edit. The button text says "Sparky gives hints, not answers"; the owner should confirm the server prompt enforces that.
- **"Ctrl + Enter" on Macs:** pyrun accepts Cmd + Enter too, but the CSS label says Ctrl. Choosing the label per platform would need a line of JS (as fCC and Exercism do).
