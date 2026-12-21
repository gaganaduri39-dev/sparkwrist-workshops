# TryHackMe logged-in screens (sent by the owner)

The owner sent four screenshots of their own logged-in TryHackMe account. The images are kept out of the repo, at
`design/research/tryhackme/raw/owner/32.webp` to `35.webp` (git-ignored). Open them with the Read tool and copy the layout and patterns, not the art or the words.

## Dashboard (32.webp, 33.webp, 34.webp)
- **App bar:** logo left; icon-over-label nav (Dashboard, Learn, Practice, Compete) with the active item in white and the rest muted; right side: search, bell, one bright "Go Premium" button, two small counters (points with a diamond, streak with a flame), round avatar with the initial.
- **Two-column body, about 1010px wide:** left column about 670px, right column about 325px, 20px gap. Every block is a flat panel one shade lighter than the page, radius about 4px, with no shadows.
- **Greeting strip:** a small mascot, then "Hey <name>!" bold with a one-line intro. Ours: "Welcome back, <nickname>", without the mascot.
- **"My Learning" panel:** title left; tabs right (Current / Recent / Saved) with an icon each and an underline on the active tab. Inside: a module header row ("Module 1", "Introduction to Cyber Security") and a path view with the rooms as nodes joined by a line. The next room has a bright "Next room" tag. Bottom row: a "Classic view" toggle left and an outlined "View path" button right.
  - Ours: the 6 weeks as the path, the current week marked with a "Next" tag, and a toggle for a plain list view. Do not use 3D art: use simple nodes (number, status) and the line.
- **Right column panels:**
  - A highlight card with a short title, one line and an outlined button.
  - "Weekly Mission": a list of goal rows, each with a small icon, the goal text, an "n / m" count right-aligned, and a thin progress bar under the row.
  - "Feed": empty state in a sunken box.
  - "Your Stats": avatar, name, "Level 1" with a thin progress bar, then 5 small stats (icon over number).
  - Ours: next workshop (Mon/Tue 3:10 PM, Room 2008), "This week" goals as mission rows (tasks done n/5 with thin bars), "Feedback from your leader" as the feed, and XP/level as one small line.
- **"New Rooms":** tabs (Recommended for you / New Rooms) over a row of 4 small room cards (icon, title, difficulty with signal bars). We probably skip this. If anything, it is "Practice" (the playground).

## Learn page (35.webp)
- Page header band: big H1 "Learn Cyber Security", 2-line sub, two inline stats, art right. Ours: a plain H1 and one line, no stats strip, no art.
- **Tab row** with an icon and label each (Roadmap, New Releases, Paths, Modules, ...), active underlined.
- **"Roadmap":** a centred vertical chain of steps.
  - Group header cards (bold title + 2-line description) alternate with path rows (thumbnail left, title, small "Path" tag, and a circular percent ring at the right).
  - The enrolled path has a bright 2px outline and a "Latest enrolled path" tab on its top edge.
  - Steps are joined by a vertical line with an arrowhead.
  - Ours: the 6 weeks as this chain, with the current week outlined and tagged, a percent ring per week, and done weeks with a check.

## What to drop
3D art, mascots, leagues/competition, premium upsells, streak flames as decoration, stat strips, uppercase brackets like [0x1].
