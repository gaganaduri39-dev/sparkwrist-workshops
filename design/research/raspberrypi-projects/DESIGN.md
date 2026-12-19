# Raspberry Pi Foundation projects (Code Club Projects): kids' Python path and project step

**Why it is here:** free, step-by-step coding projects written for 9-15 year olds by an education charity, used in thousands of volunteer-run clubs. It is the best public reference for how to break a project into steps a 12-year-old can follow without an adult at their shoulder. Maps to SparkWrist's week page, step-by-step lesson and take-home project.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-path-python-intro.png` (1440x3653) | https://projects.raspberrypi.org/en/pathways/python-intro | A 6-project path: Explore → Design → Invent |
| `page-path-python-intro.md`, `branding-path-python-intro.json` | same | `_pageLinks` lists the 6 project URLs |
| `screenshot-project-step-hello-world-1.png` (1440x3726) | https://projects.raspberrypi.org/en/projects/hello-world/1 | Step 1 "Print hello" of the first project |
| `page-project-step-hello-world-1.md`, `branding-project-step-hello-world-1.json` | same | Branding copied from the job result (see `_capture._note`) |

Captured 2026-12-19, 1440 viewport, logged out. Logged-in states (badges collected, ticked steps saved) not captured.

## Tokens (extracted)

| Role | Value |
| --- | --- |
| Font | **Lexend** everywhere (a font designed for reading ease) |
| Sizes | h1 40px, h2 32px (step) / 20px (path), h3-h4 24px, body 16px (step) / 20px (path) |
| Primary buttons | black `#000000` fill, white text; rendered as pills in the screenshots |
| Secondary | white fill, black text, 2px black outline (visual) |
| Green | `#40B652` (stage outlines, dashed connector, page tint behind the path) |
| Blue | `#33AAE1` (project hero band) |
| Link | `#232D9A` |
| Cards | white, radius 8px, shadow `0 0 8px rgba(0,0,0,.08)` |
| Step instruction box | pale green fill (≈`#e9f8ec`, visual estimate), no border |
| Code block | near-black, line numbers in grey, the **new line highlighted in light grey** |

## Path page layout (top to bottom)

1. Utility bar (black, 32px): foundation name left; English / Sign Up / Log In right.
2. Site bar: "code club Projects" logo, "Home", right "Find a project" + search icon.
3. Header split: left H1 "Introduction to Python: Variables, functions, and loops", a black "Python" chip, one paragraph; right a short share link box ("rpf.io/python-intro" + copy button) and **four accordion rows**: "What will I create?", "What do I need to know?", "What do I need?", "Mentor information".
4. Page background turns pale green. A card "Want to try coding with text?" with one black pill "Try the activity".
5. Strip: 4 badge icons, "Save your progress & collect badges!", "Log in or sign up" outline pill, 4 more badges.
6. **Stage label pill** (green 3px outline, icon + bold word + subtitle): "Explore - Get new skills". A **dashed green vertical line** connects every stage label and card down the page.
7. Project cards (≈666px wide, centred): header row with an **empty checkbox** + title ("Hello 🌍🌎🌏"); body: one-line description, grey chip "Badge not collected", black pill "Start project"; illustration on the right half.
8. Repeat: 3 Explore cards, "Design - Make design decisions" + 2 cards, "Invent - Create a unique solution" + 1 card.
9. Footer: "Published by Raspberry Pi Foundation", Accessibility / Cookies / Privacy / Translate.

The path text explains the structure in words: "3 Explore projects ... step-by-step instructions", "2 Design projects ... express themselves creatively", "1 Invent project ... meets a project brief". Every project ends with a 3-question quiz that awards the badge.

## Project step layout

1. Same two top bars.
2. **Project hero band** (full width minus 28px margins, blue, radius ≈24px): black chip with a signal-bars icon "Python - Level 1", H1 "Hello 🌍🌎🌏", a light card "This project is part of **Introduction to Python**" holding **six dashed empty circles** (one per path project), illustration on the right.
3. Two columns below: **left step rail** (≈270px) and **main white card** (≈1000px).
4. **Left rail:** vertical line with a dot per step: "What you will make", **"Say hello"** (current, grey highlight), "Sums and dates", "Roll a dice", "Get input", "Quick quiz", "Challenge". Under it: "Download PDF" outline pill, and a "Save your progress & collect badges!" card with three badges and "Log in or sign up".
5. **Main card:** optional "Beta — Make this project in our editor" promo (with editor screenshot), then H2 "Print hello", one sentence of concept ("In Python, `print()` outputs strings..."), then **a stack of pale-green instruction boxes, each with a 32px checkbox on its right edge**:
   - "Open the Hello starter project. The code editor will open in another browser tab."
   - "Find the `# Put code to run under here` line. Click below that line. The flashing | is the cursor..."
   - "Type the code to `print()` Hello to the screen:" + code block showing lines **20-21** of the file with the new line highlighted.
   - "**Test:** Click on the **Run** button to run your code. You should see `Hello` in the Text output area."
   - Plain paragraph between boxes for a new idea ("A **variable** is used to store values...").
   - "**Test:** Run your code to see the result:" + a cropped screenshot of the expected output panel ("Text Output / Hello 🌍🌎🌏").
   - "**Tip:** It's a good idea to run your code after every change so you can fix problems quickly."
6. Bottom of the card: two black pills, **"‹ What you will make"** (left) and **"Sums and dates ›"** (right). The buttons name the neighbouring steps.

## Imagery

- Flat, bright illustrations on project cards and the hero (one subject per card, simple shapes). Badges are round icons.
- Inside the steps, the only images are **cropped screenshots of the expected output**, used as proof of "this is what right looks like".

## Patterns worth taking for SparkWrist

1. **Every instruction is its own box with a tick-box the kid checks themselves.** Where: SparkWrist step-by-step lesson and take-home project instructions. Why for a 12-year-old: they always know which line they are on, and ticking is a small win every 30 seconds.
2. **"Test:" boxes that say exactly what you should see, with a picture of the expected output.** Where: after each code step in lessons and the code lab. Why: kids check themselves before asking; parents watching at home can tell if it worked.
3. **Code snippets show the real line numbers of the file and highlight only the new line.** Where: lesson code examples. Why: tells the kid where in their file the line goes and which line is new.
4. **A left step rail listing every step of the project with the current one highlighted; prev/next buttons at the bottom named after the neighbouring steps.** Where: week page and project page. Why: "Sums and dates ›" says where you are going; "Next" does not.
5. **Project hero shows the project's place in the path as a row of empty/filled slots.** Where: top of each week's page (six slots for the six weeks/projects). Why: the kid sees "this is project 1 of 6" without a map metaphor.
6. **Path page: stage labels in plain verbs ("Explore - get new skills", "Design - make choices", "Invent - make your own") joined by a single connector line, with one card per project.** Where: SparkWrist "The 6 weeks" page, replacing the island map. Why: progression is shown as a list a parent can read, with the fun in the project titles, not in scenery.
7. **Header accordions answering the parent's questions: "What will I make?", "What do I need to know?", "What do I need?", "Mentor information".** Where: SparkWrist "What we teach" and each week's public summary. Why for a parent: the four questions they actually have, closed by default.
8. **"Download PDF" of the project.** Where: take-home project page. Why: kids without a laptop at home can still do or show the project.

## Unresolved

- Logged-in state (ticked boxes saved, badges collected) and the quiz step were not captured.
- Mobile layout not captured.
