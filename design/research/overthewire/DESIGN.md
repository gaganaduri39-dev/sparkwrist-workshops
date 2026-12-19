# OverTheWire Bandit: a beginner security wargame level page

**Why it is here:** Bandit is the classic free "first wargame" for learning the command line and basic security thinking, often recommended to middle and high schoolers before CTFs. Its level pages are tiny and rigidly structured: **goal, tools you may need, a tip**. That skeleton is exactly what SparkWrist's cybersecurity tasks need (password strength, phishing inbox, Caesar cipher, etc.), and it is the opposite of the soft, decorated cards on the current site.

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-bandit-level1.png` (1440x1055) | https://overthewire.org/wargames/bandit/bandit1.html | Level page "Bandit Level 0 → Level 1" |
| `page-bandit-level1.md`, `branding-bandit-level1.json` | same | |

Captured 2026-12-19, 1440 viewport. No login exists; the game itself is played over SSH, outside the browser, so there is no "challenge UI" to capture beyond this page.

## Tokens (extracted, plus visual notes)

| Role | Value |
| --- | --- |
| Font | Pontano Sans (body); h1 ≈29px, h2 24px, body 16px |
| Accent | terminal green `#00FF00` on black (help buttons, SSH box border) |
| Header | dark grey bar with a photo banner at left (site in-joke imagery) |
| Section headings | light grey (≈`#999`), larger than body: the headings recede, the content leads |
| Buttons | black fill, green text, 2px green border, radius 10px ("Donate!", "Help!?") |
| Base unit | 10px (extracted) |

## Layout

- **Left sidebar (≈200px):** a black box with green border and green text: "SSH Information / Host: bandit.labs.overthewire.org / Port: 2220". Under it the game name in an outline font, then **every level as a plain text link** ("Level 0", "Level 0 → Level 1", ... "Level 33 → Level 34"); the current level is greyed out.
- **Main column:** H1 "Bandit Level 0 → Level 1"; grey H2 **"Level Goal"** with one paragraph; grey H2 **"Commands you may need to solve this level"** with a comma-separated row of command names, each linking to its manual page (`ls, cd, cat, file, du, find`); then **"TIP:** Create a file for notes and passwords on your local machine!" and two short paragraphs on why.
- Top-right: "Donate!" and "Help!?" buttons.
- No progress bar, no points, no art inside the content area. Total content ≈300px tall.

## What is weak (do not copy)

- The header art is an in-joke photo; the green-on-black box and the outline font look dated.
- No sense of progress beyond the greyed link, and passwords are not saved (the page says you must start over if you lose them).

## Patterns worth taking for SparkWrist

1. **Every security challenge uses the same three blocks in the same order: Goal (one paragraph), Tools you may need (a short linked list), Tip.** Where: SparkWrist week 3-5 cybersecurity tasks (password checker, phishing inbox, cipher). Why for a 12-year-old: the goal is always in the same place, so they read it; "tools you may need" is a hint that does not give the answer away.
2. **"Tools you may need" links to a short reference for each tool.** Where: link each Python function or concept named in a task to a one-screen reference card. Why: the kid learns to look things up, which is the real skill.
3. **A persistent "connection details" box above the level list.** Where: SparkWrist leader teach mode / projector view: class code and Wi-Fi or room info in one fixed box. Why: the thing everyone asks for twice is always visible.
4. **All levels listed as plain links in a sidebar, current one marked.** Where: week page task list. Why: the whole path is visible and scannable without a map illustration.
5. **Grey, quiet section headings with dark body text.** Where: task pages. Why: the instructions are the loudest thing on the screen, not the labels.

## Unresolved

- No interactive state exists to capture (the challenge happens in a terminal).
