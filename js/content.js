/*
 * SparkWrist Workshops: ALL editable content lives in this one file.
 * Lessons, activities, quizzes, leader plans, FAQ, team and placeholders.
 * Change text here; you never need to touch the layout code.
 *
 * Anything in [square brackets] is a placeholder we haven't decided yet.
 * The site highlights placeholders so they're easy to find.
 */
window.SPARK = {
  // Set to "assets/logo.svg" to use an image logo instead of the built-in wordmark.
  logoImage: "",

  // The slogan: shown in the yellow band and at the bottom of every page.
  slogan: "Bring 3 canned goods. Learn to code.",

  /* How it works now: the workshops are free. Each student brings 3 canned goods and gets a wristband for all 6 weeks.
     Always say "canned goods", never just "food", so nobody brings food that spoils.
     Fill these in when the team decides. They are used all over the site. */
  foodItems: "3",                            // how many canned goods each student brings
  foodBank: "MESA Outreach",     // where everything we collect goes
  wristbandPhrase: "[new wristband phrase]", // the words printed on the wristband
  // The one-line pitch. {items} and {bank} are filled in from the two lines above.
  pitch: "Free Python and cybersecurity workshops for 6th to 8th graders. Bring {items} canned goods to get a wristband. Every can goes to {bank}.",

  school: "Bridgeland High School",
  email: "gaganaduri835@gmail.com",
  formLink: "https://docs.google.com/forms/d/1lolNH5h-trfcTCoqVz2n1O2Wsu75f9EmmeFj5FKlsZE/viewform", // permission slip form

  // The class code (students) and leader code are NOT in this file, because this file is public.
  // They live on the server. Leaders see them in the leader hub under Class.

  // Date of the Week 1 session (YYYY-MM-DD). Used to show "this week" and dates.
  // Leave empty until it's decided.
  startDate: "",

  /* Skills each student earns. "can" is the line on their stamp and skills card.
     A drilled skill is learned after 3 of the last 4 drill answers are right. */
  skills: {
    printinput: { name: "Print and input", can: "I can use print() and input() to make a program talk and listen.", week: 1 },
    variables: { name: "Variables and types", can: "I can store text and numbers in variables and convert between them with int() and str().", week: 1 },
    conditionals: { name: "If / else", can: "I can use if, elif and else, and join checks with and / or.", week: 2 },
    loops: { name: "While loops", can: "I can use a while loop to repeat code until something changes.", week: 2 },
    strings: { name: "Strings and for loops", can: "I can loop through text one letter at a time.", week: 3 },
    caesar: { name: "Caesar cipher", can: "I can encrypt and crack a Caesar cipher.", week: 3 },
    functions: { name: "Functions", can: "I can write a function with def and use what it returns.", week: 4 },
    passwords: { name: "Strong passwords", can: "I can explain what makes a password strong.", week: 4 },
    lists: { name: "Lists", can: "I can store many values in a list and loop through them.", week: 5 },
    phishing: { name: "Spot the phish", can: "I can spot the red flags in a phishing message and know what to do.", week: 5 },
    debug: { name: "Debugging", can: "I can read an error message and fix the bug.", week: 6 },
    explain: { name: "Show and tell", can: "I can explain how my program works.", week: 6, noDrill: true }
  },

  // Where our lessons come from, shown to leaders and in the README.
  // We follow the same big ideas as these free curricula; we don't copy their materials.
  sources: [
    "CSTA K-12 Computer Science Standards, grades 6 to 8 (Level 2). Each week's standards are listed on its run sheet.",
    "The official Python tutorial at docs.python.org, for how the language works",
    "CISA's Secure Our World tips: strong passwords, password managers, two-step login and recognizing phishing",
    "Google's Be Internet Awesome and Common Sense Education digital citizenship lessons for middle school"
  ],

  /* Word banks the drills pull random questions from. Add more any time. */
  drillBank: {
    words: ["CAT", "DOG", "SUN", "BUG", "KEY", "CODE", "SAFE", "LOCK", "STAR", "FISH", "BAND", "LOOP", "BYTE", "HACK"],
    names: ["Fox", "Taco", "Nova", "Pixel", "Comet", "Blaze"],
    things: ["rush", "prize", "threat", "link", "typo", "login", "gift", "alert"],
    // Made-up sites for "which link is real?" questions: [the real site, a real link, fake links]
    links: [
      ["gamehub.com", "https://gamehub.com/login", ["https://gamehub.com.login-check.net/", "https://gamehub-login.com/account", "https://login-check.net/gamehub.com"]],
      ["mybank.com", "https://mybank.com/signin", ["https://mybank.com.secure-verify.co/", "https://mybank-alerts.com/signin", "https://secure-verify.co/mybank.com"]],
      ["schoolmail.org", "https://schoolmail.org/inbox", ["https://schoolmail.org.reset-now.net/", "https://schoolmail-reset.org/inbox", "https://reset-now.net/schoolmail.org"]]
    ],
    // Sparky uses these to explain a word.
    vocab: [
      ["Variable", "A named box that holds a value, like color = \"blue\""],
      ["String", "Text inside quotes, like \"hello\""],
      ["Function", "A named block of code you can run again and again. You make one with def"],
      ["Parameter", "A value a function is given, listed inside its brackets"],
      ["Loop", "Code that repeats. A while loop repeats until its check is false; a for loop goes through items one at a time"],
      ["List", "One variable that holds many values in order, inside square brackets"],
      ["Indentation", "The 4 spaces at the start of a line that tell Python which lines belong to an if, a loop or a function"],
      ["Bug", "A mistake in a program"],
      ["Debugging", "Finding and fixing mistakes in code"],
      ["Cipher", "A way to scramble a message into a secret code"],
      ["Key", "The secret number or word that scrambles and unscrambles a message"],
      ["Encryption", "Scrambling a message so only someone with the key can read it"],
      ["Brute force", "Trying every possible password or key until one works"],
      ["Phishing", "A fake message that tries to trick you into giving up a password or personal info"],
      ["Two-step login", "A code as well as your password, so a stolen password isn't enough to get in"],
      ["Password manager", "An app that remembers a different strong password for every site"]
    ],
    messages: [
      { from: "Your teacher, on the class website", text: "Reminder: the science project is due Thursday.", fake: false, flag: "" },
      { from: "FreeCoins <win@coins-free.biz>", text: "Type your password in the next 5 minutes to get 5,000 free coins!", fake: true, flag: "It asks for your password" },
      { from: "Grandma", text: "Can't wait to see you Sunday!", fake: false, flag: "" },
      { from: "Security Alert", text: "Your account was hacked! Click here in 2 minutes or lose everything!", fake: true, flag: "It rushes you and scares you" },
      { from: "new_friend_22", text: "Don't tell your parents we're chatting. What school do you go to?", fake: true, flag: "It asks you to keep secrets and share private info" },
      { from: "Your coach", text: "Practice moved to 5:00 today.", fake: false, flag: "" },
      { from: "Prize Center <prizes@phone-winner.co>", text: "You won a FREE phone! Click the link to claim.", fake: true, flag: "A prize that's too good to be true, from a strange address" },
      { from: "GameHub Support <help@gamehub-acc0unt.net>", text: "Your account will be deleted. Log in here to save it.", fake: true, flag: "The sender's address is spelled wrong" },
      { from: "Login code", text: "Hey, I sent my code to your phone by mistake. Can you send it back to me?", fake: true, flag: "It asks for a login code" }
    ]
  },

  session: {
    when: "Every Monday and Tuesday. Drop-off 3:10 PM (middle school lets out at 3:05 PM), pick-up 4:05 PM.",
    where: "Room 2008, Bridgeland High School",
    minutes: "55",
    ratio: "Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher)"
  },

  /* XP and levels on the learning site. XP is worked out from what a student has finished:
     each task done, each skill learned, and each finished week (piece). Change names or numbers here. */
  xp: { task: 40, skill: 50, piece: 100 },
  levels: [
    { at: 0, name: "Rookie" },
    { at: 200, name: "Explorer" },
    { at: 500, name: "Coder" },
    { at: 900, name: "Debugger" },
    { at: 1300, name: "Code Breaker" },
    { at: 1800, name: "Defender" },
    { at: 2300, name: "Spark Legend" }
  ],

  /* Sparky: the workshop helper robot (bottom-right button on every page).
     With ANTHROPIC_API_KEY set on the server, Sparky answers with Claude.
     Without it, Sparky still answers from the help topics below. */
  sparky: {
    name: "Sparky",
    hello: "Hi, I'm Sparky! I help with tech trouble and with this week's lesson. What do you need?",
    privacy: "Never type your real name, address, phone number, school or passwords here.",
    quick: ["I can't log in", "My code has an error", "Help with this week", "What's a variable?", "How do I turn in?"],
    stuck: "I'm not sure about that one. Raise your hand and a leader will come help you.",
    personal: "Whoa, that looks like personal info! Please don't share your real name, address, phone, email or passwords online, not even with me. Try asking again without it.",
    topics: [
      { k: ["log in", "login", "sign in", "password", "forgot", "can't get in", "cant get in"], a: "Check your nickname is spelled the way you made it, and that Caps Lock is off. Forgot your password? Raise your hand. A leader can reset it from the Class page." },
      { k: ["class code", "sign up", "signup", "make an account"], a: "To make an account you need the class code. It's written on the board in the workshop room. Pick a nickname, not your real name." },
      { k: ["indent", "indentation", "spaces", "unindent"], a: "Lines inside an if, a loop or a function need 4 spaces at the start, and they all have to line up. Press Tab in the editor to type 4 spaces. Check the line the error names, and the one above it." },
      { k: ["syntax", "syntaxerror", "bad input", "colon", "quote", "bracket"], a: "A SyntaxError means Python couldn't read a line. Go to the line number in the error and check for a missing colon (:), a missing quote (\") or a missing bracket. Check the line above it too." },
      { k: ["nameerror", "not defined", "doesn't know"], a: "A NameError means Python doesn't know that name. Check your spelling and capital letters. Text needs quotes, and a variable has to be made before you use it." },
      { k: ["error", "red", "bug", "won't run", "wont run", "doesn't work", "doesnt work", "broken", "crash"], a: "Errors are normal! Read the red box: it names the kind of error and the line number. Go to that line and check the line above it too. Look for a missing colon, quote or bracket, and check your spelling. Fix one thing, then press Run again." },
      { k: ["never stops", "infinite", "forever", "stuck running", "stop button"], a: "Press Stop. A loop that never ends means nothing inside it changes. In a while loop, make sure something in the loop moves it toward the end, like tries = tries + 1." },
      { k: ["turn in", "turn it in", "submit", "grade", "graded", "score", "feedback"], a: "Open the Project task for that week. Press Check my code, write a short note, then press Turn in. A leader grades it, and your score and feedback show up on that same page. You can fix it and turn it in again." },
      { k: ["wifi", "wi-fi", "internet", "offline", "no connection", "not saved", "save"], a: "Look at the Wi-Fi icon in the corner. If it has an X, click it and ask a leader which network to pick. Your work saves to the workshop site when you're online, so you can log in from any laptop." },
      { k: ["frozen", "freeze", "not responding", "slow", "lag"], a: "If your code is still running, press Stop. If the page is stuck, refresh it: your code is saved. If the whole laptop is frozen, tell a leader." },
      { k: ["battery", "charge", "charger", "dead", "power"], a: "Ask a leader for a charger or a loaner laptop. Your work is saved to your account, so just log in on the other laptop." },
      { k: ["zoom", "too big", "too small", "can't see", "cant see"], a: "Press Ctrl and + to make things bigger, Ctrl and - to make them smaller, and Ctrl and 0 to reset. On a Mac use Cmd." },
      { k: ["where", "find my lesson", "what do i do", "lost", "next"], a: "Log in, then look at your Home page. The big button shows exactly where you left off. Each week has 5 tasks: Step by step, Code lab, Drill, Quiz and Project." },
      { k: ["quiz", "answer", "answers"], a: "I can't give quiz answers, but I can help you think! Go back to the Step by step lesson for that week, then try the drill. You need 2 out of 3 on the quiz." },
      { k: ["certificate", "progress", "six weeks", "stamp"], a: "Finish a week's code lab, drill and quiz and that week says Finished on your Home page. Finish all 6 to earn your certificate." }
    ]
  },

  home: {
    title: "Learn to code. Stay safe online.",
    note: "Run by Gagan Aduri, Krishay Kondapalli and Woody Liu, students at Bridgeland High School. Supervised by Mr. Thomas Mosley (FBLA adviser) and Mr. Rayvan Watson (computer science teacher).",

    // The strip that moves under the homepage hero: [icon, words]. Icon names are the ones in js/icons.js.
    strip: [
      ["python", "Python"], ["cube", "Variables"], ["keyboard", "Input and print"], ["branch", "If and else"], ["loop", "Loops"],
      ["gears", "Functions"], ["list", "Lists"], ["bug", "Debugging"], ["secret", "Codenames"], ["key", "Brute force"],
      ["padlock", "Caesar cipher"], ["shield", "Strong passwords"], ["fish", "Phishing"], ["phone", "Two-step login"], ["trophy", "Showcase Day"]
    ],
    // The animation beside "How it works". From LottieFiles, used under the Lottie Simple License.
    // "programing" by Radio Televisión Dominicana: https://lottiefiles.com/animations/programing-gktu2hCZMj
    lottie: { file: "assets/lottie/programming.json" },
    // The editor on the homepage. Visitors press Run and type answers, with no account. Each program is one taught in that week.
    tryIt: {
      title: "Try it. This is real Python.",
      lead: "This is the editor students use every week. Pick a program, press Run and type an answer. Then change a line and run it again.",
      programs: [
        { week: 1, name: "Codename", file: "codename.py", tip: "Change the 2 on line 5 to another number, then run it again.",
          code: `# Ask, remember, answer.
name = input("Pick a codename: ")
lucky = int(input("Lucky number? "))

print("Welcome, agent " + name + str(lucky * 2))
print("Your codename has", len(name), "letters.")
` },
        { week: 2, name: "Vault lockout", file: "vault.py", tip: "The code is on line 2. Guess wrong three times to get locked out.",
          code: `# Three tries to open the vault.
secret = 7
tries = 3

while tries > 0:
    guess = int(input("Guess the code (1 to 9): "))
    if guess == secret:
        print("Vault open!")
        tries = 0
    else:
        tries = tries - 1
        print("Wrong. Tries left:", tries)
        if tries == 0:
            print("Locked out!")
` },
        { week: 3, name: "Secret code", file: "cipher.py", tip: "Change the key on line 3, then send the result to a friend.",
          code: `# Caesar cipher: shift every letter by the key.
message = input("Message: ").upper()
key = 3

secret = ""
for letter in message:
    if letter.isalpha():
        spot = (ord(letter) - 65 + key) % 26
        secret += chr(spot + 65)
    else:
        secret += letter

print("Secret:", secret)
` },
        { week: 4, name: "Password math", file: "passwords.py", tip: "Change 8 to 9 on line 2. One more letter makes it 26 times harder to guess.",
          code: `# Why a long password beats a short one.
short = 26 ** 8
long = 26 ** 16

print("8 lowercase letters:", short, "possible passwords")
print("16 lowercase letters:", long, "possible passwords")
print("The long one is", long // short, "times harder to guess")
` }
      ]
    },
    // The weeks shown as cards on the homepage. Each card shows a few lines from that week and what they print,
    // or (mail) one email from the Week 5 practice inbox.
    featured: [
      { n: 1, file: "codename.py", code: `name = input("Pick a codename: ")
print("Welcome, agent " + name)`, out: "Pick a codename: Fox\nWelcome, agent Fox" },
      { n: 3, file: "cipher.py", code: `spot = alphabet.find(letter)
new_spot = (spot + key) % 26
secret = secret + alphabet[new_spot]`, out: "Secret: PHHW DW QRRQ" },
      { n: 5, mail: { from: "GameHub Security", subject: "Unusual sign-in. Confirm now.", says: "https://gamehub.com/login", goes: ["gamehub.com.", "login-check.net"] } }
    ],
    // A screen recording of the learning site in use (made with a test account), shown in the "What is it?" section.
    reel: { video: "assets/site-reel.mp4", webm: "assets/site-reel.webm", poster: "assets/site-reel.jpg", caption: "A real recording of the learning site: a student's map, a Week 3 program being typed and run, and the Week 5 practice inbox.",
      alt: "Screen recording of the learning site. A student opens their map, types a Caesar cipher program and runs it, then reports a fake email in the practice inbox." },

    // "What is it?" Three short points under the recording.
    aboutTitle: "What is SparkWrist Workshops?",
    about: "SparkWrist Workshops is our FBLA Event Planning project. High schoolers teach 6th to 8th graders Python and cybersecurity in free after-school workshops, every Monday and Tuesday for 6 weeks, ending with Showcase Day. This site is where students log in, write their code and turn in their projects.",
    rows: [
      { ic: "laptop", title: "Write real Python", text: "Students type real Python, the language used by engineers and security teams. It runs right in the browser, so there's nothing to install. No experience needed." },
      { ic: "padlock", title: "Build security tools", text: "Every project is a security tool: a cipher machine, a password strength checker, and a phishing quiz they write themselves." },
      { ic: "clipboard", title: "Turn in projects, get feedback", text: "Each week ends with a project. Leaders grade it and write feedback. Finish all six weeks to earn a certificate." }
    ],

    pathTitle: "The six weeks, one at a time",
    pathLead: "Pick a week to see what students learn, what they build, and what they take home.",

    // The learning site. The pictures are real screenshots of it (assets/).
    appTitle: "Students log in and learn by doing",
    appLead: "Every student gets an account with a made-up nickname. Here's what they see.",
    app: [
      { tab: "Their map", text: "Students see all six weeks and the tasks in each one, earn XP for what they finish, and move from Rookie to Spark Legend.", img: "assets/app-dashboard.jpg", alt: "The student's map: a welcome block with their level and Sparky the robot, then six islands, one for each week." },
      { tab: "Code editor", text: "Students write Python and press Run. Errors come with a plain-English hint, and every challenge checks itself.", img: "assets/app-lesson.jpg", alt: "The Playground: a Python editor with a Caesar cipher program, a Run button, and the program's output underneath." },
      { tab: "Projects", text: "Each week's project is turned in on the site. Leaders grade it with a rubric and write feedback the student can read.", img: "assets/app-activity.jpg", alt: "A leader grading a project: the student's code and its output on the left, a four-point rubric and a feedback box on the right." }
    ],

    sparky: {
      title: "Meet Sparky, the workshop helper robot",
      text: "Stuck on an error? Laptop acting up? Students can ask Sparky anytime. Sparky explains things in plain words, gives hints but never the finished answer, and reminds students to keep personal info private.",
      asks: ["What's a variable?", "My code has an error", "Help with this week"]
    }
  },

  // What we teach, spelled out. Shown on the homepage under "What is it?".
  teach: {
    title: "What we teach",
    lead: "6 weeks, 6 projects: real Python, plus how to stay safe online, ending with Showcase Day.",
    tracks: [
      {
        when: "The language",
        title: "Python",
        text: "Python is a typed coding language used by engineers and security teams around the world. Students write it in an editor on this site and press Run. It works in any web browser, with nothing to install and no outside account.",
        demo: "python",
        points: [
          ["Print, input and variables", "making a program talk, listen and remember"],
          ["Strings and ints", "why text and numbers are different types, and how to convert them"],
          ["If, elif, else, and, or", "making a program decide, even with two checks at once"],
          ["While and for loops", "repeating code, walking through text, and loops inside loops"],
          ["Functions", "writing your own commands with def and return"],
          ["Lists", "handling many values at once"],
          ["Testing and debugging", "reading error messages and checking what the user typed"]
        ],
        make: "six working programs, each one turned in and graded."
      },
      {
        when: "The theme",
        title: "Cybersecurity",
        text: "Every project teaches a security idea. No hacking tools, and students never type a real password. They learn how attacks work so they know how to stay safe.",
        demo: "cipher",
        points: [
          ["Private info", "why you use a codename online"],
          ["Brute force", "the math of why a 4-digit PIN is a weak lock, and how lockouts stop it"],
          ["Encryption", "scrambling a message with a key, then cracking it"],
          ["Strong passwords", "the math of why length beats symbols"],
          ["Phishing", "the red flags, and how to read a web address"],
          ["Two-step login", "why a stolen password shouldn't be enough"]
        ],
        make: "a codename generator, a vault game, a cipher machine, a password checker and a phishing quiz."
      }
    ],
    finish: { when: "Week 6", title: "Showcase Day", text: "Students put their tools behind one menu, a security toolkit, and present it to parents. Finish all six weeks to take home a certificate." },
    note: "New to coding? That's expected. Week 1 starts from zero, and Python is the language most schools use for a first typed language."
  },

  // How it works: the six stops on the path, in order. "ic" names an icon in js/icons.js.
  steps: [
    { ic: "can", title: "Bring {items} canned goods", text: "Every can goes to MESA Outreach." },
    { ic: "band", title: "Get your wristband", text: "It gets them into all 6 weeks." },
    { ic: "people", title: "Make an account", text: "A made-up nickname. No email." },
    { ic: "laptop", title: "Write Python every week", text: "Right on this site, in the browser." },
    { ic: "check", title: "Turn in six projects", text: "Leaders grade each one." },
    { ic: "trophy", title: "Showcase Day", text: "Present to parents, take home a certificate." }
  ],
  howLead: "Free for every student. Bring {items} canned goods to get a wristband.",

  /* Where the food goes. */
  food: {
    title: "Where the food goes",
    line: "Every can goes to {bank}.",
    flow: [["{items}", "Canned goods from each student"], ["1", "Wristband"], ["6", "Free workshops"]],
    // Real numbers only. Leave null until we have them, and the placeholders below show instead.
    collected: null,
    goal: null,
    collectedLabel: "[000]",
    goalLabel: "[000]",
    bring: ["Canned soup", "Canned vegetables", "Canned fruit", "Canned beans", "Canned tuna or chicken"],
    dontBring: "Glass jars, expired or opened food, homemade food."
  },

  parents: {
    safety: [
      "There's always adult supervision: Mr. Thomas Mosley, our FBLA adviser, and Mr. Rayvan Watson, a computer science teacher.",
      "At pick-up, students wait inside and a teacher walks each one out to the parent's car. No one waits outside.",
      "Students stay in the room the whole session and are only picked up by a parent or someone listed on the permission slip."
    ],
    // Privacy, in plain words. Scoped to the student account (the Sign up form does ask a parent for a first name and email).
    privacy: [
      "Students log in with a made-up nickname. Their account never shows a real name.",
      "The student account never asks for an email, school, age or photo.",
      "Only the workshop leaders can see a student's code and progress."
    ],
    bring: ["{items} canned goods at the first workshop, to get a wristband", "The wristband, every workshop after that", "A laptop or Chromebook if they have one (not required)", "A water bottle"],
    contact: "Questions? Email us at [email]."
  },

  team: [
    // avatar: a robot from DiceBear's "Bottts" set, drawn by Pablo Stanley (free for personal and commercial use).
    // To use a real photo, add photo: "assets/your-file.jpg" to that person and it replaces the robot.
    { name: "Gagan Aduri", role: "Workshop leader", avatar: "assets/team-gagan.svg" },
    { name: "Krishay Kondapalli", role: "Workshop leader", avatar: "assets/team-krishay.svg" },
    { name: "Woody Liu", role: "Workshop leader", avatar: "assets/team-woody.svg" }
  ],

  faq: [
    { q: "What coding language do students learn?", a: "Python. It's a real, typed language used by engineers and security teams, and it's the most common first typed language in schools. Students write it right on this site." },
    { q: "Do students need any coding experience?", a: "No. Week 1 starts from zero. Students who already code get stretch goals on every project." },
    { q: "Do they need a laptop?", a: "It helps, but it's not required. Any laptop or Chromebook with a web browser works." },
    { q: "Do they need to install anything or make another account?", a: "No. Python runs inside this site. The only account is their workshop account, which uses a made-up nickname." },
    { q: "Does it cost anything?", a: "No. The workshops are free. Each student brings {items} canned goods to get a wristband. Every can goes to {bank}." },
    { q: "Where do the canned goods go?", a: "Every can goes to {bank}." },
    { q: "What if my student misses a week?", a: "That's fine. They can log in at home and do that week's lesson, code lab and project on their own." },
    { q: "Is it safe?", a: "Yes. There's always adult supervision (Mr. Thomas Mosley, our FBLA adviser, and Mr. Rayvan Watson, a computer science teacher). Student accounts never use real names, and only workshop leaders can see their work." },
    { q: "How long is each session?", a: "55 minutes, every Monday and Tuesday in Room 2008 at Bridgeland High School. Drop-off is at 3:10 PM (middle school lets out at 3:05 PM) and pick-up is at 4:05 PM." }
  ],

  /* The six weeks. Each one has:
       lesson       short cards of new ideas
       walkthrough  the step-by-step class. Students see "kids", "do" and "code" on their laptops.
                    Leaders also see "say" and "tip" in Teach mode. lesson: N shows that lesson card.
                    code: is a runnable example. go: opens that tab.
       activity     the code lab: short challenges that check themselves
       quiz         3 questions, 2 right to pass
       task         the project students turn in. "checks" run automatically; "rubric" is what leaders grade (1 point each).
       plan         the run sheet for leaders */
  weeks: [
    {
      n: 1,
      title: "Hello, Python",
      icon: "laptop",
      skills: ["printinput", "variables"],
      standards: ["2-AP-11 Create clearly named variables that represent different data types and perform operations on their values", "2-AP-19 Document programs in order to make them easier to follow, test, and debug"],
      learn: "What Python is, how print, variables and input work, and why text and numbers are different types.",
      do: "Write your first lines of Python, then build a codename generator.",
      takeHome: "A codename generator you wrote yourself.",
      lesson: [
        { h: "Python is a real language", p: "Python is a typed coding language used at places like NASA, Netflix and Instagram, and by security teams to test and protect systems. You type instructions, press Run, and the computer follows them from top to bottom, exactly as written." },
        { h: "print() shows things", p: "print(\"Hello\") shows Hello in the output. Text needs quotes around it. Python calls text a string. Numbers don't need quotes, and Python can do math with them." },
        { h: "Variables remember things", p: "A variable is a named box that holds a value. color = \"blue\" puts blue in a box called color. Later, print(color) shows blue. Pick names that say what's inside." },
        { h: "input() listens", p: "input(\"Pick a nickname: \") shows the question and waits. Whatever the person types comes back as text, so you can save it in a variable and use it later." },
        { h: "Why a codename?", p: "Online, your real name is private info. A codename is a nickname that isn't your real name. It lets you play and post without telling strangers who you are. That's why your workshop account uses a nickname too." },
        { h: "Text and numbers are different types", p: "Python treats \"5\" (text, called a string) and 5 (a whole number, called an int) differently. \"5\" + \"5\" is \"55\", but 5 + 5 is 10. input() always gives a string, so use int() to turn it into a number before you do math. str() turns a number back into text. ** means \"to the power of\"." }
      ],
      walkthrough: [
        {
          title: "Warm-up: the human computer",
          kids: "A computer does exactly what it's told. Nothing more, nothing less.",
          do: ["Tell your leader, one step at a time, how to draw a smiley face.", "Watch what happens when an instruction isn't exact."],
          say: "I'm a computer. I only do exactly what I'm told. Tell me, one step at a time, how to draw a smiley face on the board. (Take every instruction literally. \"Draw a circle\" gets a tiny circle in the corner.) See? Computers are fast, but they never guess what you meant. Code is how we give exact instructions.",
          tip: "Two minutes, tops. The laugh is the point. Then get everyone logged in with the class code."
        },
        {
          title: "Python is a real language",
          lesson: 0,
          say: "For six weeks you're writing Python. Not a toy version. The same language that engineers and security teams use. Everything you type here runs right in this page, so there is nothing to install."
        },
        {
          title: "Your first line",
          lesson: 1,
          code: `print("Hello, world!")
print("I am learning Python")
print(2 + 3)`,
          do: ["Press Run.", "Change the words inside the quotes, then run it again.", "Now break it on purpose: delete one quote mark and run. Read the error, then fix it."],
          say: "Everyone press Run. Three lines of code, three lines of output, top to bottom. Now change the message to anything you like. Now break it on purpose: delete one quote mark and press Run. That red box is an error. Every coder on Earth sees errors all day long. It tells you the line number. Put the quote back.",
          tip: "Make the first error together, on purpose, so nobody panics when it happens for real."
        },
        {
          title: "Variables remember things",
          lesson: 2,
          code: `color = "blue"
animal = "fox"
print(color)
print(color + " " + animal)`,
          do: ["Press Run.", "Change blue and fox to your own words.", "What happens if you print(\"color\") with quotes? Try it."],
          say: "A variable is a box with a name on it. The equals sign puts something in the box. Plus glues two pieces of text together. Try this: put quotes around color inside print. Now it prints the word color, not what's in the box. Quotes mean \"this exact text\". No quotes means \"look inside the variable\".",
          tip: "The quotes vs. no quotes mix-up is the number one Week 1 bug. Spend a minute on it."
        },
        {
          title: "input() listens",
          lesson: 3,
          code: `name = input("Pick a nickname: ")
print("Welcome, agent " + name)`,
          do: ["Press Run. Type an answer in the box under the output and press Enter.", "Add a second question that asks for a favorite food.", "Print a sentence that uses both answers."],
          say: "input shows a question, then waits. Whatever you type goes into the variable. Run it, type a nickname, press Enter. Now add a second question on your own.",
          tip: "Walk the room. Most stuck students are missing a closing quote or bracket."
        },
        {
          title: "Text and numbers are different types",
          lesson: 5,
          code: `digits = int(input("How many digits in the PIN? "))
combos = 10 ** digits
print("Possible PINs:", combos)
print("5" + "5")
print(5 + 5)`,
          do: ["Run it with 4. Then run it with 6.", "Delete int( and its closing bracket, then run it. Read the error, then put it back.", "Why does \"5\" + \"5\" print 55?"],
          say: "Every value in Python has a type. Text in quotes is a string. A whole number is an int. Plus means two different things: for strings it glues, for ints it adds. And here's the catch: input always hands you a string, even if the user types 4. So we wrap it in int. Run it with 4: ten to the power of 4 is ten thousand possible PINs. Now delete the int and run it. That TypeError is Python saying: you can't do math with text.",
          tip: "Mixing up strings and ints is the most common bug of the whole six weeks. It's worth the extra minutes here."
        },
        {
          title: "Why a codename?",
          lesson: 4,
          say: "Quick security moment. Why did we ask you for a nickname and not your real name when you signed up? Right: your real name is private information. Today's project builds a codename generator, so you always have a safe name ready."
        },
        {
          title: "Code lab",
          kids: "Three short challenges. Each one checks itself.",
          do: ["Open the Code lab task.", "Read the challenge, write your code, press Run to test it.", "Press Check my code. Green ticks mean you got it."],
          go: "activity",
          say: "Open the Code lab. Three short challenges. Press Run as many times as you like, it never counts against you. When you think it's right, press Check my code.",
          tip: "Challenge 2 has three bugs on purpose: fix one, re-run, repeat. Challenge 3 needs int()."
        },
        {
          title: "Project: codename generator",
          kids: "Build a program that asks a few questions, does some math, and prints a secret agent codename.",
          do: ["Open the Project task.", "Follow the numbered comments in the starter code.", "Press Check my code, write a short note, then press Turn in."],
          go: "takehome",
          say: "Project time. Your program asks two questions, then asks for a number, turns it into an int, and does some math to make an agent number. Then it joins everything into a codename. When it works, write one or two sentences in the note box and press Turn in. We grade every project and you'll see your score and feedback on this page.",
          tip: "Fast finishers: try the stretch goals under the checklist."
        },
        {
          title: "Drill",
          kids: "Quick practice. Answer questions until you get 8 right. Miss one and it comes back later.",
          do: ["Open the Drill task.", "Read each question carefully, then pick an answer.", "Read why it's right or wrong before you press Next."],
          go: "drill",
          say: "Drills are like free throws: reps make it stick. If you miss one, it comes back so you get another try.",
          tip: "Skip this in class if you're short on time. It makes good practice at home."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions to finish the week.",
          do: ["Open the Quiz task. You need 2 out of 3.", "Make sure your project says Turned in.", "Show a leader your Home page."],
          go: "quiz",
          say: "Last thing: three quiz questions. Then check your project says Turned in. Next week we use Python to crack a vault."
        }
      ],
      activity: {
        type: "pylab", title: "Code lab: first lines", intro: "Three challenges: use an answer, fix three bugs, and do math with a number the user types.",
        challenges: [
          {
            title: "Fix the bugs",
            prompt: "This program has 3 bugs. Run it, read the error, and fix them one at a time. It should print: red wolf, then Codename ready.",
            starter: `# 3 bugs are hiding here. Fix one, press Run, repeat.
animal = "wolf
color = "red"
print(colour + " " + animal)
Print("Codename ready")
`,
            hint: "Bug 1: a missing quote. Bug 2: a variable name is spelled two different ways. Bug 3: Python cares about capital letters.",
            checks: [
              { say: "Runs with no errors", ends: true },
              { say: "Prints red wolf", out: "red wolf" },
              { say: "Prints Codename ready", out: "Codename ready" }
            ]
          },
          {
            title: "Ask and answer",
            prompt: "Ask for a favorite food with input(), save it in a variable, then print a sentence that uses it.",
            starter: `# Ask a question, save the answer, then use it in a sentence.
food = input("Favorite food? ")
`,
            hint: "Try: print(\"I like \" + food + \" too!\")",
            checks: [
              { say: "Uses input()", src: "input\\s*\\(" },
              { say: "Prints a sentence with the answer in it", inputs: ["tacos"], out: "\\S.*tacos|tacos.*\\S" }
            ]
          },
          {
            title: "How many PINs?",
            prompt: "Ask how many digits a PIN has, then print how many different PINs are possible. Each digit has 10 choices, so the answer is 10 to the power of the number of digits.",
            starter: `digits = input("How many digits? ")
# digits is text right now. Turn it into a number with int(),
# then print 10 ** digits
`,
            hint: "digits = int(input(\"How many digits? \")) and then print(10 ** digits)",
            checks: [
              { say: "Uses int() to turn the answer into a number", src: "int\\s*\\(" },
              { say: "A 4-digit PIN has 10000 possibilities", inputs: ["4"], out: "(^|\\D)10000(\\D|$)" },
              { say: "A 6-digit PIN has 1000000 possibilities", inputs: ["6"], out: "(^|\\D)1000000(\\D|$)" }
            ]
          }
        ]
      },
      quiz: [
        { q: "What does print(\"2 + 3\") show?", options: ["5", "2 + 3", "An error"], answer: 1, why: "The quotes make it text, so Python prints it exactly. Without quotes, print(2 + 3) shows 5." },
        { q: "The user types 7 for x = input(\"Number: \"). What does print(x + x) show?", options: ["14", "77", "An error"], answer: 1, why: "input() gives text, so + glues the two 7s together. Use int(x) first to get 14." },
        { q: "Why use a codename online and not your real name?", options: ["Real names are too long", "Your real name is private info", "Websites don't allow real names"], answer: 1, why: "Your real name helps strangers find out who you are. A nickname keeps that private." }
      ],
      task: {
        type: "project", title: "Codename generator",
        prompt: "Build a program that asks a few questions, does some math, and prints a secret agent codename with an agent number.",
        steps: [
          "Ask at least 2 questions with input() and save each answer in a variable.",
          "Ask for a favorite number. Turn it into an int and do math with it to make an agent number.",
          "Join the answers into a codename, like Blue Fox 42. Use str() to join a number to text.",
          "Print a welcome line that uses the codename.",
          "Keep a comment (#) at the top that says what the program does."
        ],
        stretch: ["Add .upper() to print the codename in capitals.", "Print how many characters are in the codename with len()."],
        starter: `# Codename generator: asks questions and builds a secret agent codename.

print("--- CODENAME GENERATOR ---")
color = input("Favorite color? ")

# 1. Ask one more question and save the answer in a variable.

# 2. Ask for a favorite number. Use int() to turn it into a number,
#    then do some math with it to make an agent number.

# 3. Make the codename by joining your variables with +
#    (use str() to join a number to text).

# 4. Print a welcome line that uses the codename.
`,
        checks: [
          { say: "Asks at least 3 questions with input()", src: "(input\\s*\\([\\s\\S]*){3}" },
          { say: "Uses int() to turn an answer into a number", src: "int\\s*\\(" },
          { say: "Runs with no errors", inputs: ["11", "22", "6", "9", "10", "3"], ends: true },
          { say: "Prints a codename that uses the answers", inputs: ["11", "22", "6", "9", "10", "3"], out: "11[\\s\\S]*22|22[\\s\\S]*11" }
        ],
        rubric: [
          "It runs with no errors.",
          "It asks at least 3 questions and saves the answers in variables.",
          "It turns a number answer into an int and does math with it.",
          "The codename uses the answers, and the note explains what the program does."
        ]
      },
      plan: {
        materials: ["Laptops (one per student, or pairs)", "Projector showing Teach mode", "The class code written on the board", "Whiteboard and marker for the warm-up"],
        steps: [
          { min: 5, what: "Collect canned goods, hand out wristbands, write the class code on the board" },
          { min: 5, what: "Everyone makes an account (nickname, not real name) and logs in" },
          { min: 5, what: "Warm-up: the human computer" },
          { min: 15, what: "Teach steps 2 to 7: print, variables, input, strings vs. ints (students run each example)" },
          { min: 10, what: "Code lab: three challenges" },
          { min: 10, what: "Project: codename generator. Turn in (or finish at home)." },
          { min: 5, what: "Quiz and wrap-up" }
        ]
      }
    },
    {
      n: 2,
      title: "Crack the Vault",
      icon: "key",
      skills: ["conditionals", "loops"],
      standards: ["2-AP-12 Design and iteratively develop programs that combine control structures, including nested loops and compound conditionals", "2-NI-05 Explain how physical and digital security measures protect electronic information"],
      learn: "How if, elif and else let a program decide, how and / or join checks, and how a while loop repeats until something changes.",
      do: "Build a vault game where the player has 5 tries to guess the secret code before it locks.",
      takeHome: "A guessing game, and the reason a 4-digit PIN is a weak lock.",
      lesson: [
        { h: "if makes a decision", p: "if checks whether something is true. If it is, the indented lines under it run. else catches everything else. The colon and the 4 spaces matter: they tell Python which lines belong to the if." },
        { h: "Comparing things", p: "== means \"is equal to\". It has two equals signs because one = already means \"put this in a variable\". < and > mean less than and greater than. input() always gives text, so wrap it in int() to get a number you can compare." },
        { h: "elif adds more choices", p: "elif is short for \"else if\". Python checks each one from the top and runs the first one that is true: too low, too high, or correct." },
        { h: "while repeats", p: "A while loop keeps running its indented lines as long as its check is true. Something inside the loop has to change, or it never stops. That's called an infinite loop, and it's the most common loop bug." },
        { h: "Guessing is an attack", p: "Trying every possible code until one works is called a brute-force attack. A 4-digit PIN has only 10,000 possibilities, and a computer can try them all almost instantly. That's why real systems lock you out after a few wrong tries, and why long passwords matter." },
        { h: "and, or: two checks at once", p: "and joins two checks and needs both to be true. or needs at least one to be true. while guess != secret and tries < 5: keeps looping only while the guess is wrong AND there are tries left. That one line is how a real lockout works." }
      ],
      walkthrough: [
        {
          title: "Warm-up: guess my number",
          kids: "Your leader is thinking of a number from 1 to 100. How few guesses do you need?",
          do: ["Guess a number. Your leader only says higher or lower.", "Count the guesses. Can the class do it in 7 or fewer?"],
          say: "I'm thinking of a number from 1 to 100. I'll only say higher or lower. (Play one round and count guesses on the board.) What was the smartest first guess? 50, because it cuts the options in half. You just ran a loop in your heads: guess, check, repeat. Today we code exactly that.",
          tip: "If they always guess the middle, it never takes more than 7 guesses. Let them discover it."
        },
        {
          title: "if makes a decision",
          lesson: 0,
          code: `age = 12
if age >= 13:
    print("You can make your own account.")
else:
    print("Ask a parent to help you sign up.")`,
          do: ["Press Run.", "Change age to 15 and run again.", "Delete the colon after else and run. Read the error, then fix it."],
          say: "The if asks a yes-or-no question. Yes: run the indented lines under it. No: run the lines under else. Lots of apps use this exact check, because many of them need you to be 13. Change the age and watch the other branch run. Now delete a colon and see what the error looks like.",
          tip: "Indentation errors start today. Tab types 4 spaces in the editor."
        },
        {
          title: "Comparing things",
          lesson: 1,
          say: "Two things trip everybody up. One: checking if things are equal uses two equals signs. Two: input always gives you text, even if someone types a number. Wrap it in int and now it's a number you can compare."
        },
        {
          title: "elif adds more choices",
          lesson: 2,
          code: `secret = 7
guess = int(input("Guess a number from 1 to 10: "))
if guess == secret:
    print("Correct!")
elif guess < secret:
    print("Too low")
else:
    print("Too high")`,
          do: ["Run it three times: guess too low, too high, and correct.", "Change the secret number and test again."],
          say: "Three possible answers needs three branches. Python checks from the top and takes the first one that's true. Run it three times and make each branch happen once. That's called testing every path."
        },
        {
          title: "while repeats",
          lesson: 3,
          code: `tries = 3
while tries > 0:
    print("Tries left:", tries)
    tries = tries - 1
print("Locked out!")`,
          do: ["Press Run.", "Change 3 to 5.", "Delete the line tries = tries - 1 and run. What happens? Press Stop, then put it back."],
          say: "A while loop repeats as long as its check is true. Each time around, tries goes down by one, until the check is false. Now delete the line that subtracts and run it. It never stops. Press Stop. That's an infinite loop: nothing inside changes, so the check stays true forever.",
          tip: "Everyone should hit Stop on an infinite loop once today, so it isn't scary later."
        },
        {
          title: "and, or: two checks at once",
          lesson: 5,
          code: `age = 14
code = "sesame"
if age >= 13 and code == "sesame":
    print("Access granted")
else:
    print("Access denied")`,
          do: ["Press Run.", "Change the age to 10. Then put it back and change the code word. What happens each time?", "Change and to or. Now when is access granted?"],
          say: "Real programs rarely check just one thing. A door might need the right age and the right code word. and means both checks must be true. Change one of them and it's denied. Now swap and for or: either one is enough. We'll use and in the project to build a lockout: keep looping while the guess is wrong and there are tries left.",
          tip: "Have them say the condition out loud as a sentence. If the sentence is wrong, the code is wrong."
        },
        {
          title: "Guessing is an attack",
          lesson: 4,
          say: "Security moment. If a phone only has a 4-digit PIN, how many possible codes are there? Ten thousand. A person would need hours. A computer needs less than a second. So what stops it? Lockouts: after a few wrong tries, the phone makes you wait. Today's game is a vault you crack by guessing."
        },
        {
          title: "Code lab",
          kids: "Three challenges: a door with two locks, a guess check, and a countdown.",
          do: ["Open the Code lab task.", "Test each one with more than one input.", "Press Check my code."],
          go: "activity",
          say: "Code lab. The checks run your program with different inputs, so test both branches before you press Check.",
          tip: "Challenge 1: both checks go on one line with and. The edge case is exactly 13: use >= not >."
        },
        {
          title: "Project: crack the vault",
          kids: "Build a guessing game. The vault picks a secret number and the player has 5 tries before it locks.",
          do: ["Open the Project task.", "Fill in the numbered comments.", "Play your game, then press Check my code and Turn in."],
          go: "takehome",
          say: "Project: the vault picks a random number from 1 to 20, and the player gets 5 tries, like a real phone. Before you type anything, read the numbered comments. That plan in plain words is called pseudocode, and real programmers write it first. Step 1 is the lockout: add a second check to the while line with and. After the loop, the program has to work out which way it ended: a win or a lockout.",
          tip: "Common bugs: the hint lines are not indented inside the while loop, and printing the win message even when the vault locked."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right. Some questions review last week.",
          do: ["Open the Drill task.", "Read the code in each question line by line, like the computer would."],
          go: "drill",
          say: "Drill time. Trace the code one line at a time. Some questions bring back Week 1 so you don't lose it."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions to finish the week.",
          do: ["Open the Quiz task. You need 2 out of 3.", "Check your project says Turned in."],
          go: "quiz",
          say: "Three quiz questions, then make sure your vault is turned in. Next week: secret codes."
        }
      ],
      activity: {
        type: "pylab", title: "Code lab: decisions and loops", intro: "Three challenges. Test each one with more than one input before you check it.",
        challenges: [
          {
            title: "Two locks",
            prompt: "Ask for an age and a code word. Print Access granted only if the age is 13 or more AND the code word is sesame. Otherwise print Access denied.",
            starter: `age = int(input("How old are you? "))
word = input("Code word: ")
# Print "Access granted" only if age is 13 or more and word is "sesame".
# Otherwise print "Access denied".
`,
            hint: "if age >= 13 and word == \"sesame\": then else: with the prints indented under them.",
            checks: [
              { say: "Uses and to join two checks", src: "\\band\\b" },
              { say: "Granted for age 15 with the right word", inputs: ["15", "sesame"], out: "granted", notOut: "denied" },
              { say: "Denied for age 15 with the wrong word", inputs: ["15", "banana"], out: "denied", notOut: "granted" },
              { say: "Denied for age 9 with the right word", inputs: ["9", "sesame"], out: "denied", notOut: "granted" },
              { say: "Gets exactly 13 right (13 is old enough)", inputs: ["13", "sesame"], out: "granted", notOut: "denied" }
            ]
          },
          {
            title: "High, low or right",
            prompt: "The secret is 42. Print Too low, Too high or Correct for the player's guess.",
            starter: `secret = 42
guess = int(input("Guess: "))
# Use if, elif and else to print "Too low", "Too high" or "Correct".
`,
            hint: "Start with: if guess == secret: then elif guess < secret: then else:",
            checks: [
              { say: "Uses elif", src: "elif\\s" },
              { say: "Says too low for 10", inputs: ["10"], out: "low", notOut: "high|correct" },
              { say: "Says too high for 90", inputs: ["90"], out: "high", notOut: "low|correct" },
              { say: "Says correct for 42", inputs: ["42"], out: "correct", notOut: "low|high" }
            ]
          },
          {
            title: "Countdown",
            prompt: "Use a while loop to print 5, 4, 3, 2, 1 (one per line), and then Liftoff!",
            starter: `count = 5
# Use a while loop to print 5 4 3 2 1, one per line.
# After the loop, print "Liftoff!"
`,
            hint: "while count > 0: then print(count) and count = count - 1, both indented. Liftoff is NOT indented.",
            checks: [
              { say: "Uses a while loop", src: "while\\s" },
              { say: "Counts 5 4 3 2 1, then Liftoff!", out: "5\\s+4\\s+3\\s+2\\s+1\\s+Liftoff" },
              { say: "Stops by itself", ends: true }
            ]
          }
        ]
      },
      quiz: [
        { q: "Which one checks if guess is equal to secret?", options: ["guess = secret", "guess == secret", "guess equals secret"], answer: 1, why: "Two equals signs compare. One equals sign puts a value in a variable." },
        { q: "The loop is: while guess != secret and tries < 5. The guess is wrong and tries is 5. Does it loop again?", options: ["Yes, because the guess is still wrong", "No, because tries < 5 is false and and needs both", "It crashes"], answer: 1, why: "and needs both checks to be true. One false check is enough to stop the loop." },
        { q: "Why do phones lock you out after a few wrong PINs?", options: ["To stop brute-force guessing", "To save battery", "Because the screen is broken"], answer: 0, why: "A lockout stops someone (or a program) from trying all 10,000 PINs." }
      ],
      task: {
        type: "project", title: "Crack the vault",
        prompt: "Build a guessing game. The vault picks a secret number, and the player has 5 tries to crack it before it locks.",
        steps: [
          "The vault picks a secret number from 1 to 20 with random.randint(1, 20).",
          "A while loop keeps asking for a guess.",
          "After each wrong guess, say if it was too high or too low.",
          "The vault locks after 5 wrong tries. Add a second check to the while line with and.",
          "After the loop, use if and else: say how many tries it took, or say the vault is locked."
        ],
        stretch: ["Let the player pick easy (1 to 10) or hard (1 to 100).", "What is the fewest tries that always works for 1 to 20? Put your answer in a comment and explain why."],
        starter: `# Crack the vault: guess the secret code before the vault locks.
import random

secret = random.randint(1, 20)
tries = 0
guess = 0

print("The vault is locked. The code is a number from 1 to 20. You get 5 tries.")

# 1. Right now this loop never gives up. Add a second check with "and"
#    so it also stops when tries reaches 5.
while guess != secret:
    guess = int(input("Your guess: "))
    tries = tries + 1
    # 2. If the guess is too low, say so.
    # 3. If the guess is too high, say so.

# 4. The loop is over. Use if and else: if they cracked it, print how many
#    tries it took. Otherwise print that the vault is locked.
`,
        checks: [
          { say: "Picks a random secret with random.randint", src: "random\\.randint\\s*\\(" },
          { say: "The while line joins two checks with and", src: "while[^\\n]*\\band\\b" },
          { say: "Tells the player too high and too low", src: "high[\\s\\S]*low|low[\\s\\S]*high", flags: "i" },
          { say: "Stops by itself once the code is cracked", inputs: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"], ends: true },
          { say: "Locks after 5 wrong tries", inputs: ["0", "0", "0", "0", "0"], ends: true }
        ],
        rubric: [
          "It runs with no errors.",
          "The secret is random, and the loop stops when the player wins or after 5 wrong tries.",
          "It says too high or too low after each wrong guess.",
          "It ends with the right message for a win or a lockout, and the note explains how the loop knows when to stop."
        ]
      },
      plan: {
        materials: ["Laptops", "Projector showing Teach mode", "Whiteboard for counting guesses"],
        steps: [
          { min: 5, what: "Warm-up: guess my number (higher or lower)" },
          { min: 18, what: "Teach steps 2 to 7: if, comparing, elif, while, and/or, brute force" },
          { min: 12, what: "Code lab: two locks, guess check, countdown" },
          { min: 15, what: "Project: crack the vault with a 5-try lockout. Turn in (or finish at home)." },
          { min: 5, what: "Quiz and wrap-up" }
        ]
      }
    },
    {
      n: 3,
      title: "Secret Codes",
      icon: "padlock",
      skills: ["strings", "caesar"],
      standards: ["2-NI-06 Apply multiple methods of encryption to model the secure transmission of information", "2-AP-12 Design and iteratively develop programs that combine control structures"],
      learn: "How to loop through text one letter at a time, how a Caesar cipher scrambles a message, and how a brute-force attack cracks it.",
      do: "Crack a coded message by hand, then write a program that encrypts and decrypts.",
      takeHome: "A cipher machine, and a coded message for someone at home to crack.",
      lesson: [
        { h: "Caesar's code", p: "Over 2,000 years ago, Julius Caesar hid messages by shifting every letter the same number of places. With a shift of 3, A becomes D and HELLO becomes KHOOR. The scrambled message is called ciphertext. The shift number is the key." },
        { h: "for loops walk through text", p: "A string is a row of letters. A for loop visits them one at a time. for letter in message: runs the indented lines once for every letter, and letter holds the current one." },
        { h: "Shifting with an alphabet", p: "Keep the alphabet in a string. alphabet.find(letter) gives a letter's position, and A is at 0. Add the key to get the new position. % 26 wraps around the end, so Z plus 1 goes back to A." },
        { h: "Decrypting is shifting back", p: "To decrypt, shift the other way: use a negative key. Encrypting with 3 and then with -3 gets your message back." },
        { h: "Why Caesar is weak", p: "There are only 25 possible keys, so an attacker can try them all in seconds. That's brute force again. Modern encryption, like the lock icon in your browser, uses keys so large that trying them all would take longer than the age of the universe." }
      ],
      walkthrough: [
        {
          title: "Warm-up: crack it",
          kids: "A secret message is on the board: KHOOR ZRUOG. Can you crack it?",
          do: ["Hint: every letter was moved forward 3 places.", "K goes back 3 to H. Keep going."],
          say: "There's a secret message on the board: KHOOR ZRUOG. Every letter was moved forward three places in the alphabet. Work with a partner. First pair to crack it, hands up. (It says HELLO WORLD.)",
          tip: "Write KHOOR ZRUOG on the board before students arrive. Paper cipher wheels are a nice extra if you have them."
        },
        {
          title: "Caesar's code",
          lesson: 0,
          say: "You just cracked a Caesar cipher, the same trick Julius Caesar used for army messages two thousand years ago. Three words to know: plaintext is the real message. Ciphertext is the scrambled one. The key is the shift number."
        },
        {
          title: "for loops walk through text",
          lesson: 1,
          code: `message = "HELLO"
for letter in message:
    print(letter)`,
          do: ["Press Run.", "Change the message to your nickname.", "Change print(letter) to print(letter + \"!\")"],
          say: "To scramble a message we have to touch every letter. A for loop does that: it hands us one letter at a time. Five letters, so the indented line runs five times.",
          tip: "Last week's while loop needed a counter. A for loop counts for you."
        },
        {
          title: "Shifting with an alphabet",
          lesson: 2,
          code: `alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
letter = "Y"
key = 3
spot = alphabet.find(letter)
new_spot = (spot + key) % 26
print(letter, "is at spot", spot)
print("It becomes", alphabet[new_spot])`,
          do: ["Press Run. Y is at spot 24. 24 + 3 = 27, which is past the end.", "% 26 wraps 27 around to 1, which is B.", "Change the letter and the key. Predict the answer before you run it."],
          say: "Here's the whole trick for one letter. Find where the letter is. Add the key. If we go past Z, percent 26 wraps us back to the start, like a clock going past 12. Y plus 3 wraps around to B. Predict, then run.",
          tip: "% is the remainder after dividing. 27 % 26 is 1. Don't go deeper than the clock idea."
        },
        {
          title: "Decrypting is shifting back",
          lesson: 3,
          say: "How do we unscramble? Shift backwards. A key of minus 3 undoes a key of 3. So one program can do both jobs."
        },
        {
          title: "Why Caesar is weak",
          lesson: 4,
          code: `alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
secret = "KHOOR ZRUOG"

for key in range(1, 26):
    guess = ""
    for letter in secret:
        if letter in alphabet:
            guess = guess + alphabet[(alphabet.find(letter) - key) % 26]
        else:
            guess = guess + letter
    print(key, guess)`,
          do: ["Press Run. Which line is readable? That number is the key.", "Change secret to a coded message from a friend and crack it.", "Find the loop inside the loop. Which one tries keys? Which one walks through letters?"],
          say: "Would you protect your bank account with this? Watch. This program is a brute-force attack: it tries every key from 1 to 25 and prints each result. range(1, 26) counts from 1 up to 25. It's a loop inside a loop: the outer loop picks a key, the inner loop shifts every letter with it. Run it. One line is readable. The whole attack took less than a second. Real encryption uses the same idea, a key that scrambles and unscrambles, but with so many possible keys that trying them all is hopeless.",
          tip: "This is the first nested loop. Trace key 1 and key 2 by hand on the board before moving on."
        },
        {
          title: "Code lab",
          kids: "Three challenges: spell it out, count a letter, and shift one letter.",
          do: ["Open the Code lab task.", "Press Check my code after each one."],
          go: "activity",
          say: "Code lab. These three are the pieces of the cipher. Get them working and the project is mostly done.",
          tip: "Challenge 3: test with Y. If it crashes, they forgot % 26."
        },
        {
          title: "Project: Caesar cipher machine",
          kids: "Build a program that encrypts any message with any key, and decrypts it with a negative key.",
          do: ["Open the Project task.", "Fill in the three numbered steps inside the loop.", "Test it: HELLO with key 3 should give KHOOR.", "Encrypt a message for a friend. Tell them the key and see if their program decrypts it."],
          go: "takehome",
          say: "Project: the cipher machine. The starter loops through the message already. Your job is the three lines that shift each letter. Test with HELLO and key 3. When it works, encrypt a message and pass it to a neighbor with the key.",
          tip: "Common bug: adding the old letter to result and not the new one."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right.",
          do: ["Open the Drill task."],
          go: "drill",
          say: "Drill time. You'll crack a few codes by hand."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions to finish the week.",
          do: ["Open the Quiz task. You need 2 out of 3.", "Check your project says Turned in."],
          go: "quiz",
          say: "Quiz, then make sure the cipher is turned in. Take a coded message home and see if your family can crack it."
        }
      ],
      activity: {
        type: "pylab", title: "Code lab: letters and loops", intro: "Three challenges. Together they are the pieces of a cipher.",
        challenges: [
          {
            title: "Spell it out",
            prompt: "Use a for loop to print each letter of the word on its own line.",
            starter: `word = "CIPHER"
# Use a for loop to print each letter on its own line.
`,
            hint: "for letter in word: and then print(letter), indented.",
            checks: [
              { say: "Uses a for loop", src: "for\\s+\\w+\\s+in\\s" },
              { say: "Prints C I P H E R, one per line", out: "C\\s+I\\s+P\\s+H\\s+E\\s+R", flags: "" }
            ]
          },
          {
            title: "Count the letter",
            prompt: "Count how many times the letter S is in the word. The answer should print as a number.",
            starter: `word = "MISSISSIPPI"
count = 0
# Loop through word. Each time the letter is "S", add 1 to count.

print(count)
`,
            hint: "Inside the loop: if letter == \"S\": and then count = count + 1, indented twice.",
            checks: [
              { say: "Uses a for loop", src: "for\\s+\\w+\\s+in\\s" },
              { say: "Prints 4", out: "(^|\\s)4(\\s|$)" }
            ]
          },
          {
            title: "Shift one letter",
            prompt: "Ask for a capital letter, shift it forward by 3, and print the new letter. Y should become B.",
            starter: `alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
letter = input("A capital letter: ")
key = 3
# Find the letter's spot, add the key, wrap with % 26, and print the new letter.
`,
            hint: "spot = alphabet.find(letter), then print(alphabet[(spot + key) % 26])",
            checks: [
              { say: "A becomes D", inputs: ["A"], out: "(^|\\W)D(\\W|$)", flags: "" },
              { say: "Y wraps around to B", inputs: ["Y"], out: "(^|\\W)B(\\W|$)", flags: "" }
            ]
          }
        ]
      },
      quiz: [
        { q: "With a key of 3, what does CAT become?", options: ["FDW", "ZXQ", "DBU"], answer: 0, why: "C to F, A to D, T to W. Each letter moves forward 3." },
        { q: "In for letter in message: how many times does the loop run?", options: ["Once", "Once for every letter in message", "26 times"], answer: 1, why: "A for loop visits each letter one at a time." },
        { q: "Why is a Caesar cipher easy to crack?", options: ["It only has 25 possible keys", "It uses capital letters", "It's too old to work"], answer: 0, why: "With so few keys, you can try them all. Real encryption has far too many keys to guess." }
      ],
      task: {
        type: "project", title: "Caesar cipher machine",
        prompt: "Build a program that encrypts any message with any key, and decrypts it with a negative key.",
        steps: [
          "Ask for a message and a key (a number).",
          "Loop through the message one letter at a time.",
          "Shift each letter by the key, wrapping around with % 26.",
          "Leave spaces and punctuation alone.",
          "Test it: HELLO with key 3 gives KHOOR. KHOOR with key -3 gives HELLO."
        ],
        stretch: ["Add a crack mode: if the user types 0 for the key, print the message shifted by every key from 1 to 25.", "Keep lowercase letters lowercase (hint: use a second alphabet string)."],
        starter: `# Caesar cipher machine: scrambles a message by shifting every letter.
alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

message = input("Message: ").upper()
key = int(input("Key (try 3, or -3 to decrypt): "))

result = ""
for letter in message:
    if letter in alphabet:
        # 1. Find this letter's spot in the alphabet.
        # 2. Add the key and wrap around with % 26.
        # 3. Add the NEW letter to result (right now it adds the old one).
        result = result + letter
    else:
        # Spaces and punctuation stay the same.
        result = result + letter

print("Result:", result)
`,
        checks: [
          { say: "HELLO with key 3 becomes KHOOR", inputs: ["HELLO", "3"], out: "KHOOR", flags: "" },
          { say: "Wraps around: XYZ with key 3 becomes ABC", inputs: ["XYZ", "3"], out: "ABC", flags: "" },
          { say: "Decrypts: KHOOR with key -3 becomes HELLO", inputs: ["KHOOR", "-3"], out: "HELLO", flags: "" },
          { say: "Keeps spaces: HI YOU with key 1 becomes IJ ZPV", inputs: ["HI YOU", "1"], out: "IJ ZPV", flags: "" }
        ],
        rubric: [
          "It runs with no errors.",
          "It encrypts correctly (HELLO with key 3 gives KHOOR) and wraps around past Z.",
          "It decrypts with a negative key and leaves spaces alone.",
          "The note explains how the shift works, in the student's own words."
        ]
      },
      plan: {
        materials: ["Laptops", "Projector showing Teach mode", "KHOOR ZRUOG written on the board", "Paper cipher wheels (optional)"],
        steps: [
          { min: 7, what: "Warm-up: crack KHOOR ZRUOG in pairs" },
          { min: 17, what: "Teach steps 2 to 6: Caesar, for loops, shifting, decrypting, and a brute-force attack with nested loops" },
          { min: 12, what: "Code lab: spell it out, count a letter, shift one letter" },
          { min: 14, what: "Project: Caesar cipher machine. Trade coded messages. Turn in (or finish at home)." },
          { min: 5, what: "Quiz and wrap-up" }
        ]
      }
    },
    {
      n: 4,
      title: "Password Checker",
      icon: "shield",
      skills: ["functions", "passwords"],
      standards: ["2-AP-14 Create procedures with parameters to organize code and make it easier to reuse", "2-NI-05 Explain how physical and digital security measures protect electronic information"],
      learn: "How to write your own functions, and what really makes a password strong.",
      do: "Write a program that scores any password and says how to make it stronger.",
      takeHome: "A password strength checker to test made-up passwords at home.",
      lesson: [
        { h: "Functions are your own commands", p: "print() and input() are functions somebody else wrote. def lets you write your own. Give it a name, list what it needs inside the brackets, and indent the lines that belong to it. Nothing runs until you call it by name." },
        { h: "return sends back an answer", p: "A function can hand a result back with return. Then you can save it or print it: answer = double(21). Write the function once, use it again and again with different inputs." },
        { h: "What makes a password strong", p: "Length matters most. Every extra character multiplies the number of guesses an attacker needs. A long passphrase made of random words, like maple-rocket-tiger-lamp, beats a short password full of symbols. Never reuse a password, and never use names, birthdays or common words." },
        { h: "Checking text", p: "len(password) gives its length. A loop with .isdigit() finds numbers, and .isupper() finds capital letters. The word in checks whether something is inside a list: if password in common:" },
        { h: "Never test a real password", p: "Only type made-up passwords into a checker, even one you wrote yourself. A real password belongs in exactly one place: the site it's for. A password manager can remember them for you." }
      ],
      walkthrough: [
        {
          title: "Warm-up: rank the passwords",
          kids: "Four passwords are on the board. Which would last longest against a hacker?",
          do: ["Rank them from weakest to strongest with a partner.", "Be ready to say why."],
          say: "Four passwords on the board: password1, Tr0ub4!, jordan2012, and maple-rocket-tiger-lamp. With a partner, rank them weakest to strongest. (Take answers.) The winner is the long one, even with no symbols. password1 and jordan2012 are on every attacker's first-guess list. Short ones fall to brute force. Length wins.",
          tip: "Write the four passwords on the board before class. Never ask anyone for a real password."
        },
        {
          title: "Functions are your own commands",
          lesson: 0,
          code: `def greet(name):
    print("Welcome, agent " + name)

greet("Fox")
greet("Taco")`,
          do: ["Press Run.", "Add a third greet() with your own nickname.", "Delete the three greet lines and run. What prints? Why?"],
          say: "def makes a new command. This one is called greet, and it needs one thing: a name. The indented line is what it does. Then we call it twice with different names. Delete the calls at the bottom and run: nothing prints. Defining a function doesn't run it. Calling it does.",
          tip: "\"Defined but never called\" is the classic functions bug."
        },
        {
          title: "return sends back an answer",
          lesson: 1,
          code: `def double(n):
    return n * 2

answer = double(21)
print(answer)
print(double(5) + 1)`,
          do: ["Press Run.", "Write a function called triple and print triple(4)."],
          say: "print shows something on the screen. return hands a value back to the code that called the function, so you can keep using it. double of 21 comes back as 42 and we store it. Now write triple on your own."
        },
        {
          title: "What makes a password strong",
          lesson: 2,
          code: `short = 26 ** 8
long = 26 ** 16
print("8 lowercase letters:", short, "possible passwords")
print("16 lowercase letters:", long, "possible passwords")
print("The long one is", long // short, "times harder to guess")`,
          do: ["Press Run.", "Change 26 to 36 (letters plus digits). How much does that help the short one?", "Now change 8 to 9. Which change helped more: more kinds of characters, or one more character?"],
          say: "Back to the warm-up. Why does length win? Let's do the math. With 26 lowercase letters, an 8-character password has 26 to the power of 8 possibilities: about 200 billion. Sounds like a lot, but a password-cracking computer can try billions a second. Sixteen characters has 26 to the power of 16. Run it and look at how many times bigger that is. Every character you add multiplies the total by 26. That's why four random words beat a short password full of symbols. And never reuse one: if one site leaks it, attackers try it everywhere.",
          tip: "Let them try the two changes in the Do list. Adding one character beats adding digits."
        },
        {
          title: "Checking text",
          lesson: 3,
          code: `password = "maple7"
has_number = False
for ch in password:
    if ch.isdigit():
        has_number = True

print("Length:", len(password))
print("Has a number:", has_number)`,
          do: ["Press Run.", "Change the password to one with no numbers and run again.", "Change .isdigit() to .isupper() and test with a capital letter."],
          say: "How does a program inspect a password? len gives the length. For numbers, we loop through every character and ask: is this one a digit? Same loop as last week's cipher. Swap isdigit for isupper and it finds capital letters."
        },
        {
          title: "Never test a real password",
          lesson: 4,
          say: "Rule for today and for life: never type a real password into a checker, a quiz, or a game. Not even your own program. Make one up."
        },
        {
          title: "Code lab",
          kids: "Three challenges: write a function, return an answer, find a number.",
          do: ["Open the Code lab task.", "Press Check my code after each one."],
          go: "activity",
          say: "Code lab. Three small functions. You'll reuse two of them in the project.",
          tip: "Challenge 2: return True or False, don't print it."
        },
        {
          title: "Project: password strength checker",
          kids: "Build a program that scores a password out of 4 and rates it Weak, OK or Strong.",
          do: ["Open the Project task.", "Finish the numbered steps.", "Test it with made-up passwords only.", "Press Check my code and Turn in."],
          go: "takehome",
          say: "Project: a password checker with four rules. One point each: twelve or more characters, has a number, has a capital, and isn't on the common list. Then print a rating and one tip. Test with made-up passwords only.",
          tip: "Common bug: has_capital still returns False because step 1 was skipped."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right.",
          do: ["Open the Drill task."],
          go: "drill",
          say: "Drill time."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions to finish the week.",
          do: ["Open the Quiz task. You need 2 out of 3.", "Check your project says Turned in."],
          go: "quiz",
          say: "Quiz, then check your project is turned in. Homework if you want it: ask a parent whether your family uses a password manager."
        }
      ],
      activity: {
        type: "pylab", title: "Code lab: functions", intro: "Three small functions. You'll reuse them in the project.",
        challenges: [
          {
            title: "Your first function",
            prompt: "Change shout so it prints the word in capitals with ! on the end. shout(\"hello\") should print HELLO!",
            starter: `# Change shout so it prints the word in capitals with ! on the end.

def shout(word):
    print(word)

shout("hello")
shout("python")
`,
            hint: "word.upper() makes capitals. Join the ! on with +",
            checks: [
              { say: "Has a function called shout", src: "def\\s+shout\\s*\\(" },
              { say: "Prints HELLO! then PYTHON!", out: "HELLO!\\s+PYTHON!", flags: "" }
            ]
          },
          {
            title: "Return it",
            prompt: "Finish is_long so it returns True when the password has 12 or more characters, and False when it's shorter.",
            starter: `# Finish is_long: True for 12 or more characters, False for shorter.

def is_long(password):
    return False

print(is_long("cat"))
print(is_long("maple-rocket-tiger"))
print(is_long("exactly12chr"))
`,
            hint: "len(password) >= 12 is already True or False, so you can return it directly.",
            checks: [
              { say: "Uses len()", src: "len\\s*\\(" },
              { say: "Prints False, True, True", out: "False\\s+True\\s+True", flags: "" }
            ]
          },
          {
            title: "Find the number",
            prompt: "Finish has_number so it returns True if the password has at least one digit.",
            starter: `# Finish has_number: True if the password has at least one digit.

def has_number(password):
    for ch in password:
        # If ch is a digit, return True right away.
        pass
    return False

print(has_number("maple"))
print(has_number("maple7"))
`,
            hint: "Replace pass with: if ch.isdigit(): and then return True, indented under the if.",
            checks: [
              { say: "Uses .isdigit()", src: "isdigit\\s*\\(" },
              { say: "Prints False, then True", out: "False\\s+True", flags: "" }
            ]
          }
        ]
      },
      quiz: [
        { q: "What does return do in a function?", options: ["Prints a value on the screen", "Sends a value back to the code that called it", "Deletes the function"], answer: 1, why: "return hands back a result so the rest of the program can use it." },
        { q: "Which password is strongest?", options: ["P@ss1!", "jordan2012", "maple-rocket-tiger-lamp"], answer: 2, why: "Length matters most. A long passphrase of random words beats a short one with symbols." },
        { q: "You wrote a password checker. Which password should you test it with?", options: ["Your real one, to see if it's good", "A made-up one", "Your friend's"], answer: 1, why: "A real password belongs only on the site it's for. Always test with made-up ones." }
      ],
      task: {
        type: "project", title: "Password strength checker",
        prompt: "Build a program that scores a made-up password out of 4, rates it Weak, OK or Strong, and gives one tip.",
        steps: [
          "Give 1 point for each rule: 12 or more characters, has a number, has a capital letter, is not in the common list.",
          "Print the score like this: Score: 3 out of 4",
          "Print a rating: Weak for 0 or 1, OK for 2 or 3, Strong for 4.",
          "Print one tip that would make the password stronger.",
          "Keep the scoring inside the score_password function."
        ],
        stretch: ["Add a fifth rule of your own, like \"has a symbol\".", "Print a different tip for each rule the password failed."],
        starter: `# Password strength checker.
# Only test made-up passwords. Never type a real one.

common = ["password", "123456", "qwerty", "letmein", "iloveyou", "abc123"]

def has_number(password):
    for ch in password:
        if ch.isdigit():
            return True
    return False

def has_capital(password):
    # 1. Finish this one. It works just like has_number, but with .isupper()
    return False

def score_password(password):
    score = 0
    if len(password) >= 12:
        score = score + 1
    if has_number(password):
        score = score + 1
    # 2. Add a point if it has a capital letter.
    # 3. Add a point if it is NOT in the common list.
    return score

password = input("Type a made-up password: ")
score = score_password(password)
print("Score:", score, "out of 4")
# 4. Print Weak (0 or 1), OK (2 or 3) or Strong (4).
# 5. Print one tip to make it stronger.
`,
        checks: [
          { say: "Scoring is in a function called score_password", src: "def\\s+score_password\\s*\\(" },
          { say: "\"password\" scores 0 out of 4 and is rated Weak", inputs: ["password"], out: "\\b0 out of 4[\\s\\S]*weak" },
          { say: "\"maple7\" scores 2 out of 4 and is rated OK", inputs: ["maple7"], out: "\\b2 out of 4[\\s\\S]*\\bok\\b" },
          { say: "\"Maple-Rocket-Tiger-7\" scores 4 out of 4 and is rated Strong", inputs: ["Maple-Rocket-Tiger-7"], out: "\\b4 out of 4[\\s\\S]*strong", notOut: "weak" }
        ],
        rubric: [
          "It runs with no errors.",
          "The score is right for all four rules (length, number, capital, not common).",
          "It prints a rating (Weak, OK or Strong) and a useful tip.",
          "The scoring is inside functions, and the note explains what makes a password strong."
        ]
      },
      plan: {
        materials: ["Laptops", "Projector showing Teach mode", "Four passwords on the board: password1, Tr0ub4!, jordan2012, maple-rocket-tiger-lamp"],
        steps: [
          { min: 5, what: "Warm-up: rank the four passwords" },
          { min: 17, what: "Teach steps 2 to 6: def, return, the math of password length, checking text" },
          { min: 12, what: "Code lab: three small functions" },
          { min: 16, what: "Project: password strength checker. Turn in (or finish at home)." },
          { min: 5, what: "Quiz and wrap-up" }
        ]
      }
    },
    {
      n: 5,
      title: "Spot the Phish",
      icon: "bug",
      skills: ["lists", "phishing"],
      standards: ["2-NI-05 Explain how physical and digital security measures protect electronic information", "2-IC-23 Describe tradeoffs between allowing information to be public and keeping information private and secure", "2-AP-11 Create clearly named variables that represent different data types and perform operations on their values"],
      learn: "The red flags of a phishing message, how to read a web address, and how lists let a program handle many things at once.",
      do: "Sort a practice email inbox, then code your own phishing quiz to test your friends and family.",
      takeHome: "A phishing quiz game you wrote, to try on your family.",
      tabs: { activity: "Inbox and code lab" },
      lesson: [
        { h: "What phishing is", p: "Phishing is a fake message that tries to trick you into giving up a password, money or personal info, or into clicking a bad link. It's the most common way accounts get stolen, because tricking a person is easier than breaking a password." },
        { h: "The red flags", p: "Watch for: a rush (\"act in 5 minutes!\"), a threat or a prize, a request for your password or a login code, a sender address that's slightly off, and links that don't match the real site. One red flag is enough to stop." },
        { h: "What to do", p: "Don't click, don't reply, don't type anything. Go to the real site yourself by typing its address. Tell a parent, a teacher, or the person the message claims to be from. Turn on two-step login, so a stolen password alone isn't enough to get in." },
        { h: "Lists hold many things", p: "A list is one variable that holds many values, in order, inside square brackets. A for loop visits each item. len() counts them. flags[0] is the first one, because counting starts at 0." },
        { h: "Lists that line up", p: "Two lists can work as a pair: messages[0] goes with answers[0]. A loop over range(len(messages)) gives you 0, 1, 2 and so on, so you can use the same number for both lists." },
        { h: "Read the address", p: "In a web address, the real site is the last two parts before the first single slash. In https://gamehub.com.login-check.net/account the site is login-check.net, not gamehub.com. Attackers put a name you trust at the front and hope you stop reading." }
      ],
      walkthrough: [
        {
          title: "Warm-up: real or fake?",
          kids: "Your leader will read two messages. Stand up if you think it's fake.",
          do: ["Listen for what the message wants you to do.", "Listen for a rush, a prize or a threat."],
          say: "I'll read two messages. Stand up if it's fake. One: \"Reminder from the library, your book is due Friday.\" Two: \"Your game account will be DELETED in 10 minutes. Log in at this link to save it.\" (Take a vote.) What gave the second one away? The rush, the threat, and a link to log in. Those are red flags.",
          tip: "Ask what the message wants them to do. That question catches most phishing."
        },
        {
          title: "What phishing is",
          lesson: 0,
          say: "That second message is called phishing. Most stolen accounts aren't hacked with clever code. Somebody was simply tricked into handing over the password. So the best security tool you have is your own brain."
        },
        {
          title: "The red flags",
          lesson: 1,
          say: "Five red flags. A rush. A threat or a prize. Asking for your password or a login code. A sender address that's a little bit wrong. A link that doesn't match the real site. You only need to spot one."
        },
        {
          title: "Read the address",
          lesson: 5,
          do: ["Which one is really GameHub? gamehub.com/login or gamehub.com.login-check.net/account", "What about gamehub-support.co/gamehub.com ?", "Find the first single slash. Read the two parts just before it."],
          say: "Here's a skill most adults don't have: reading a web address. Find the first single slash after the https part. The real site is the two pieces right before it. So gamehub.com slash login is GameHub. But gamehub.com.login-check.net is a site called login-check.net with gamehub.com stuck on the front to fool you. Anything after the slash can say whatever the attacker wants.",
          tip: "Write the three addresses on the board and have students underline the real site in each."
        },
        {
          title: "What to do",
          lesson: 2,
          say: "And if you spot one? Don't click, don't reply. If it might be real, go to the site yourself by typing the address. Tell an adult. You're never in trouble for asking. And turn on two-step login: even if someone gets your password, they still can't get in."
        },
        {
          title: "Sort the practice inbox",
          kids: "Six messages. Decide which are real and which are fake.",
          do: ["Open the Inbox and code lab task.", "Open each of the eight emails. Report the phishing, keep the real ones.", "Point at a link to see where it really goes."],
          go: "activity",
          say: "Open the practice inbox. Eight emails. For each one, decide: report it as phishing, or keep it. Before you decide, look at three things: the sender's address, what it wants from you, and where the link really goes. Point at a link to see. Stop when the inbox is sorted. We'll do the code part together next.",
          tip: "Give this 4 minutes, then bring everyone back for lists."
        },
        {
          title: "Lists hold many things",
          lesson: 3,
          code: `flags = ["a rush", "a prize", "asks for your password"]
print(len(flags))
print(flags[0])
for flag in flags:
    print("Watch out for", flag)`,
          do: ["Press Run.", "Add a fourth red flag to the list.", "Change flags[0] to flags[1]. Then try flags[9]. Read the error."],
          say: "That inbox stored eight emails. How? A list: one variable holding many values, in square brackets, separated by commas. len counts them. Square brackets with a number pick one out, and counting starts at zero. Ask for item 9 and you get an IndexError, because there is no item 9.",
          tip: "\"Counting starts at 0\" needs saying twice."
        },
        {
          title: "Lists that line up",
          lesson: 4,
          code: `messages = ["Your teacher: homework is due Friday", "You won a FREE phone! Click now"]
answers = ["real", "fake"]
for i in range(len(messages)):
    print(messages[i], "->", answers[i])`,
          do: ["Press Run.", "Add a third message and a third answer. Keep them in the same order."],
          say: "A quiz needs questions and answers. Two lists, kept in the same order. range of len gives us 0, then 1, and we use that number to pick from both lists. Add a third message and its answer.",
          tip: "If the two lists are different lengths, they'll get an IndexError. That's a good bug to hit once."
        },
        {
          title: "Code lab",
          kids: "Two challenges: a red flag list and a score keeper.",
          do: ["Go back to the Game and code lab task.", "Press Check my code after each one."],
          go: "activity",
          say: "Back to the same task for two short code challenges."
        },
        {
          title: "Project: phishing quiz game",
          kids: "Write your own Real or Fake quiz. Make up the messages yourself.",
          do: ["Open the Project task.", "Add at least 2 more messages and answers.", "Finish the numbered steps so it checks answers and keeps score.", "Have a neighbor play it, then Turn in."],
          go: "takehome",
          say: "Project: your own phishing quiz. Write at least four messages, some real, some fake. Make the fake ones sneaky, with real red flags. Your loop asks real or fake, checks the answer and keeps score. Then swap seats and play your neighbor's quiz.",
          tip: "Remind them: no real names, real phone numbers or real links in their messages."
        },
        {
          title: "Drill",
          kids: "Quick practice. Get 8 right.",
          do: ["Open the Drill task."],
          go: "drill",
          say: "Drill time."
        },
        {
          title: "Quiz and wrap-up",
          kids: "Three questions to finish the week.",
          do: ["Open the Quiz task. You need 2 out of 3.", "Check your project says Turned in."],
          go: "quiz",
          say: "Quiz, then turn in. Next week is Showcase Day. Start thinking about which project you want to show your family."
        }
      ],
      activity: {
        type: "pylab", pre: "realfake", title: "Practice inbox, then code lab", intro: "First sort the eight emails in the practice inbox. Then two short code challenges.",
        challenges: [
          {
            title: "Red flag list",
            prompt: "Put at least 3 phishing red flags in the list. Print how many there are, then print each one on its own line.",
            starter: `# Make this a list of at least 3 phishing red flags.
flags = ["it rushes you"]

# Print how many flags are in the list, then print each one on its own line.
`,
            hint: "print(len(flags)) and then for flag in flags: print(flag)",
            checks: [
              { say: "The list has at least 3 items", src: "\\[[^\\]]*,[^\\]]*,[^\\]]*\\]" },
              { say: "Uses len() and a for loop", src: "len\\s*\\([\\s\\S]*for\\s|for\\s[\\s\\S]*len\\s*\\(" },
              { say: "Prints the count and every flag", out: "[3-9]\\s*\\n[\\s\\S]*\\S[\\s\\S]*\\n[\\s\\S]*\\S" }
            ]
          },
          {
            title: "Score keeper",
            prompt: "Count how many guesses match the answers, then print the score. It should print 2.",
            starter: `answers = ["fake", "real", "fake", "fake"]
guesses = ["fake", "fake", "fake", "real"]
score = 0
# Loop through the positions 0, 1, 2, 3.
# Add 1 to score each time the guess matches the answer. Then print the score.
`,
            hint: "for i in range(len(answers)): then if guesses[i] == answers[i]: then score = score + 1",
            checks: [
              { say: "Uses a for loop", src: "for\\s+\\w+" },
              { say: "Prints 2", out: "(^|\\s)2(\\s|$)" }
            ]
          }
        ]
      },
      quiz: [
        { q: "Which link really goes to gamehub.com?", options: ["https://gamehub.com.account-help.net/login", "https://gamehub.com/login", "https://account-help.net/gamehub.com"], answer: 1, why: "The real site is the two parts just before the first single slash. Only the second one ends in gamehub.com there." },
        { q: "flags = [\"rush\", \"prize\", \"threat\"]. What is flags[0]?", options: ["prize", "rush", "An error"], answer: 1, why: "Counting starts at 0, so flags[0] is the first item." },
        { q: "You think a message might be phishing. What should you do?", options: ["Click the link to check", "Reply and ask if it's real", "Don't click. Go to the real site yourself and tell an adult"], answer: 2, why: "Never use the link in the message. Type the real address yourself." }
      ],
      task: {
        type: "project", title: "Phishing quiz game",
        prompt: "Write your own Real or Fake quiz game. Make up the messages yourself, then test a friend.",
        steps: [
          "Have at least 4 messages in the list: a mix of real and fake. Write your own.",
          "Keep the answers list in the same order as the messages.",
          "For each message, ask the player: real or fake?",
          "Tell them if they were right, and keep score.",
          "At the end, print the score (like: You got 3 out of 4) and one tip for spotting phishing."
        ],
        stretch: ["Add a third list of reasons, and print why each message was real or fake.", "Give a rating at the end: Phish food, Careful clicker or Phish spotter."],
        starter: `# Phishing quiz game: can the player tell real messages from fake ones?
messages = [
    "Your teacher on the class site: the field trip form is due Monday.",
    "FREE GAME COINS!!! Type your password in the next 5 minutes to claim.",
]
answers = ["real", "fake"]
# 1. Add at least 2 more messages above, and their answers. Write your own.
#    No real names, phone numbers or links.

score = 0
print("--- REAL OR FAKE? ---")

for i in range(len(messages)):
    print()
    print(messages[i])
    guess = input("real or fake? ").lower()
    # 2. If the guess matches answers[i], add 1 to score and print "Correct!"
    # 3. Otherwise print "Not quite" and the right answer.

# 4. Print the final score, like: You got 3 out of 4
# 5. Print one tip for spotting a phishing message.
`,
        checks: [
          { say: "Loops through the messages", src: "for\\s+\\w+\\s+in\\s" },
          { say: "Asks the player real or fake", src: "input\\s*\\(" },
          { say: "Runs to the end with no errors", inputs: ["fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake"], ends: true },
          { say: "Prints the score at the end, like 3 out of 4", inputs: ["fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake", "fake"], out: "\\d+\\s*(out of|/)\\s*\\d+" }
        ],
        rubric: [
          "It runs with no errors.",
          "It has at least 4 messages the student wrote, with a mix of real and fake.",
          "It checks each answer, keeps score, and prints the score at the end.",
          "The fake messages use real red flags, and the note names one of them."
        ]
      },
      plan: {
        materials: ["Laptops", "Projector showing Teach mode", "Two warm-up messages to read aloud (they're in step 1)"],
        steps: [
          { min: 5, what: "Warm-up: stand up if it's fake" },
          { min: 10, what: "Teach steps 2 to 5: phishing, red flags, reading a web address, what to do" },
          { min: 5, what: "Sort the practice inbox" },
          { min: 10, what: "Teach steps 7 and 8: lists, then two code lab challenges" },
          { min: 20, what: "Project: phishing quiz game. Swap and play. Turn in (or finish at home)." },
          { min: 5, what: "Quiz and wrap-up" }
        ]
      }
    },
    {
      n: 6,
      title: "Showcase Day",
      icon: "star",
      skills: ["debug", "explain"],
      standards: ["2-AP-13 Decompose problems and subproblems into parts to facilitate the design, implementation, and review of programs", "2-AP-17 Systematically test and refine programs using a range of test cases", "2-AP-19 Document programs in order to make them easier to follow, test, and debug"],
      learn: "How to combine everything into one program, test it, and explain how it works.",
      do: "Build a menu that runs your tools, then present it to parents.",
      takeHome: "A certificate and your finished security toolkit.",
      tabs: { activity: "Plan your talk" },
      lesson: [
        { h: "A menu ties it together", p: "A menu is a while loop that shows choices, asks for one, and runs the matching function. It keeps going until the user picks quit. Almost every app you use is a loop waiting for your next choice." },
        { h: "Test like an attacker", p: "Good coders try to break their own programs. Type something unexpected: a letter where a number goes, nothing at all, a choice that isn't on the menu. Checking input before you use it is called input validation. Every crash you find first is one your users never see." },
        { h: "Reading errors", p: "An error message has three clues: the type (like NameError or SyntaxError), the line number, and a short reason. Go to that line, and check the line above it too. Fix one thing, then run again." },
        { h: "Explaining your code", p: "If you can explain it, you understand it. Say what the program does, show it running, then point at one part and explain how it works. Comments in your code help the next person, and future you." }
      ],
      walkthrough: [
        {
          title: "Welcome to Showcase Day",
          kids: "Today you finish your security toolkit and show it off.",
          do: ["Log in and open Week 6.", "Have your earlier projects ready. You can copy your own code from them."],
          say: "Welcome to Showcase Day. First half: build your toolkit. Second half: show it to your families. Two minutes each. You've written five real programs. Today you put them behind one menu.",
          tip: "Set up chairs for parents before students arrive. Decide the presenting order now."
        },
        {
          title: "A menu ties it together",
          lesson: 0,
          code: `def say_hi():
    print("Hi!")

choice = ""
while choice != "q":
    print("1. Say hi   q. Quit")
    choice = input("Pick one: ")
    if choice == "1":
        say_hi()
print("Bye!")`,
          do: ["Press Run. Pick 1 a few times, then q.", "Add a second function and a second menu choice."],
          say: "A menu is a while loop. Show the choices, ask for one, run the function that matches, and go around again until they type q. Every tool is its own function, so the menu stays short.",
          tip: "This is Week 2 (while, if) plus Week 4 (functions). Say so."
        },
        {
          title: "Test like an attacker",
          lesson: 1,
          code: `answer = input("Key (a number): ")
if answer.isdigit():
    key = int(answer)
    print("Key is", key)
else:
    print("That's not a number. Try again.")`,
          do: ["Run it and type 5. Run it again and type banana.", "Delete the if and else so it just does int(answer). Type banana. What happens?", "Checking what the user typed before you use it is called input validation."],
          say: "Before anyone else touches your program, try to break it yourself. Type banana at the menu. Type nothing and press Enter. If it crashes, fix it now, not in front of your family. Here's the fix real programs use: check the input before you trust it. isdigit asks: is this text all digits? Only then do we turn it into a number. This is called input validation, and skipping it is behind a lot of real security bugs.",
          tip: "Good testers write down their test cases: a normal input, an edge case, and a wrong input."
        },
        {
          title: "Reading errors",
          lesson: 2,
          say: "When it does crash, read the red box. Three clues: what kind of error, which line, and why. Go to the line. Look one line up as well. Change one thing, run again."
        },
        {
          title: "Project: security toolkit",
          kids: "Put your best tools behind one menu.",
          do: ["Open the Project task.", "Paste in your own code from Weeks 3 and 4, or rewrite it.", "Add at least one more tool.", "Try to break it. Then press Check my code and Turn in."],
          go: "takehome",
          say: "Project time. The starter has a menu and one working tool. Add your cipher and your password checker as functions, and at least one more. Your earlier projects are still on the site, so you can copy your own code.",
          tip: "Students who are behind can present any earlier project. Everybody presents something."
        },
        {
          title: "Explaining your code",
          lesson: 3,
          say: "Presenting is simple. One: what does it do? Two: run it. Three: point at one part and explain how it works. Four: one bug you fixed. That's two minutes."
        },
        {
          title: "Plan your talk",
          kids: "Fill in a short plan so you know what to say.",
          do: ["Open the Plan your talk task.", "Pick the project you'll present and answer the three questions.", "Practice once with a neighbor."],
          go: "activity",
          say: "Fill in the plan, then practice once with the person next to you. Two minutes each. Listeners: ask one question.",
          tip: "Pair shy students with a friend. Presenting in pairs is fine."
        },
        {
          title: "Showcase",
          kids: "Show your family what you built.",
          do: ["Run your program on the projector, or on your laptop.", "Explain one part of the code.", "Clap for everyone."],
          say: "Parents, welcome. Over six weeks, these students learned Python and used it to build security tools. Each one will show you a program they wrote. (After each: one question from the audience, then applause.)",
          tip: "Keep it moving: about 2 minutes each. Group photo only with permission."
        },
        {
          title: "Quiz and certificate",
          kids: "Last quiz, then your certificate.",
          do: ["Open the Quiz task.", "Finish any tasks you missed in earlier weeks.", "Open your certificate from the menu and print it."],
          go: "quiz",
          say: "Last quiz. Finish all six weeks and you earn your certificate. The site stays open, so you can keep coding at home. And thank you: every can you brought went to MESA Outreach."
        }
      ],
      activity: { type: "showcase", title: "Plan your talk", intro: "Pick the project you'll present and plan what you'll say. Two minutes is plenty." },
      quiz: [
        { q: "Your program shows: NameError on line 7. What should you do first?", options: ["Delete the whole program", "Go to line 7 and check the spelling of the names", "Restart the laptop"], answer: 1, why: "The error tells you the line. A NameError usually means a spelling or capital-letter mistake." },
        { q: "What keeps a menu program running until the user quits?", options: ["A while loop", "A print", "A comment"], answer: 0, why: "The menu is a while loop that repeats until the choice is quit." },
        { q: "What's the best way to explain your project?", options: ["Read every line out loud", "Say what it does, run it, and explain one part", "Say it works and sit down"], answer: 1, why: "Show it running, then explain how one part works." }
      ],
      task: {
        type: "project", title: "Security toolkit",
        prompt: "Put your best tools behind one menu: a program that keeps running until the user quits.",
        steps: [
          "Show a menu with at least 3 tools and a way to quit.",
          "Each tool is its own function. Reuse your own code from earlier weeks.",
          "The menu loops until the user types q.",
          "If the user types a choice that isn't on the menu, print a helpful message. Don't crash.",
          "Add comments so someone else could follow your code."
        ],
        stretch: ["Use .isdigit() so typing a letter for the cipher key doesn't crash the program.", "Add a brute-force cracker that tries all 25 Caesar keys."],
        starter: `# My security toolkit: a menu of tools I built.

def codename():
    color = input("Favorite color? ")
    animal = input("Favorite animal? ")
    print("Your codename is", (color + " " + animal).upper())

def caesar():
    # 1. Paste or rewrite your Caesar cipher from Week 3 here.
    print("Coming soon")

def password_check():
    # 2. Paste or rewrite your password checker from Week 4 here.
    print("Coming soon")

choice = ""
while choice != "q":
    print()
    print("--- SECURITY TOOLKIT ---")
    print("1. Codename generator")
    print("2. Caesar cipher")
    print("3. Password checker")
    print("q. Quit")
    choice = input("Pick one: ").lower()
    if choice == "1":
        codename()
    elif choice == "2":
        caesar()
    elif choice == "3":
        password_check()
    # 3. If the choice isn't on the menu (and isn't q), print a helpful message.

print("Stay safe out there!")
`,
        checks: [
          { say: "Has at least 3 functions", src: "(def\\s+\\w+\\s*\\([\\s\\S]*){3}" },
          { say: "The menu is a while loop", src: "while\\s" },
          { say: "Quits when the user types q", inputs: ["q"], ends: true },
          { say: "Doesn't crash on a choice that isn't on the menu", inputs: ["banana", "q"], ends: true },
          { say: "The cipher and password tools are finished (no more Coming soon)", not: "Coming soon" }
        ],
        rubric: [
          "It runs with no errors and quits cleanly.",
          "The menu has at least 3 working tools, each in its own function.",
          "It handles a wrong menu choice without crashing.",
          "The student presented it, or the note explains how one part works."
        ]
      },
      plan: {
        materials: ["Laptops", "Projector for presentations", "Printed certificates (or a printer)", "Chairs set up for parents"],
        steps: [
          { min: 5, what: "Welcome, log in, set the presenting order" },
          { min: 6, what: "Teach steps 2 to 4: menus, testing, reading errors" },
          { min: 14, what: "Project: security toolkit. Turn in." },
          { min: 5, what: "Plan your talk and practice with a neighbor" },
          { min: 20, what: "Showcase: about 2 minutes each for parents" },
          { min: 5, what: "Quiz, certificates, thank-yous" }
        ]
      }
    }
  ]
};
