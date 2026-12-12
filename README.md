# SparkWrist Workshops

The website and learning site for **SparkWrist Workshops**, our FBLA Event Planning project at **Bridgeland High School**. High schoolers teach coding and cybersecurity to 4th and 5th graders in free weekly workshops for 6 weeks. They are free: each kid brings non-perishable food items and gets a SparkWrist wristband that covers all 6 weeks. Everything collected goes to a food bank to help families in our community.

> Spark lives with hope, and code with care five dollars gives a child a share!

## What's in it

| Page | What it does |
| --- | --- |
| `index.html` | The workshops page: a blue hero with our island artwork and Sparky, what the workshops are, the six weeks (pick a badge to see a week), real screenshots of the learning site, Meet Sparky, how it works, where the money goes, parents, team, questions |
| `app.html` | The learning site kids use during each workshop. Kids sign up with a made-up nickname, then work through each week: **step-by-step walkthrough → activity → quiz → take-home**. Leaders run each session from **Teach mode** (`Leader hub → Start teaching`): put it on the projector, and it shows the step kids should be on, plus a "You say" script and tips. Use the arrow keys to move between steps. The menu sits in the blue header (My map, My skills, Certificate). The home screen is a map: each week is an island, a finished week gets a flag, and Sparky stands on the next one. Each week has 5 numbered tasks (Step by step, Activity, Drill, Quiz, Take home). Each finished week lights up a piece of their shield. All 6 unlock a printable certificate. Leaders get a **leader hub** with run sheets, quiz answers, a session log and progress for the kids on that laptop. |
| `order.html` | Sign-up form (parent, kid, grade, email, number of kids attending) with a confirmation. Free: families bring food items on the first day. |

**XP and levels:** kids earn XP for every task (+40), every skill learned (+50) and every shield piece (+100), and level up from Rookie to Spark Legend. Nothing extra is stored: XP is counted from their progress. Names and numbers are in `xp` and `levels` in `js/content.js`.

**The look:** flat colour blocks (blue, yellow, navy, white), thick navy outlines, big headings and very few boxes. No gradients or patterns.

**Artwork:** Sparky the robot, the islands and the six week pictures are our own drawings, made in code (`UI.sparky()`, `UI.island()`, `UI.scene()` and `UI.art(n)` in `js/ui.js`), so there are no image files to manage. The three app screenshots on the homepage are real captures saved in `assets/`.

**Shield:** each kid builds a 6-piece shield (redrawn from the OpenShield lightning-bolt logo). Every finished week lights up one piece, and all six power the bolt.

**Skills tracker:** every kid has 12 "I can..." skills, two per week: sequences, debugging, loops, shapes and turns, events, if/then, secret codes, strong passwords, spotting phishing, private info, code words, and show and tell. Dots show their last 4 drill answers, and 3 of 4 right earns a "Learned" stamp. Kids can print a **skills card** (a mini certificate), and leaders can click any kid to see accuracy per skill and who needs extra help.

**Drills:** each week has a drill that generates new questions every time, so kids can't memorize answers. A missed question comes back two questions later, and about a third of questions review earlier weeks. Kids need 8 right to finish, and the activity, drill and quiz together punch the week.

**Where the curriculum comes from:** we follow the same big ideas as Code.org's CS Fundamentals (unplugged activities, sequences, loops, events, conditionals and debugging), the CSTA K-12 CS Standards for grades 3 to 5, Google's Be Internet Awesome, Common Sense Education, and CISA's Secure Our World tips. We don't copy their materials. Each week lists its CSTA standards in the leader hub.

The six activities run right in the browser:
1. Program the robot (sequences and debugging)
2. Draw with loops (repeat and turn angles)
3. Build the catch game (if/then rules, then play it)
4. Crack it, then lock it (Caesar cipher plus a password strength meter)
5. Real or Fake? (spotting phishing messages)
6. Get ready to present (Showcase Day plan)

