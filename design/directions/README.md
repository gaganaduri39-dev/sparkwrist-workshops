# Two directions for the SparkWrist redesign

Both use one system (`../system.md`, `system.css`): blue, white and yellow, Mona Sans for text, JetBrains Mono only inside code, the same facts (`../FACTS.md`) and the same short animations. They differ in layout.

Open the pages from this folder with a local server, for example `python3 -m http.server` and then `/a/home.html`. Add `?still=1` to any page to switch the animations off.

## A · Workbench

Feels like a coding tool. A blue band opens the home page, the app has a navy top bar, and the code lab is split: the lesson on the left, the editor and its output on the right, Sparky in a narrow column.

| Screen | What it borrows (layout only) | From |
| --- | --- | --- |
| Home | The real code editor as the picture in the top section | Exercism, TryHackMe |
| Home | When and where stated as a headline fact | CyberPatriot |
| Home | Week tabs: a tab bar with the open tab filled, and a panel that changes | Palo Alto Networks |
| Student home | One "continue where you left off" block, then the weeks as rows with status | Codio, Boot.dev |
| Student home | A side column with progress counts and the next workshop | CyLab (picoCTF) |
| Code lab | Lesson beside the editor, output right under the code | futurecoder, Boot.dev |
| Code lab | Checks listed before you run; the failing one opens to show expected and printed | freeCodeCamp, Exercism, CodeHS |
| Code lab | Hints one at a time; Back and Next always in the same place | CyLab, HTB Academy |
| Code lab, phone | "Lesson" and "Code" tabs, with Check pinned to the bottom | Boot.dev, freeCodeCamp |

## B · Notebook

Calm, like a printed worksheet. White pages, one reading column, tables instead of boxes. The code lab reads top to bottom: steps, editor, output, checks, hints.

| Screen | What it borrows (layout only) | From |
| --- | --- | --- |
| Home | Who runs and supervises it, right under the sign-up button | Exercism |
| Home | Questions and answers for parents | Code Club, Girls Who Code |
| Home | Week tabs down the left like binder tabs | Palo Alto Networks (tabs), Codecademy (index list) |
| Student home | A sentence saying where you stopped, then the weeks as a table | Codio |
| Code lab | Numbered steps with a "you should see" box, then the editor | Raspberry Pi Projects |
| Code lab | The error explained in plain words under the code, with what Python said | CodeHS, Khan Academy |
| Code lab | The failing check opened: what we ran, what was expected, what printed | Exercism |

## What moves, in both

- Home: the headline fades in, then the editor runs the real Week 3 cipher. The message is typed and the secret appears. "Run it again" replays it.
- Week tabs: the panel cross-fades when you pick a week.
- Progress bars fill once when the page loads.
- Code lab: the error help fades in; on a correct answer the check mark and the "Correct." block arrive and the checks turn to "Passed" one after another.
- Every movement lasts 0.3 seconds or less, uses only fading and small shifts, never loops, and is switched off for anyone whose device asks for reduced motion.

## Trade-offs

- **A** shows more on one laptop screen and keeps the editor in view while you read the steps. It has more going on, and on a phone the lesson and the code are on separate tabs.
- **B** is easier to read and works the same on every screen size. On a laptop the checks sit below the editor, so you scroll to see them, and Sparky's panel covers part of the page when it is open.

## Checked on every page of both

One main action per screen. No sideways scroll at 390 px. Text contrast 4.5:1 or better. A visible focus ring on every control. Code at 16 px in the navy editor, with long lines wrapping. None of the banned patterns (uppercase labels, code font outside code, number strips, the boxed ticket, edge stripes, pill badges).

## Parked for later, needs the owner's OK

These came out of the research but would change how the app works, not just how it looks:

- Requiring the six projects to earn the certificate. Today a week counts as finished without its project.
- Sending parents a confirmation email after sign-up.
- A leader switch that allows "Show answer" in the code lab.
- "Ask a leader" from the editor, sending the student's code with the question.
- Returning students to the page they asked for after logging in. Today login always goes to the student home.
