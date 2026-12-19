# Code Club: free volunteer-run coding clubs (parent and volunteer trust)

**Why it is here:** Code Club is the closest real-world match to SparkWrist's model: **free**, **after-school**, **run by volunteers in schools**, for school-age kids, under a named parent charity. Its home page shows how such a program earns a parent's trust in a few seconds: who runs it, how big it is, how it keeps kids safe, and three clear ways in (join, run, volunteer).

## Capture context

| File | URL | What it shows |
| --- | --- | --- |
| `screenshot-home.png` (1440x5851) | https://codeclub.org/en/ | Home page |
| `page-home.md`, `branding-home.json` | same | |

Captured 2026-12-19, 1440 viewport. Desktop only. (Note: the page's robots meta was `noindex, nofollow` at capture time; content was public.)

## Tokens (extracted)

| Role | Value |
| --- | --- |
| Font | Lexend (all text) |
| Sizes | h1 56px, h2 40px, h3 24px, body 20px |
| Green (brand block, safeguarding band) | `#41B653` |
| Indigo (stat tile, start-a-club band) | `#4649A0` |
| Pink (news cards) | `#FFD1E6` |
| Buttons | black fill, white text, rendered as pills (≈36px tall); secondary white with 2px black outline |
| Cards | radius 24px, padding 24px, shadow `0 0 8px rgba(0,0,0,.08)` |
| Inputs | white, 1px `#212121` border, radius 10px |

## Section order

1. Black utility bar: "Raspberry Pi Foundation" logo (parent org, top-left, on every page) | English, Sign Up, Log In.
2. Nav: logo + four verbs: **Join a club · Run a club · Start coding · Partner with us**.
3. **Hero split 50/50** (radius ≈16px blocks): left green block, H1 "We are Code Club", one sentence, two buttons "Find a club" (solid) and "Run a club" (outline); right a **real photo of three kids laughing at a laptop** with a small hand-drawn lightning doodle.
4. **Three stat tiles** in a row, each a different flat colour with one big icon: "2+ million young people involved in Code Club over 10 years", "100+ countries have active Code Clubs", "90% of young people increase their skills and independence in coding".
5. "Join the Code Club community" centred H2 + one sentence ("Code Clubs are **free and open to all school-aged young people**...").
6. **Three audience columns**, each: icon in braces, H2 "Join a club" / "Run a club" / "Volunteer at a club", two lines, one black pill CTA naming the action ("Join a Code Club", "Run a Code Club", "Volunteer at a Code Club").
7. Story: video thumbnail with play button left, yellow card right ("Meet the community", a named student's story, "Read Sahibjot's story").
8. **"A safe space to create"** full-width green band: "Safeguarding is at the heart of everything we do. Our safeguarding resources help make sure you have the right policies and practices in place..." + "Learn about safeguarding".
9. "Explore our coding projects" blue card + photo of a kid at a laptop.
10. "The latest news and stories": three pink cards with photo, title, date, "Read more"; "See all blog posts".
11. "Learn how to start a club": indigo band, email + country form, "Submit".
12. "Code Club is part of the Raspberry Pi Foundation" yellow band: one paragraph ("an independent, global charity..."), photo of a girl and an adult volunteer at a laptop, "raspberrypi.org".
13. Newsletter row, footer (Get involved / Learn / Our community / Support), bottom line "© 2024 Raspberry Pi Foundation UK Registered Charity 1129409".

## Imagery

- **Real photos of kids and adult volunteers in real classrooms** (laptops, desks, school walls). No stock-looking studio shots, no mascots.
- Icons are simple line icons inside curly braces (the club's code motif). Illustration is limited to small doodles.

## What is weaker

- Rainbow of block colours (green, indigo, peach, blue, pink, yellow) on one page: friendly but busy; SparkWrist should not copy the multicolour blocks.
- The stats are global, so they work for a big charity; a first-year program cannot borrow that move without real numbers.

## Patterns worth taking for SparkWrist

1. **Name the adult/parent organisation at the very top of every page and again in its own section near the bottom.** Where: SparkWrist header and a "Who runs this" block (Bridgeland High School FBLA, advisers Mr. Thomas Mosely and Mr. Rayvan Watson). Why for a parent: "who is responsible" is the first trust question; answering it in the first 50px settles it.
2. **Navigation made of verbs for each audience: Sign up, Bring food, Log in, For leaders.** Where: SparkWrist main nav. Why: each visitor finds their own door without reading.
3. **Three audience columns, each with one named CTA.** Where: SparkWrist home: "Sign up your kid" (parents), "Log in to the workshop" (students), "Drop off food" (anyone). Why: parents and kids are different readers; separate doors stop the parent landing on the student class-code form (a STUCK point in our journeys doc).
4. **A dedicated "safe space" band with one sentence and a link to the full policy.** Where: SparkWrist home and parents page: who supervises, nicknames not real names, no personal data, the permission slip. Why: safety stated plainly beats safety implied by cartoons.
5. **Real photos of kids at laptops with an adult nearby.** Where: hero and "who runs this". Why: photos of the actual room are the strongest "this is real" signal; only use photos we have consent for.
6. **Legal identity line in the footer (charity number there; for us: school name and FBLA chapter, contact email).** Where: SparkWrist footer. Why: a verifiable line a parent can check.

## Unresolved

- "Find a club" map and the safeguarding policy page were not captured.
- Mobile layout not captured.