**Sparky (helper robot):** the "Ask Sparky" button on every page opens a chat helper for tech trouble (log in, Scratch, Wi-Fi, frozen laptop) and for this week's lesson. It knows which week the kid is on, never gives quiz answers, tells kids to get a leader if something feels wrong, and blocks messages that look like personal info (emails, phone numbers, addresses, "my name is") before they leave the laptop.
- **Instant answers:** the quick buttons and common tech trouble are answered right away from the checked help topics in `js/content.js` (`sparky.topics`). Edit those to add your own.
- **AI answers (what we use now):** other questions go to our own private `ollama` service on Railway (the `ollama/ollama` image, model saved on a volume, no public URL). The site has `OLLAMA_BASE_URL=http://${{ollama.RAILWAY_PRIVATE_DOMAIN}}:11434` and downloads the model in `OLLAMA_MODEL` (default `llama3.2:3b`) on boot. Replies stream in word by word. If the AI is busy, slow or off, Sparky uses the built-in answers instead.
- **Speed note:** Ollama sees every CPU core on the host, not the few a Railway service really gets, and crawls if it uses them all. The server reads the container's real CPU limit and passes it as the thread count (override with `OLLAMA_THREADS`). Open `/api/sparky` in a browser to see which brain is on and how fast it is.
- **Claude instead:** add `ANTHROPIC_API_KEY` on the site service and Sparky uses Claude (`SPARKY_MODEL`, default `claude-opus-5-5`).
- We never log what kids type, only timings. Only the last 8 messages are sent, with no nicknames or progress.

## Editing content

**Everything you'd want to change is in `js/content.js`**: the slogan, the food drive details (`foodItems`, `foodBank`, `wristbandPhrase`, `pitch`), session details, items collected, FAQ, team roles, all 6 weeks (lessons, activities, quizzes, take-homes and leader run sheets), the leader code and the start date. Anything in `[square brackets]` is a placeholder and shows up highlighted in yellow on the site.

- **Logo:** to use an image instead of the built-in wordmark, save it as `assets/logo.svg` and set `logoImage: "assets/logo.svg"`.
- **Start date:** set `startDate: "2027-01-12"` (the Week 1 date) and the site shows "this week" and dates for each week.
- **Food bar:** set `food.collected` and `food.goal` to real numbers. Until then the site shows `[000]` placeholders.
- **Slogan:** it still mentions five dollars. The team needs to pick a new one; change `slogan` when you have it.
- **Leader code:** change `leaderCode` before the first session.

## Accounts and privacy

Accounts live only in the browser on the laptop where they were made (localStorage). Nothing is sent to a server (Sparky chats are the only thing that leaves the laptop, and only when AI is turned on). Kids use a made-up nickname: no real names, emails or birthdays. Passwords are never stored. They're salted and hashed with PBKDF2-SHA256 (210,000 rounds) using the browser's Web Crypto API. The leader code is a light gate, not real security. Leader accounts can only see kid progress on the same laptop.

## Run it on your computer

Any of these work:

- **Easiest:** double-click `index.html`.
- **With Node 18+:** run `npm start` (the default port is 3000; set `PORT` to use another one), then open http://localhost:3000

## Free hosting

- **Railway:** connect this GitHub repo. Railway runs `npm start` automatically. `server.js` adds security headers (CSP, HSTS, no framing) and only serves the public files.
- **GitHub Pages:** go to Settings → Pages → Deploy from branch → `main` / root.
- **Netlify:** drag the folder onto app.netlify.com/drop.

## Tech

Plain HTML, CSS and vanilla JavaScript with no build step. The only server dependency is the Anthropic SDK, used by Sparky (`sparky-server.js`). Fonts are Bricolage Grotesque (headings) and DM Sans (body) from Google Fonts. The layout is checked at 375, 768 and 1440 px wide, works with a keyboard, and respects reduced-motion settings.
