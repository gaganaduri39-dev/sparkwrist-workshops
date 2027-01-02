# SparkWrist Workshops

The website and learning site for **SparkWrist Workshops**, our FBLA Event Planning project at **Bridgeland High School**. High schoolers teach **Python and cybersecurity** to 6th to 8th graders in free weekly workshops for 6 weeks. Each student brings food items for a food drive and gets a wristband for all six weeks.

> Bring a can. Learn to code.

(To change the slogan, edit `slogan` in `js/content.js`.)

## What's in it

| Page | What it does |
| --- | --- |
| `index.html` | The workshops page: what we teach, the six weeks, screenshots of the learning site, Sparky, how it works, where the food goes, parents, team, FAQ. |
| `app.html` | The learning site. Students log in, follow each week's lesson, write Python in the built-in editor, and turn in a project. Leaders teach from it and grade from it. |
| `order.html` | The parent sign-up form. Sign-ups go to the leader hub. |

## The six weeks

| Week | Python | Security idea | Project (turned in and graded) |
| --- | --- | --- | --- |
| 1 Hello, Python | print, variables, input, types, int() and str(), ** // %, f-strings, reading errors | How many PINs and passwords exist, and how long trying them all takes | Codename generator |
| 2 Crack the Vault | comparisons, if / elif / else, and / or / not, while loops, break, random | Brute force, lockouts, halving a search | Vault game with a lockout |
| 3 Secret Codes | for loops over text, ord() and chr(), % 26, building strings | Encryption, keys, and cracking a cipher by trying every key | Caesar cipher machine |
| 4 Password Checker | functions with parameters and return, True / False checks | Search space as pool ** length, common passwords, passphrases, two-step login | Password strength checker |
| 5 Spot the Phish | lists, dictionaries, split() | Phishing red flags, reading which site a link really leads to | Phishing quiz game |
| 6 Showcase Day | functions behind a menu, checking input, testing edge cases, reading tracebacks | Why a program checks what someone types | Security toolkit, presented to parents |

The level is set for grades 6 to 8: data types, compound conditionals, loops, functions with parameters, lists and dictionaries, and testing with unexpected input. Every step is predict-then-run or find-the-bug, and the leader script talks to students as 11 to 14 year olds.

Every week has the same five tasks: **Step by step** (the lesson, with examples students can run), **Code lab** (short challenges that check themselves), **Drill**, **Quiz**, and **Project**.

**Where the curriculum comes from:** it follows the [2026 CSTA PK-12 Computer Science Standards](https://csteachers.org/pk12standards/), mostly the middle school ones, the official Python tutorial for how the language works, CISA's Secure Our World tips, and the big ideas in Google's Be Internet Awesome and Common Sense Education. We don't copy their materials. Each week's standards are on its run sheet.

## How Python runs

Students type Python in an editor on the page and press Run. Nothing is installed and no outside account is needed.

- The Python engine is [Skulpt](https://skulpt.org) (MIT licence, in `py/`). It runs in the browser.
- It runs inside a hidden, sandboxed iframe (`py/runner.html`), so student code can't touch the page, the account or anyone's data. That one page is the only place the site allows code to be built from text.
- `input()` works, endless loops can be stopped with the Stop button, and each error comes with a plain-English hint plus the real Python error.
- Code lab challenges and projects have automatic checks (`checks` in `js/content.js`). They run the student's program with set inputs and look at what it prints.

## For leaders

Log in at `app.html`. Leaders see:

- **Run sheets:** for each week, the plan with minutes, what to bring, a word-for-word script, the rubric, quiz answers, common mistakes to watch for, and the answer key. **Teach mode** shows one step at a time on the projector with the example code ready to run.
- **Grade projects:** every turned-in project, oldest ungraded first. Open one to read and run the student's code, tick the 4-point rubric, write feedback, and either save the grade or send it back to fix. Students see the score and feedback on their project page.
- **Class:** the class code, every student's progress and scores, attendance per week, password resets, and a CSV download of attendance and grades.
- **Parent sign-ups:** everyone who filled in the sign-up form.

The answer key lives in `answers.js`, which is never sent to students.

## Accounts and privacy

- Accounts are saved on the workshop server so students can log in from any laptop and leaders can grade.
- Students use a **made-up nickname**, a grade and a password. No real name, email or birthday. They need the **class code** (written on the board) to sign up.
- Nobody can sign up as a leader. Leader accounts are created from the `ADMIN_NAME` and `ADMIN_PASSWORD` variables on the server (more with `ADMIN_ACCOUNTS="Name:password,Name:password"`). Changing `ADMIN_PASSWORD` resets the admin's password.
- Passwords are never stored: only a salted scrypt hash. Sessions use an HttpOnly cookie. Log-ins and sign-ups are rate limited.
- Only leaders can see students' code and progress. The parent sign-up form collects a parent's name and email, and only leaders can see those.
- Sparky never logs what students type.

### A record of accounts in MySQL

When the `MYSQL_URL` variable is set, the server also keeps a record of every account in a MySQL database (`accounts-db.js`), so the owner can see who has signed up and when.

- The site does **not** run from MySQL. Accounts, passwords, progress and projects stay in `DATA_DIR/db.json`. If MySQL is down, logging in and saving work carry on, and the record catches up when it is back.
- Table `accounts`: one row per account that exists now. Columns: `nickname`, `role` (kid or leader), `is_admin`, `grade`, `wristband`, `created_at`, `last_login_at`, `weeks_finished`, `projects_turned_in`. Refreshed at sign up, at log in, and every 10 minutes.
- Table `account_events`: one row each time an account is made or deleted, with the role, grade and time but no nickname.
- Never copied: passwords or their hashes, login sessions, students' code, the class code. Times are UTC.

Useful queries:

```sql
SELECT nickname, grade, created_at, last_login_at, weeks_finished FROM accounts WHERE role = 'kid' ORDER BY created_at DESC;
SELECT grade, COUNT(*) AS students FROM accounts WHERE role = 'kid' GROUP BY grade;
SELECT DATE(happened_at) AS day, COUNT(*) AS accounts_made FROM account_events WHERE event = 'created' GROUP BY day ORDER BY day;
```


## Food drive goal

Each student logs the canned goods they handed in on their home page: 0 to 3, nothing higher (`POST /api/me/cans`,
checked on the server). The number is kept on the student's account in `DATA_DIR/db.json`. The home page and the food
drive page show the total against the goal (`GET /api/cans`, a count with no names). The goal is `food.goal` in
`js/content.js` (90) and the limit is `CAN_LIMIT` in `api.js` (3).

## Editing content

**Everything you'd want to change is in `js/content.js`**: the slogan, the food drive details, session details, FAQ, team roles, and all 6 weeks (lessons, examples, code lab challenges, quizzes, projects, rubrics, run sheets). Anything in `[square brackets]` is a placeholder the team still needs to fill in.

- **Start date:** set `startDate: "2027-01-12"` (the Week 1 date) and the site shows "this week" and dates.
- **Food bar:** set `food.collected` and `food.goal` to real numbers.
- **Answer key:** `answers.js`. If you change a challenge or project, update its solution there.

## Sparky (helper robot)

The "Ask Sparky" button opens a chat helper for tech trouble and for this week's lesson. It explains errors and ideas, but it never gives quiz answers and never writes a student's project for them.

- **Instant answers** come from the help topics in `js/content.js` (`sparky.topics`).
- **AI answers** come from a hosted API by key, set as a Railway variable: NVIDIA when `NVIDIA_API_KEY` is set (model in `NVIDIA_MODEL`), otherwise Groq with `GROQ_API_KEY` (model in `GROQ_MODEL`). Set `ANTHROPIC_API_KEY` to use Claude instead (`SPARKY_MODEL`). There is no self-hosted model. With no key, Sparky says he can't answer right now.
- If the AI is busy or off, students still get the built-in answers.

## Run it on your computer

Needs Node 18 or newer.

```bash
npm install
```

```bash
ADMIN_PASSWORD=pick-a-long-password npm start
```

Then open http://localhost:3000. Data is saved in `data/db.json` (set `DATA_DIR` to change where).

## Hosting (Railway)

Connect this GitHub repo; Railway runs `npm start`. Set these variables on the service:

| Variable | What it's for |
| --- | --- |
| `DATA_DIR` | Where accounts and projects are saved. Point it at a volume (for example `/data`) so they survive new deploys. |
| `MYSQL_URL` | Optional. A MySQL address (`mysql://user:password@host:port/database`). When set, a record of every account is kept there. On Railway: `${{MySQL.MYSQL_URL}}`. |
| `ADMIN_NAME`, `ADMIN_PASSWORD` | One admin account. |
| `ADMIN_ACCOUNTS` | More admins, written as `Name:password,Name:password`. |
| `NVIDIA_API_KEY` | An NVIDIA key for Sparky's AI. Used first when set. |
| `NVIDIA_MODEL` | Which NVIDIA model to use (optional). |
| `GROQ_API_KEY` | A Groq key for Sparky's AI, used when there is no NVIDIA key. |
| `GROQ_MODEL` | Which Groq model to use (optional). |

`server.js` adds security headers (CSP, HSTS, no framing) and only serves the public files.

## Tech

Plain HTML, CSS and vanilla JavaScript with no build step. The server is plain Node with no framework: `server.js` (pages and headers), `api.js` (accounts, projects, grading) and `sparky-server.js` (the helper). Fonts (from Google Fonts): Montserrat for headings, Open Sans for reading, Baloo 2 for the wordmark, and Atkinson Hyperlegible Mono for code, where 0 and O, 1 and l must look different. Artwork is drawn in code in `js/ui.js`.
